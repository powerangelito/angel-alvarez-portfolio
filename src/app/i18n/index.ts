import i18n from 'i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import { initReactI18next } from 'react-i18next';

import { DEFAULT_LANGUAGE, DEFAULT_NAMESPACE, LANGUAGE_STORAGE_KEY, SUPPORTED_LANGUAGES } from './config';

import { resources } from './resources';

export const i18nReady = i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,

    supportedLngs: SUPPORTED_LANGUAGES,

    fallbackLng: DEFAULT_LANGUAGE,

    defaultNS: DEFAULT_NAMESPACE,

    ns: [DEFAULT_NAMESPACE],

    load: 'languageOnly',

    debug: false,

    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: LANGUAGE_STORAGE_KEY,
    },

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  });

export default i18n;
