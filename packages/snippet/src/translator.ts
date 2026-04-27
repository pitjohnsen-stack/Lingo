import type { TranslateRequest, TranslateResponse } from "./types";

export async function fetchTranslations(
  texts: string[],
  targetLang: string,
  apiUrl: string,
  fetchImpl: typeof fetch = fetch
): Promise<string[]> {
  if (texts.length === 0) return [];
  const body: TranslateRequest = { texts, targetLang };
  const res = await fetchImpl(apiUrl, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`Lingvo API ${res.status}: ${await res.text()}`);
  }
  const data = (await res.json()) as TranslateResponse;
  if (!Array.isArray(data.translations) || data.translations.length !== texts.length) {
    throw new Error(
      `Translation count mismatch: expected ${texts.length}, got ${data.translations?.length ?? 0}`
    );
  }
  return data.translations;
}
