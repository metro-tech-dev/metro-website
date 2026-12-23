/**
 * File: src/types/admin.ts
 * Purpose: Defines shared article and contact submission types for the admin workspace.
 * Used by: src/data/adminPortal.ts and src/pages/AdminPage.tsx.
 * Notes: Field names follow the Supabase table column names.
 */
export type AdminTab = 'overview' | 'articles' | 'inbox';
export type ArticleStatus = 'draft' | 'published';
export type SubmissionStatus = 'new' | 'read' | 'replied' | 'archived';

export interface ArticleDraft {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  body: string;
  image: string;
  image_alt: string;
  author_name: string;
  author_role: string;
  read_time: string;
}

export interface AdminArticle {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string[];
  image: string;
  image_alt: string;
  author_name: string;
  author_role: string;
  read_time: string;
  status: ArticleStatus;
  published_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface ContactSubmission {
  id: string;
  full_name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  status: SubmissionStatus;
  created_at: string;
}

export interface ContactSubmissionInput {
  full_name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

export type ArticleInput = Omit<AdminArticle, 'id' | 'created_at' | 'updated_at'>;
