import { describe, it, expect, vi } from "vitest";
import { env } from "cloudflare:test";
import { handleTranslate } from "../src/translate";
import type { GeminiTranslator } from "../src/types";

declare module "cloudflare:test" {
  interface ProvidedEnv {
    TRANSLATION_CACHE: KVNamespace;
  }
}

function makeReq(body: unknown, origin = "https://example.com"): Request {
  return new Request("https://worker/v1/translate", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin,
    },
    body: JSON.stringify(body),
  });
}

describe("handleTranslate", () => {
  it("returns translations from translator on cache miss", async () => {
    const translator: GeminiTranslator = vi.fn(async (texts, _lang) =>
      texts.map((t) => `EN(${t})`)
    );
    const res = await handleTranslate(
      makeReq({ texts: ["Hei", "Verden"], targetLang: "en" }),
      env.TRANSLATION_CACHE,
      translator
    );
    expect(res.status).toBe(200);
    const body = (await res.json()) as { translations: string[] };
    expect(body.translations).toEqual(["EN(Hei)", "EN(Verden)"]);
    expect(translator).toHaveBeenCalledTimes(1);
  });

  it("returns cached translations without calling translator", async () => {
    let calls = 0;
    const translator: GeminiTranslator = async (texts) => {
      calls++;
      return texts.map((t) => `FRESH(${t})`);
    };
    await handleTranslate(
      makeReq({ texts: ["Bil"], targetLang: "en" }),
      env.TRANSLATION_CACHE,
      translator
    );
    const res = await handleTranslate(
      makeReq({ texts: ["Bil"], targetLang: "en" }),
      env.TRANSLATION_CACHE,
      translator
    );
    const body = (await res.json()) as { translations: string[] };
    expect(body.translations).toEqual(["FRESH(Bil)"]);
    expect(calls).toBe(1);
  });

  it("mixes cached and uncached in one batch", async () => {
    const primer: GeminiTranslator = async (texts) =>
      texts.map((t) => `T(${t})`);
    await handleTranslate(
      makeReq({ texts: ["Kake"], targetLang: "en" }),
      env.TRANSLATION_CACHE,
      primer
    );
    const calls: string[][] = [];
    const tracker: GeminiTranslator = async (texts, _lang) => {
      calls.push(texts);
      return texts.map((t) => `T(${t})`);
    };
    const res = await handleTranslate(
      makeReq({ texts: ["Kake", "Brød", "Kake"], targetLang: "en" }),
      env.TRANSLATION_CACHE,
      tracker
    );
    const body = (await res.json()) as { translations: string[] };
    expect(body.translations).toEqual(["T(Kake)", "T(Brød)", "T(Kake)"]);
    expect(calls).toHaveLength(1);
    expect(calls[0]).toEqual(["Brød"]);
  });

  it("rejects non-POST", async () => {
    const req = new Request("https://worker/v1/translate", { method: "GET" });
    const res = await handleTranslate(req, env.TRANSLATION_CACHE, async () => []);
    expect(res.status).toBe(405);
  });

  it("rejects malformed body", async () => {
    const res = await handleTranslate(
      makeReq({ wrong: "shape" }),
      env.TRANSLATION_CACHE,
      async () => []
    );
    expect(res.status).toBe(400);
  });

  it("includes permissive CORS headers", async () => {
    const res = await handleTranslate(
      makeReq({ texts: ["Hei"], targetLang: "en" }),
      env.TRANSLATION_CACHE,
      async (texts) => texts.map(() => "Hi")
    );
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
  });
});
