import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export function NavbarLogo() {
  const { t } = useTranslation(['navigation', 'common']);

  return (
    <Link to="/#home" className="flex items-center gap-3" aria-label={t('navigation:brand.goHome')}>
      <div
        className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-xl
                bg-primary
                font-bold
                text-primary-foreground
            "
      >
        A
      </div>

      <div>
        <p className="font-bold">Angel Alvarez</p>

        <span className="text-xs text-muted-foreground">{t('common:profile.role')}</span>
      </div>
    </Link>
  );
}
