import { Link } from 'react-router-dom';

import { navigation } from '../../../constants/navigation';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  return (
    <div
      id="mobile-navigation"
      inert={!isOpen}
      className={`
        absolute
        left-0
        top-full
        w-full
        overflow-hidden
        border-b
        border-border
        bg-background
        transition-all
        duration-300
        motion-reduce:transition-none
        lg:hidden
        ${isOpen ? 'visible max-h-96 opacity-100' : 'invisible max-h-0 opacity-0'}
      `}
    >
      <nav aria-label="Navegación móvil" className="mx-auto max-w-7xl px-6 py-6">
        <ul className="flex flex-col gap-2">
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                to={item.href}
                onClick={onClose}
                className="
                  block
                  rounded-lg
                  px-4
                  py-3
                  text-base
                  font-medium
                  text-muted-foreground
                  transition-colors
                  hover:bg-muted
                  hover:text-foreground
                  focus-visible:outline-2
                  focus-visible:outline-ring
                "
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
