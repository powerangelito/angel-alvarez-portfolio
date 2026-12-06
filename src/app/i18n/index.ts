import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { DEFAULT_LANGUAGE, DEFAULT_NAMESPACE, SUPPORTED_LANGUAGES } from './config';

import languageDetector, { LANGUAGE_DETECTOR_NAME } from './detector';

import { namespaces, resources } from './resources';

import { applyDocumentLanguage, resolveLanguage } from '@/utils/language';

i18n.on('languageChanged', (language) => {
  applyDocumentLanguage(resolveLanguage(language));
});

export const i18nReady = i18n
  .use(languageDetector)
  .use(initReactI18next)
  .init({
    resources,

    supportedLngs: SUPPORTED_LANGUAGES,

    fallbackLng: DEFAULT_LANGUAGE,

    defaultNS: DEFAULT_NAMESPACE,

    ns: namespaces,

    returnNull: false,

    load: 'languageOnly',

    debug: false,

    detection: {
      order: [LANGUAGE_DETECTOR_NAME],
      caches: [LANGUAGE_DETECTOR_NAME],
    },

    interpolation: {
      escapeValue: false,
    },

    react: {
      useSuspense: false,
    },
  })
  .then(() => {
    applyDocumentLanguage(resolveLanguage(i18n.resolvedLanguage ?? i18n.language));
  });

export default i18n;
