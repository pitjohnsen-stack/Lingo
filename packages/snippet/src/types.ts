export interface LingvoConfig {
  apiUrl: string;
  targetLang: string;
}

export interface TranslateRequest {
  texts: string[];
  targetLang: string;
}

export interface TranslateResponse {
  translations: string[];
}
