/**
 * File: src/components/layout/Breadcrumbs.tsx
 * Purpose: Renders accessible breadcrumb navigation for nested pages.
 * Used by: insight detail route.
 * Notes: Breadcrumb links reflect the current route hierarchy.
 */
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { CaretRight, HouseSimple } from '@/components/ui/icons';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

export const Breadcrumbs: FC<{ items: BreadcrumbItem[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-8">
    <ol className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1 text-sm text-secondaryText">
      {items.map((item, index) => {
        const isCurrent = index === items.length - 1;
        const isHome = index === 0 && item.to === '/';

        return (
          <li key={`${item.label}-${index}`} className="flex min-w-0 items-center gap-2">
            {index > 0 && (
              <CaretRight size={14} className="shrink-0 text-muted" aria-hidden="true" />
            )}
            {isCurrent ? (
              <span
                className="max-w-[min(60vw,32rem)] truncate font-medium text-foreground"
                aria-current="page"
              >
                {item.label}
              </span>
            ) : item.to ? (
              <Link
                to={item.to}
                aria-label={isHome ? 'Home' : undefined}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-primary-text focus-visible:text-primary-text"
              >
                {isHome && <HouseSimple size={16} aria-hidden="true" />}
                <span>{isHome ? 'Home' : item.label}</span>
              </Link>
            ) : (
              <span className="truncate">{item.label}</span>
            )}
          </li>
        );
      })}
    </ol>
  </nav>
);
