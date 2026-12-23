/**
 * File: src/hooks/useInsight.ts
 * Purpose: Loads an individual published insight and exposes its request state.
 * Used by: src/pages/InsightDetailPage.tsx.
 * Notes: Ignores a response when the route changes or the page unmounts.
 */
import { useEffect, useState } from 'react';
import { getPublishedInsight } from '@/data/insights';
import type { InsightArticle } from '@/types';

export function useInsight(slug: string | undefined) {
  const [article, setArticle] = useState<InsightArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    void getPublishedInsight(slug ?? '')
      .then((result) => {
        if (active) setArticle(result);
      })
      .catch((caught: unknown) => {
        if (active) {
          setError(caught instanceof Error ? caught.message : 'Unable to load this article.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug]);

  return { article, loading, error };
}
