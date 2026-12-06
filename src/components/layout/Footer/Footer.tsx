import { useTranslation } from 'react-i18next';

import { Container } from '@/components/ui/Container';
import { portfolio } from '@/app/config/portfolio';

export function Footer() {
  const { t } = useTranslation('navigation');

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border py-8">
      <Container>
        <p className="text-center text-sm text-muted-foreground">
          © {currentYear} {portfolio.personal.name}. {t('footer.rightsReserved')}
        </p>
      </Container>
    </footer>
  );
}
