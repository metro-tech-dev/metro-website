/**
 * File: src/components/layout/MobileNav.tsx
 * Purpose: Renders the responsive mobile navigation menu.
 * Used by: Navbar.
 * Notes: Receives menu state and actions through props.
 */
import { useRef, type FC } from 'react';
import { Cross } from '@/components/ui/icons';
import { Button } from '@/components/ui';
import { Link } from 'react-router-dom';
import { PRIMARY_NAV_ITEMS } from '@/config/navigation';
import { useDialogAccessibility } from '@/hooks/useDialogAccessibility';

export const MobileNav: FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogAccessibility(open, onClose, dialogRef);
  if (!open) return null;
  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-drawer bg-secondary/40 backdrop-blur-sm lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
      tabIndex={-1}
    >
      <aside className="ml-auto h-full w-[min(88%,360px)] bg-background p-6 shadow-modal">
        <div className="flex items-center justify-between">
          <Link to="/" onClick={onClose} className="font-display text-lg font-bold text-secondary">
            Metro<span className="text-primary">.</span>
          </Link>
          <Button
            unstyled
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-button border border-border"
            aria-label="Close navigation"
          >
            <Cross size={20} />
          </Button>
        </div>
        <nav className="mt-10 flex flex-col gap-2" aria-label="Mobile navigation">
          {PRIMARY_NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                to={item.href}
                onClick={onClose}
                className="rounded-card px-4 py-3 text-base font-semibold hover:bg-surface"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="rounded-card px-4 py-3 text-base font-semibold hover:bg-surface"
              >
                {item.label}
              </a>
            )
          )}
        </nav>
      </aside>
    </div>
  );
};
