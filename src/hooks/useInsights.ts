/**
 * File: src/hooks/useInsights.ts
 * Purpose: Loads insight records and exposes request state.
 * Used by: insights pages and sections.
 * Notes: Centralizes loading and error state.
 */
import { useCallback, useEffect, useState } from 'react';
import type { InsightArticle } from '@/types';
import { getPublishedInsights } from '@/data/insights';

export function useInsights() {
  const [articles, setArticles] = useState<InsightArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setArticles(await getPublishedInsights());
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to load insights.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { articles, loading, error, refresh };
}
