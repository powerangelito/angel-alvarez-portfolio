import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';

import { DEFAULT_LANGUAGE, LANGUAGE_OPTIONS } from '@/app/i18n/config';

import { isSupportedLanguage, resolveLanguage } from '@/utils/language';

import type { Language, UseLanguageResult } from '@/types/language';

export function useLanguage(): UseLanguageResult {
  const { i18n, ready } = useTranslation('common');

  const language = resolveLanguage(i18n.resolvedLanguage ?? i18n.language);

  const currentLanguage =
    LANGUAGE_OPTIONS.find((option) => option.code === language) ??
    LANGUAGE_OPTIONS.find((option) => option.code === DEFAULT_LANGUAGE)!;

  const changeLanguage = useCallback(
    async (nextLanguage: Language): Promise<void> => {
      if (!isSupportedLanguage(nextLanguage)) {
        return;
      }

      if (i18n.language === nextLanguage) {
        return;
      }

      await i18n.changeLanguage(nextLanguage);
    },
    [i18n],
  );

  return {
    language,
    languages: LANGUAGE_OPTIONS,
    currentLanguage,
    isReady: ready,
    changeLanguage,
  };
}
