/**
 * File: src/config/admin.ts
 * Purpose: Holds default values for admin article editing forms.
 * Used by: src/pages/AdminPage.tsx.
 * Notes: The values are copied into page state before editing.
 */
import type { ArticleDraft } from '@/types/admin';

export const EMPTY_ARTICLE_DRAFT: ArticleDraft = {
  title: '',
  slug: '',
  category: '',
  excerpt: '',
  body: '',
  image: '',
  image_alt: '',
  author_name: '',
  author_role: '',
  read_time: '5 min read',
};
