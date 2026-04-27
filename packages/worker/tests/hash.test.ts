import { describe, it, expect } from "vitest";
import { cacheKey } from "../src/hash";

describe("cacheKey", () => {
  it("returns identical hash for same input", async () => {
    const a = await cacheKey("Hei verden", "en");
    const b = await cacheKey("Hei verden", "en");
    expect(a).toBe(b);
  });

  it("returns different hashes for different texts", async () => {
    const a = await cacheKey("Hei", "en");
    const b = await cacheKey("Hallo", "en");
    expect(a).not.toBe(b);
  });

  it("returns different hashes for different target languages", async () => {
    const a = await cacheKey("Hei verden", "en");
    const b = await cacheKey("Hei verden", "de");
    expect(a).not.toBe(b);
  });

  it("produces 64-char hex string (sha-256)", async () => {
    const k = await cacheKey("test", "en");
    expect(k).toMatch(/^[0-9a-f]{64}$/);
  });
});
