import { describe, it, expect, vi } from "vitest";
import { fetchTranslations } from "../src/translator";

describe("fetchTranslations", () => {
  it("posts texts and returns translations", async () => {
    const fakeFetch = vi.fn(async () =>
      new Response(JSON.stringify({ translations: ["Hello", "World"] }), {
        status: 200,
      })
    );
    const result = await fetchTranslations(
      ["Hei", "Verden"],
      "en",
      "https://api.example/v1/translate",
      fakeFetch as unknown as typeof fetch
    );
    expect(result).toEqual(["Hello", "World"]);
    const call = fakeFetch.mock.calls[0]!;
    expect(call[0]).toBe("https://api.example/v1/translate");
    const body = JSON.parse((call[1] as RequestInit).body as string);
    expect(body).toEqual({ texts: ["Hei", "Verden"], targetLang: "en" });
  });

  it("returns empty array for empty input without calling API", async () => {
    const fakeFetch = vi.fn();
    const result = await fetchTranslations(
      [],
      "en",
      "https://api.example/v1/translate",
      fakeFetch as unknown as typeof fetch
    );
    expect(result).toEqual([]);
    expect(fakeFetch).not.toHaveBeenCalled();
  });

  it("throws on HTTP error", async () => {
    const fakeFetch = vi.fn(async () => new Response("boom", { status: 500 }));
    await expect(
      fetchTranslations(["Hei"], "en", "https://x", fakeFetch as unknown as typeof fetch)
    ).rejects.toThrow(/500/);
  });

  it("throws when count mismatches input", async () => {
    const fakeFetch = vi.fn(async () =>
      new Response(JSON.stringify({ translations: ["Hello"] }))
    );
    await expect(
      fetchTranslations(["Hei", "Verden"], "en", "https://x", fakeFetch as unknown as typeof fetch)
    ).rejects.toThrow(/count/);
  });
});
