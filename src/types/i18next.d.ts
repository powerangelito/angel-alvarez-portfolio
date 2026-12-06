import 'i18next';

import type { DEFAULT_NAMESPACE } from '@/app/i18n/config';
import type { TranslationResources } from '@/app/i18n/resources';

declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: typeof DEFAULT_NAMESPACE;
    resources: TranslationResources;
    strictKeyChecks: true;
    returnNull: false;
  }
}
