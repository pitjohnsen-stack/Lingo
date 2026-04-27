import type { TranslatableItem } from "./dom";

const TRANSLATED_ATTR = "data-lingvo-translated";

export function applyTranslations(
  items: TranslatableItem[],
  translations: string[]
): void {
  if (items.length !== translations.length) {
    throw new Error(
      `applyTranslations length mismatch: items=${items.length} translations=${translations.length}`
    );
  }

  for (let i = 0; i < items.length; i++) {
    const item = items[i]!;
    const value = translations[i]!;
    switch (item.kind) {
      case "text": {
        item.node.nodeValue = value;
        const parent = item.node.parentElement;
        if (parent) parent.setAttribute(TRANSLATED_ATTR, "1");
        break;
      }
      case "title":
        document.title = value;
        break;
      case "meta-description":
        item.element.setAttribute("content", value);
        break;
      case "alt":
        item.element.setAttribute("alt", value);
        item.element.setAttribute(TRANSLATED_ATTR, "1");
        break;
    }
  }
}
