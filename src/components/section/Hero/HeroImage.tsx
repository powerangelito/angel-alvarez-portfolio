import { useTranslation } from 'react-i18next';

import me from '@/assets/me.jpg';

import { portfolio } from '@/app/config/portfolio';

export function HeroImage() {
  const { t } = useTranslation(['hero']);
  return (
    <div
      className="
              mx-auto
              mt-16
              flex
              h-60
              w-60
              items-center
              justify-center
              overflow-hidden
              rounded-full
              border
              border-border
              bg-card
            "
    >
      <img
        src={me}
        alt={t('accessibility.profileImage', {
          name: portfolio.personal.name,
        })}
        className="h-full w-full rounded-full object-cover"
        width={240}
        height={240}
      />
    </div>
  );
}
