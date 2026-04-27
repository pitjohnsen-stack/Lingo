import { describe, it, expect, beforeEach } from "vitest";
import { collectTranslatable } from "../src/dom";

beforeEach(() => {
  document.body.innerHTML = "";
  document.head.innerHTML = "";
  document.title = "";
});

describe("collectTranslatable", () => {
  it("collects visible text nodes from body", () => {
    document.body.innerHTML = `<p>Hei verden</p><p>Vi selger sykler</p>`;
    const items = collectTranslatable(document);
    const texts = items.map((i) => i.text);
    expect(texts).toContain("Hei verden");
    expect(texts).toContain("Vi selger sykler");
  });

  it("ignores script and style content", () => {
    document.body.innerHTML = `
      <p>Hei</p>
      <script>const x = "ikke oversett dette";</script>
      <style>.a { content: "heller ikke" }</style>
    `;
    const items = collectTranslatable(document);
    const texts = items.map((i) => i.text);
    expect(texts).toContain("Hei");
    expect(texts.some((t) => t.includes("ikke oversett"))).toBe(false);
    expect(texts.some((t) => t.includes("heller ikke"))).toBe(false);
  });

  it("ignores empty and whitespace-only nodes", () => {
    document.body.innerHTML = `<p>  </p><p>Innhold</p><p></p>`;
    const items = collectTranslatable(document);
    expect(items.map((i) => i.text)).toEqual(["Innhold"]);
  });

  it("includes title element", () => {
    document.title = "Sideoverskrift";
    const items = collectTranslatable(document);
    expect(items.some((i) => i.text === "Sideoverskrift")).toBe(true);
  });

  it("includes meta description content", () => {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Vi selger gode sykler");
    document.head.appendChild(meta);
    const items = collectTranslatable(document);
    expect(items.some((i) => i.text === "Vi selger gode sykler")).toBe(true);
  });

  it("includes image alt attributes", () => {
    document.body.innerHTML = `<img src="/x.jpg" alt="Sykkel ved sjøen">`;
    const items = collectTranslatable(document);
    expect(items.some((i) => i.text === "Sykkel ved sjøen")).toBe(true);
  });

  it("respects data-lingvo-skip attribute on ancestor", () => {
    document.body.innerHTML = `
      <p>Oversett meg</p>
      <div data-lingvo-skip><p>Ikke oversett</p></div>
    `;
    const items = collectTranslatable(document);
    const texts = items.map((i) => i.text);
    expect(texts).toContain("Oversett meg");
    expect(texts).not.toContain("Ikke oversett");
  });

  it("returns nodes with stable refs for later replacement", () => {
    document.body.innerHTML = `<p>Hei</p>`;
    const items = collectTranslatable(document);
    const item = items.find((i) => i.text === "Hei")!;
    expect(item.kind).toBe("text");
    if (item.kind === "text") {
      expect(item.node).toBeTruthy();
    }
  });
});
