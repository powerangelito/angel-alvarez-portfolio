
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { LanguageToggle } from '@/components/ui/LanguageToggle';

import { Container } from '../../ui/Container';
import { ThemeToggle } from '../../ui/ThemeToggle';

import { MobileMenu } from './MobileMenu';
import { NavbarLogo } from './NavbarLogo';
import { NavbarMenu } from './NavbarMenu';

export function Navbar() {
  const { t } = useTranslation('navigation');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  function toggleMobileMenu() {
    setIsMobileMenuOpen((current) => !current);
  }

  function closeMobileMenu() {
    setIsMobileMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <Container>
        <div className="flex h-20 items-center justify-between gap-4">
          <NavbarLogo />

          <NavbarMenu />

          <div className="relative z-10 flex shrink-0 items-center gap-2">
            <LanguageToggle />

            <ThemeToggle />

            <button
              type="button"
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? t('accessibility.closeMenu') : t('accessibility.openMenu')}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                text-muted-foreground
                transition-colors
                hover:bg-muted
                hover:text-foreground
                focus-visible:outline-2
                focus-visible:outline-ring
                lg:hidden
              "
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </Container>

      <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
    </header>
  );
}
