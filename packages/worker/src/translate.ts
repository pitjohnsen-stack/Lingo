import { cacheKey } from "./hash";
import { getCached, setCached } from "./cache";
import type { GeminiTranslator, TranslateRequest, TranslateResponse } from "./types";

const CORS = {
  "access-control-allow-origin": "*",
  "access-control-allow-methods": "POST, OPTIONS",
  "access-control-allow-headers": "content-type",
};

function isTranslateRequest(x: unknown): x is TranslateRequest {
  if (typeof x !== "object" || x === null) return false;
  const o = x as Record<string, unknown>;
  return (
    Array.isArray(o.texts) &&
    o.texts.every((t) => typeof t === "string") &&
    typeof o.targetLang === "string" &&
    o.targetLang.length > 0 &&
    o.targetLang.length <= 10
  );
}

export async function handleTranslate(
  request: Request,
  kv: KVNamespace,
  translate: GeminiTranslator
): Promise<Response> {
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS });
  }
  if (request.method !== "POST") {
    return new Response("Method not allowed", { status: 405, headers: CORS });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return new Response("Invalid JSON", { status: 400, headers: CORS });
  }
  if (!isTranslateRequest(payload)) {
    return new Response("Invalid request shape", { status: 400, headers: CORS });
  }

  const { texts, targetLang } = payload;

  const keys = await Promise.all(texts.map((t) => cacheKey(t, targetLang)));
  const cached = await Promise.all(keys.map((k) => getCached(kv, k)));

  const missingIndices: number[] = [];
  const missingTexts: string[] = [];
  const seen = new Map<string, number>();
  for (let i = 0; i < texts.length; i++) {
    if (cached[i] === null) {
      const text = texts[i]!;
      if (!seen.has(text)) {
        seen.set(text, missingTexts.length);
        missingTexts.push(text);
      }
      missingIndices.push(i);
    }
  }

  let freshTranslations: string[] = [];
  if (missingTexts.length > 0) {
    freshTranslations = await translate(missingTexts, targetLang);
  }

  await Promise.all(
    missingTexts.map(async (text, idx) => {
      const k = await cacheKey(text, targetLang);
      await setCached(kv, k, freshTranslations[idx]!);
    })
  );

  const result: string[] = texts.map((text, i) => {
    const c = cached[i];
    if (c !== null) return c;
    const freshIdx = seen.get(text)!;
    return freshTranslations[freshIdx]!;
  });

  const body: TranslateResponse = { translations: result };
  return new Response(JSON.stringify(body), {
    status: 200,
    headers: { ...CORS, "content-type": "application/json" },
  });
}
