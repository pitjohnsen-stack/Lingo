export type TranslatableItem =
  | { kind: "text"; text: string; node: Text }
  | { kind: "title"; text: string }
  | { kind: "meta-description"; text: string; element: HTMLMetaElement }
  | { kind: "alt"; text: string; element: HTMLElement };

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "CODE", "PRE"]);
const SKIP_ATTR = "data-lingvo-skip";

function walkTextNodes(root: Node, out: Text[]): void {
  for (let child = root.firstChild; child; child = child.nextSibling) {
    if (child.nodeType === 1) {
      const el = child as Element;
      if (SKIP_TAGS.has(el.tagName)) continue;
      if (el.hasAttribute(SKIP_ATTR)) continue;
      walkTextNodes(el, out);
    } else if (child.nodeType === 3) {
      const text = child as Text;
      if (text.nodeValue && text.nodeValue.trim()) {
        out.push(text);
      }
    }
  }
}

function isInsideSkip(el: Element): boolean {
  let cur: Element | null = el;
  while (cur) {
    if (cur.hasAttribute(SKIP_ATTR)) return true;
    cur = cur.parentElement;
  }
  return false;
}

export function collectTranslatable(doc: Document): TranslatableItem[] {
  const items: TranslatableItem[] = [];

  if (doc.title.trim()) {
    items.push({ kind: "title", text: doc.title });
  }

  const metaDesc = doc.querySelector(
    'meta[name="description"]'
  ) as HTMLMetaElement | null;
  if (metaDesc) {
    const content = metaDesc.getAttribute("content")?.trim() ?? "";
    if (content) {
      items.push({ kind: "meta-description", text: content, element: metaDesc });
    }
  }

  doc.querySelectorAll<HTMLElement>("[alt]").forEach((el) => {
    if (isInsideSkip(el)) return;
    const alt = el.getAttribute("alt")?.trim() ?? "";
    if (alt) items.push({ kind: "alt", text: alt, element: el });
  });

  const textNodes: Text[] = [];
  if (doc.body) walkTextNodes(doc.body, textNodes);
  for (const node of textNodes) {
    items.push({ kind: "text", text: node.nodeValue!.trim(), node });
  }

  return items;
}
