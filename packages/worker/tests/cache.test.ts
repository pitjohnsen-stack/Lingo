import { describe, it, expect } from "vitest";
import { env } from "cloudflare:test";
import { getCached, setCached } from "../src/cache";

describe("KV cache", () => {
  it("returns null when key missing", async () => {
    const result = await getCached(env.TRANSLATION_CACHE, "missing-key");
    expect(result).toBeNull();
  });

  it("round-trips a value", async () => {
    await setCached(env.TRANSLATION_CACHE, "k1", "Hello");
    const result = await getCached(env.TRANSLATION_CACHE, "k1");
    expect(result).toBe("Hello");
  });

  it("preserves unicode and html", async () => {
    const value = "Héllo <b>world</b> 🌍";
    await setCached(env.TRANSLATION_CACHE, "k2", value);
    const result = await getCached(env.TRANSLATION_CACHE, "k2");
    expect(result).toBe(value);
  });
});

declare module "cloudflare:test" {
  interface ProvidedEnv {
    TRANSLATION_CACHE: KVNamespace;
  }
}
