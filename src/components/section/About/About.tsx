import { Code2, Database, Layers3, ServerCog } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { Container } from '../../ui/Container';
import { SectionTitle } from '../../ui/SectionTitle';

import type { TranslationResources } from '@/app/i18n/resources';

type HighlightKey = keyof TranslationResources['about']['highlights'];

const highlights = [
  {
    id: 'backend',
    icon: ServerCog,
  },
  {
    id: 'fullstack',
    icon: Layers3,
  },
  {
    id: 'data',
    icon: Database,
  },
  {
    id: 'modernization',
    icon: Code2,
  },
] as const satisfies readonly {
  id: HighlightKey;
  icon: typeof ServerCog;
}[];

export function About() {
  const { t } = useTranslation('about');

  return (
    <section id="about" className="py-24">
      <Container>
        <SectionTitle>{t('title')}</SectionTitle>

        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <p className="text-lg leading-8 text-muted-foreground">
              {t('biography.introduction')}
            </p>

            <p className="mt-6 leading-7 text-muted-foreground">
              {t('biography.experience')}
            </p>

            <p className="mt-6 leading-7 text-muted-foreground">
              {t('biography.development')}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <article
                  key={item.id}
                  className="
                    rounded-2xl
                    border
                    border-border
                    bg-card
                    p-5
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:border-primary/40
                  "
                >
                  <div
                    className="
                      mb-4
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-xl
                      bg-primary/10
                      text-primary
                    "
                  >
                    <Icon size={20} aria-hidden="true" />
                  </div>

                  <h3 className="font-semibold text-foreground">
                    {t(`highlights.${item.id}.title`)}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {t(`highlights.${item.id}.description`)}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
