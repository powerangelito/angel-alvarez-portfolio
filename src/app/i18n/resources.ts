import esCommon from '@/locales/es/common.json';
import esNavigation from '@/locales/es/navigation.json';
import esHero from '@/locales/es/hero.json';
import esAbout from '@/locales/es/about.json';

import enCommon from '@/locales/en/common.json';
import enNavigation from '@/locales/en/navigation.json';
import enHero from '@/locales/en/hero.json';
import enAbout from '@/locales/en/about.json';

export const resources = {
  es: {
    common: esCommon,
    navigation: esNavigation,
    hero: esHero,
    about: esAbout,
  },
  en: {
    common: enCommon,
    navigation: enNavigation,
    hero: enHero,
    about: enAbout,
  },
} as const;

export type TranslationResources = typeof resources.es;

export type TranslationNamespace = keyof TranslationResources;

export const namespaces = Object.keys(resources.es) as TranslationNamespace[];
