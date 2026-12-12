import { useTranslation } from 'react-i18next';

import { Container } from '../../ui/Container';
import { HeroActions } from './HeroActions';
import { HeroBadges } from './HeroBadges';
import { HeroContent } from './HeroContent';
import { HeroImage } from './HeroImage';

import { portfolio } from '@/app/config/portfolio';

export function Hero() {

  const { t } = useTranslation(['hero', 'common']);

  return (
    <section id="home" className="py-24 lg:py-36">
      <Container>
        <HeroContent
          greeting={t('hero:greeting')}
          name={portfolio.personal.name}
          title={t('common:profile.seniorRole')}
          description={t('hero:description')}
        />

        <HeroBadges technologies={portfolio.technologies} />

        <HeroActions />

        <HeroImage />
      </Container>
    </section>
  );
}
