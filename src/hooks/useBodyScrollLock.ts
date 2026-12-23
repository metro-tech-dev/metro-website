/**
 * File: src/hooks/useBodyScrollLock.ts
 * Purpose: Locks body scrolling while an overlay is active.
 * Used by: Modal.
 * Notes: Restores the previous body style on cleanup.
 */
import { useEffect } from 'react';

/**
 * Locks document body scroll while overlays (modals or mobile drawers) are open.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [locked]);
}
