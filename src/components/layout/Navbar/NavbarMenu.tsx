import { Link } from 'react-router-dom';

import { navigation } from '../../../constants/navigation';

export function NavbarMenu() {
  return (
    <nav aria-label="Navegación principal" className="hidden lg:block">
      <ul className="flex items-center gap-6 xl:gap-8">
        {navigation.map((item) => (
          <li key={item.href}>
            <Link
              to={item.href}
              className="
                rounded-sm
                text-sm
                font-medium
                text-muted-foreground
                transition-colors
                hover:text-foreground
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-ring
              "
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
