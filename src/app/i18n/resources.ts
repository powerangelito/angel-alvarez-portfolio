import esCommon from '@/locales/es/common.json';
import esNavigation from '@/locales/es/navigation.json';

import enCommon from '@/locales/en/common.json';
import enNavigation from '@/locales/en/navigation.json';

export const resources = {
  es: {
    common: esCommon,
    navigation: esNavigation,
  },
  en: {
    common: enCommon,
    navigation: enNavigation,
  },
} as const;

export type TranslationResources = typeof resources.es;

export type TranslationNamespace = keyof TranslationResources;

export const namespaces = Object.keys(resources.es) as TranslationNamespace[];
