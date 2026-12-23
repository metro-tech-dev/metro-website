/**
 * File: src/components/layout/BackToTop.tsx
 * Purpose: Renders the control that scrolls the document to the top.
 * Used by: PageLayout.
 * Notes: Uses the shared scroll position hook.
 */
import type { FC } from 'react';
import { ArrowUp } from '@/components/ui/icons';
import { Button } from '@/components/ui';
import { useScrolled } from '@/hooks/useScrolled';

export const BackToTop: FC = () => {
  const scrolled = useScrolled(480);
  if (!scrolled) return null;
  return (
    <Button
      unstyled
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="fixed bottom-6 right-6 z-sticky grid h-12 w-12 place-items-center rounded-full bg-primary text-inverse shadow-floating"
      aria-label="Back to top"
    >
      <ArrowUp size={18} />
    </Button>
  );
};
