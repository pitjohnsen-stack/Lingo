export interface TranslateRequest {
  texts: string[];
  targetLang: string;
}

export interface TranslateResponse {
  translations: string[];
}

export type GeminiTranslator = (
  texts: string[],
  targetLang: string
) => Promise<string[]>;
