import { describe, it, expect, vi } from "vitest";
import { translateBatch, buildPrompt } from "../src/gemini";

describe("buildPrompt", () => {
  it("includes target language and JSON instruction", () => {
    const prompt = buildPrompt(["Hei", "Verden"], "en");
    expect(prompt).toContain("English");
    expect(prompt).toContain("JSON");
    expect(prompt).toContain("Hei");
    expect(prompt).toContain("Verden");
  });

  it("maps language codes to readable names", () => {
    expect(buildPrompt([], "sv")).toContain("Swedish");
    expect(buildPrompt([], "de")).toContain("German");
    expect(buildPrompt([], "fr")).toContain("French");
  });
});

describe("translateBatch", () => {
  it("returns translations array of same length as input", async () => {
    const fakeFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          candidates: [
            { content: { parts: [{ text: '["Hello","World"]' }] } },
          ],
        })
      )
    );
    const result = await translateBatch(["Hei", "Verden"], "en", {
      apiKey: "test-key",
      model: "gemini-2.0-flash",
      fetchImpl: fakeFetch as unknown as typeof fetch,
    });
    expect(result).toEqual(["Hello", "World"]);
  });

  it("returns empty array for empty input without calling API", async () => {
    const fakeFetch = vi.fn();
    const result = await translateBatch([], "en", {
      apiKey: "test-key",
      model: "gemini-2.0-flash",
      fetchImpl: fakeFetch as unknown as typeof fetch,
    });
    expect(result).toEqual([]);
    expect(fakeFetch).not.toHaveBeenCalled();
  });

  it("throws on Gemini error response", async () => {
    const fakeFetch = vi.fn(async () =>
      new Response("server error", { status: 500 })
    );
    await expect(
      translateBatch(["Hei"], "en", {
        apiKey: "test-key",
        model: "gemini-2.0-flash",
        fetchImpl: fakeFetch as unknown as typeof fetch,
      })
    ).rejects.toThrow(/Gemini API/);
  });

  it("throws when response is not valid JSON array", async () => {
    const fakeFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: "not json" }] } }],
        })
      )
    );
    await expect(
      translateBatch(["Hei"], "en", {
        apiKey: "test-key",
        model: "gemini-2.0-flash",
        fetchImpl: fakeFetch as unknown as typeof fetch,
      })
    ).rejects.toThrow(/parse/);
  });

  it("throws when result count does not match input count", async () => {
    const fakeFetch = vi.fn(async () =>
      new Response(
        JSON.stringify({
          candidates: [{ content: { parts: [{ text: '["Hello"]' }] } }],
        })
      )
    );
    await expect(
      translateBatch(["Hei", "Verden"], "en", {
        apiKey: "test-key",
        model: "gemini-2.0-flash",
        fetchImpl: fakeFetch as unknown as typeof fetch,
      })
    ).rejects.toThrow(/count/);
  });
});
