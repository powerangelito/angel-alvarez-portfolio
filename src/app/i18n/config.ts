import type { Language, LanguageOption } from '@/types/language';

export const DEFAULT_LANGUAGE: Language = 'es';

export const LANGUAGE_STORAGE_KEY = 'devportfolio-language';

export const DEFAULT_NAMESPACE = 'common';

export const SUPPORTED_LANGUAGES: Language[] = ['es', 'en'];

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  {
    code: 'es',
    label: 'Spanish',
    nativeLabel: 'Español',
  },
  {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
  },
];
