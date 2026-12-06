import { DEFAULT_LANGUAGE, LANGUAGE_STORAGE_KEY, SUPPORTED_LANGUAGES } from '@/app/i18n/config';

import type { Language } from '@/types/language';

export function isSupportedLanguage(value: unknown): value is Language {
  return SUPPORTED_LANGUAGES.some((language) => language === value);
}

export function normalizeLanguage(value: unknown): Language | undefined {
  if (typeof value !== 'string') {
    return undefined;
  }

  const normalizedLanguage = value.trim().toLowerCase().replace(/_/g, '-').split('-')[0];

  return isSupportedLanguage(normalizedLanguage) ? normalizedLanguage : undefined;
}

export function resolveLanguage(value: unknown): Language {
  return normalizeLanguage(value) ?? DEFAULT_LANGUAGE;
}

export function getStoredLanguage(): Language | undefined {
  if (typeof window === 'undefined') {
    return undefined;
  }

  try {
    const storedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

    return normalizeLanguage(storedLanguage);
  } catch {
    return undefined;
  }
}

export function storeLanguage(language: Language): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    // The language remains available for the current session.
  }
}

export function getBrowserLanguage(): Language | undefined {
  if (typeof navigator === 'undefined') {
    return undefined;
  }

  const browserLanguages = [...(navigator.languages ?? []), navigator.language];

  for (const browserLanguage of browserLanguages) {
    const language = normalizeLanguage(browserLanguage);

    if (language) {
      return language;
    }
  }

  return undefined;
}

export function getPreferredLanguage(): Language {
  return getStoredLanguage() ?? getBrowserLanguage() ?? DEFAULT_LANGUAGE;
}

export function applyDocumentLanguage(language: Language): void {
  if (typeof document === 'undefined') {
    return;
  }

  document.documentElement.lang = language;
}
