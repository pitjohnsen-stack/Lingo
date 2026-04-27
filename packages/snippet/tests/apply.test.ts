import { describe, it, expect, beforeEach } from "vitest";
import { collectTranslatable } from "../src/dom";
import { applyTranslations } from "../src/apply";

beforeEach(() => {
  document.body.innerHTML = "";
  document.head.innerHTML = "";
  document.title = "";
});

describe("applyTranslations", () => {
  it("replaces text node content", () => {
    document.body.innerHTML = `<p>Hei</p>`;
    const items = collectTranslatable(document);
    applyTranslations(items, ["Hello"]);
    expect(document.body.textContent?.trim()).toBe("Hello");
  });

  it("replaces document title", () => {
    document.title = "Velkommen";
    const items = collectTranslatable(document);
    applyTranslations(items, ["Welcome"]);
    expect(document.title).toBe("Welcome");
  });

  it("replaces meta description content", () => {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    meta.setAttribute("content", "Norsk beskrivelse");
    document.head.appendChild(meta);
    const items = collectTranslatable(document);
    applyTranslations(items, ["English description"]);
    expect(meta.getAttribute("content")).toBe("English description");
  });

  it("replaces alt attribute", () => {
    document.body.innerHTML = `<img src="/x.jpg" alt="En sykkel">`;
    const items = collectTranslatable(document);
    applyTranslations(items, ["A bicycle"]);
    const img = document.querySelector("img")!;
    expect(img.getAttribute("alt")).toBe("A bicycle");
  });

  it("throws when length mismatches", () => {
    document.body.innerHTML = `<p>Hei</p><p>Verden</p>`;
    const items = collectTranslatable(document);
    expect(() => applyTranslations(items, ["Hello"])).toThrow(/length/);
  });

  it("marks elements as translated to avoid retranslation", () => {
    document.body.innerHTML = `<p>Hei</p>`;
    const items = collectTranslatable(document);
    applyTranslations(items, ["Hello"]);
    const p = document.querySelector("p")!;
    expect(p.hasAttribute("data-lingvo-translated")).toBe(true);
  });
});
