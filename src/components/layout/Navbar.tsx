import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { PRIMARY_NAV_ITEMS } from '@/config/navigation';

interface NavbarProps {
  onMenu: () => void;
  onScheduleCall: () => void;
}

export const Navbar: FC<NavbarProps> = ({ onMenu, onScheduleCall }) => (
  <header className="absolute inset-x-0 top-0 z-header bg-black/10 text-white">
    <div className="mx-auto flex h-16 max-w-content items-center justify-between px-gutter md:px-gutter-md lg:h-[76px] lg:px-gutter-lg">
      <Link to="/" className="font-display text-lg font-bold tracking-tight text-white">
        <img src="/images/logo.svg" alt="Metro Capital Partners logo" width={120} height={24} />
      </Link>
      <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
        {PRIMARY_NAV_ITEMS.map((item) =>
          item.isRoute ? (
            <Link
              key={item.label}
              to={item.href}
              className="text-xs font-medium text-white/85 transition-colors hover:text-primary"
            >
              {item.label}
            </Link>
          ) : (
            <a
              key={item.label}
              href={item.href}
              className="text-xs font-medium text-white/85 transition-colors hover:text-primary"
            >
              {item.label}
            </a>
          ),
        )}
      </nav>
      <button
        type="button"
        onClick={onScheduleCall}
        className="hidden rounded-sm bg-secondary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary md:block"
      >
        Contact Sales <span aria-hidden="true">↗</span>
      </button>
      <button
        type="button"
        onClick={onMenu}
        className="grid h-10 w-10 place-items-center rounded-sm bg-secondary text-white lg:hidden"
        aria-label="Open navigation"
      >
        <Menu size={19} />
      </button>
    </div>
  </header>
);
