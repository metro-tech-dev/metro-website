/**
 * File: src/data/insights.ts
 * Purpose: Fetches published insights articles from Supabase with fallback sample data when unconfigured.
 * Used by: src/hooks/useInsights.ts and src/pages/InsightDetailPage.tsx.
 * Notes: Maps database snake_case columns to the InsightArticle domain interface.
 */

import type { InsightArticle } from '@/types';
import { INSIGHT_ARTICLES } from './homeData';
import { formatDate } from '@/lib/format';
import { isSupabaseConfigured, requireSupabase } from '@/lib/supabase';

interface ArticleRecord {
  slug: string;
  category: string;
  published_at: string | null;
  read_time: string;
  title: string;
  excerpt: string;
  image: string;
  image_alt: string;
  author_name: string;
  author_role: string;
  body: string[];
}

function toInsightArticle(record: ArticleRecord): InsightArticle {
  return {
    slug: record.slug,
    category: record.category,
    publishedAt: record.published_at ? formatDate(record.published_at) : 'Draft',
    readTime: record.read_time,
    title: record.title,
    excerpt: record.excerpt,
    image: record.image,
    imageAlt: record.image_alt,
    author: { name: record.author_name, role: record.author_role },
    body: record.body,
  };
}

export async function getPublishedInsights(): Promise<InsightArticle[]> {
  if (!isSupabaseConfigured) return INSIGHT_ARTICLES;

  const client = requireSupabase();
  const { data, error } = await client
    .from('articles')
    .select(
      'slug, category, published_at, read_time, title, excerpt, image, image_alt, author_name, author_role, body',
    )
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (error) throw new Error(`Could not load insights: ${error.message}`);
  return (data as ArticleRecord[]).map(toInsightArticle);
}

export async function getPublishedInsight(slug: string): Promise<InsightArticle | null> {
  const articles = await getPublishedInsights();
  return articles.find((article) => article.slug === slug) ?? null;
}
