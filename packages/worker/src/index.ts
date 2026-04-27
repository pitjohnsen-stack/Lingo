import { handleTranslate } from "./translate";
import { translateBatch } from "./gemini";
import type { GeminiTranslator } from "./types";

export interface Env {
  TRANSLATION_CACHE: KVNamespace;
  GEMINI_API_KEY: string;
  GEMINI_MODEL: string;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ ok: true }), {
        headers: { "content-type": "application/json" },
      });
    }

    if (url.pathname === "/v1/translate") {
      const translator: GeminiTranslator = (texts, targetLang) =>
        translateBatch(texts, targetLang, {
          apiKey: env.GEMINI_API_KEY,
          model: env.GEMINI_MODEL,
        });
      return handleTranslate(request, env.TRANSLATION_CACHE, translator);
    }

    return new Response("Not found", { status: 404 });
  },
};
