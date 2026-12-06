import LanguageDetector from 'i18next-browser-languagedetector';

import { getPreferredLanguage, normalizeLanguage, storeLanguage } from '@/utils/language';

export const LANGUAGE_DETECTOR_NAME = 'devportfolio';

const languageDetector = new LanguageDetector();

languageDetector.addDetector({
  name: LANGUAGE_DETECTOR_NAME,

  lookup() {
    return getPreferredLanguage();
  },

  cacheUserLanguage(value: string) {
    const language = normalizeLanguage(value);

    if (language) {
      storeLanguage(language);
    }
  },
});

export default languageDetector;
