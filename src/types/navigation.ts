import type { TranslationResources } from '@/app/i18n/resources';

type NavigationMenuKey = keyof TranslationResources['navigation']['menu'];

export type NavigationLabelKey = `menu.${NavigationMenuKey}`;

export interface NavigationItem {
  labelKey: NavigationLabelKey;
  href: string;
}
