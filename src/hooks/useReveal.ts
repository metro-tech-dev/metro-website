/**
 * File: src/hooks/useReveal.ts
 * Purpose: Triggers reveal behavior when elements enter the viewport.
 * Used by: homepage sections.
 * Notes: Uses IntersectionObserver with cleanup.
 */
import { useEffect, useRef, useState } from 'react';

/**
 * Observes element intersection to trigger subtle, one-time entrance transitions.
 * Immediately marks visible when prefers-reduced-motion is enabled.
 */
export function useReveal<T extends HTMLElement>(threshold = 0.12) {
  const ref = useRef<T | null>(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (visible) return;
    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, visible]);

  return { ref, visible };
}
