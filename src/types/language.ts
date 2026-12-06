export type Language = 'es' | 'en';

export interface LanguageOption {
  code: Language;
  label: string;
  nativeLabel: string;
}

export interface UseLanguageResult {
  language: Language;
  languages: readonly LanguageOption[];
  currentLanguage: LanguageOption;
  isReady: boolean;
  changeLanguage: (language: Language) => Promise<void>;
}
