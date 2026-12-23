/**
 * File: src/components/layout/Navbar.tsx
 * Purpose: Renders the site header and primary navigation.
 * Used by: PageLayout.
 * Notes: Uses shared navigation config.
 */
import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from '@/components/ui/icons';
import { PRIMARY_NAV_ITEMS } from '@/config/navigation';
import { useScrolled } from '@/hooks/useScrolled';

export const Navbar: FC = () => {
  const scrolled = useScrolled(64);
  const { pathname } = useLocation();
  const isHomePage = pathname === '/';
  const solidBackground = scrolled || !isHomePage;

  const linkClassName =
    'group relative py-2 text-sm font-semibold text-white/90 transition-colors duration-200 hover:text-white focus-visible:text-white';

  return (
    <header
      className={`fixed z-header text-white transition-[background-color,box-shadow,backdrop-filter] duration-300 ${
        isHomePage
          ? `inset-x-3 top-3 rounded-md sm:inset-x-5 sm:top-4 lg:inset-x-8 ${
              solidBackground ? 'bg-secondary/95 shadow-nav backdrop-blur-md' : 'bg-transparent'
            }`
          : `inset-x-0 top-0 ${
              solidBackground ? 'bg-secondary/95 shadow-nav backdrop-blur-md' : 'bg-transparent'
            }`
      }`}
    >
      <div className="mx-auto grid h-[68px] max-w-content grid-cols-[1fr_auto] items-center px-gutter transition-[height] duration-300 md:px-gutter-md lg:h-[76px] lg:grid-cols-[1fr_auto_1fr] lg:px-gutter-lg">
        <Link to="/" className="justify-self-start" aria-label="Metro Finance home">
          <img
            src="/images/logo.svg"
            alt="Metro Finance"
            width={120}
            height={36}
            className="h-auto w-[104px] sm:w-[120px]"
          />
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {PRIMARY_NAV_ITEMS.map((item) => {
            const className = linkClassName;
            const underline = (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-primary transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100"
              />
            );

            return item.isRoute ? (
              <Link key={item.label} to={item.href} className={className}>
                {item.label}
                {underline}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className={className}>
                {item.label}
                {underline}
              </a>
            );
          })}
        </nav>
        <Link
          to="/#contact"
          className="inline-flex h-11 items-center gap-2 justify-self-end rounded-sm bg-secondary px-4 text-xs font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-primary focus-visible:bg-primary"
        >
          Let&apos;s connect <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </header>
  );
};
