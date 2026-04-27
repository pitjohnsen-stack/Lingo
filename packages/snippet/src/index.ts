import type { LingvoConfig } from "./types";
import { collectTranslatable, type TranslatableItem } from "./dom";
import { fetchTranslations } from "./translator";
import { applyTranslations } from "./apply";
import { observeMutations } from "./observer";

const DEFAULT_CONFIG: LingvoConfig = {
  apiUrl: "https://lingvo-worker.example.workers.dev",
  targetLang: "en",
};

declare global {
  interface Window {
    LingvoConfig?: Partial<LingvoConfig>;
  }
}

function readConfig(): LingvoConfig {
  return { ...DEFAULT_CONFIG, ...(window.LingvoConfig ?? {}) };
}

let inFlight = false;

async function translatePage(config: LingvoConfig): Promise<void> {
  if (inFlight) return;
  inFlight = true;
  try {
    const items: TranslatableItem[] = collectTranslatable(document);
    if (items.length === 0) return;
    const texts = items.map((i) => i.text);
    const translations = await fetchTranslations(
      texts,
      config.targetLang,
      `${config.apiUrl}/v1/translate`
    );
    applyTranslations(items, translations);
  } catch (err) {
    console.error("[lingvo] translation failed", err);
  } finally {
    inFlight = false;
  }
}

export async function init(): Promise<void> {
  const config = readConfig();
  await translatePage(config);
  observeMutations(document.body, () => void translatePage(config), 250);
}

if (typeof window !== "undefined") {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => void init());
  } else {
    void init();
  }
}
