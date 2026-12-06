import type { NavigationItem } from '@/types/navigation';

export const navigation = [
  {
    labelKey: 'menu.home',
    href: '/#home',
  },
  {
    labelKey: 'menu.about',
    href: '/#about',
  },
  {
    labelKey: 'menu.experience',
    href: '/#experience',
  },
  {
    labelKey: 'menu.skills',
    href: '/#skills',
  },
  {
    labelKey: 'menu.projects',
    href: '/#projects',
  },
  {
    labelKey: 'menu.contact',
    href: '/#contact',
  },
] as const satisfies readonly NavigationItem[];
