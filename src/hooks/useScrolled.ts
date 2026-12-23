/**
 * File: src/hooks/useScrolled.ts
 * Purpose: Tracks whether the document crossed a scroll threshold.
 * Used by: Navbar and BackToTop.
 * Notes: Registers and cleans up a passive scroll listener.
 */
import { useEffect, useState } from 'react';

/**
 * Tracks whether the viewport has scrolled past a threshold in pixels.
 */
export function useScrolled(threshold = 24): boolean {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
