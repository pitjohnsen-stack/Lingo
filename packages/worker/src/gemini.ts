const LANG_NAMES: Record<string, string> = {
  en: "English",
  sv: "Swedish",
  da: "Danish",
  de: "German",
  fr: "French",
  es: "Spanish",
  it: "Italian",
  pl: "Polish",
};

export function buildPrompt(texts: string[], targetLang: string): string {
  const langName = LANG_NAMES[targetLang] ?? targetLang;
  const numbered = texts.map((t, i) => `${i + 1}. ${t}`).join("\n");
  return [
    `Translate the following ${texts.length} text segments into ${langName}.`,
    `Preserve any HTML or placeholders verbatim. Do not add or remove segments.`,
    `Return ONLY a JSON array of strings, in the same order, with no commentary.`,
    ``,
    numbered,
  ].join("\n");
}

export interface TranslateBatchOptions {
  apiKey: string;
  model: string;
  fetchImpl?: typeof fetch;
}

export async function translateBatch(
  texts: string[],
  targetLang: string,
  opts: TranslateBatchOptions
): Promise<string[]> {
  if (texts.length === 0) return [];

  const fetchImpl = opts.fetchImpl ?? fetch;
  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/${opts.model}:generateContent` +
    `?key=${encodeURIComponent(opts.apiKey)}`;

  const body = {
    contents: [{ parts: [{ text: buildPrompt(texts, targetLang) }] }],
    generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
  };

  const res = await fetchImpl(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    throw new Error(`Gemini API error ${res.status}: ${await res.text()}`);
  }

  const data = (await res.json()) as {
    candidates?: { content?: { parts?: { text?: string }[] } }[];
  };
  const raw = data.candidates?.[0]?.content?.parts?.[0]?.text ?? "";
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    throw new Error(`Failed to parse Gemini response: ${raw.slice(0, 200)}`);
  }
  if (!Array.isArray(parsed) || !parsed.every((x) => typeof x === "string")) {
    throw new Error(`Gemini returned non-string-array response`);
  }
  if (parsed.length !== texts.length) {
    throw new Error(
      `Translation count mismatch: expected ${texts.length}, got ${parsed.length}`
    );
  }
  return parsed as string[];
}
