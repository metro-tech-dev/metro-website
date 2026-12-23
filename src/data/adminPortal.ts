/**
 * File: src/data/adminPortal.ts
 * Purpose: Provides data operations for the administration portal.
 * Used by: AdminPage.
 * Notes: Keeps external data access outside UI components.
 */
import { requireSupabase } from '@/lib/supabase';

export type ArticleStatus = 'draft' | 'published';
export type SubmissionStatus = 'new' | 'read' | 'replied' | 'archived';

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

const ARTICLE_IMAGE_BUCKET = 'article-covers';

export async function listAdminArticles(): Promise<AdminArticle[]> {
  const { data, error } = await requireSupabase()
    .from('articles')
    .select('*')
    .order('updated_at', { ascending: false })
    .returns<AdminArticle[]>();

  if (error) throw new Error(`Could not load blog articles: ${error.message}`);
  return data;
}

export async function listContactSubmissions(): Promise<ContactSubmission[]> {
  const { data, error } = await requireSupabase()
    .from('contact_submissions')
    .select(
      'id, full_name, role, company, location, email, phone, service, message, status, created_at'
    )
    .order('created_at', { ascending: false })
    .returns<ContactSubmission[]>();

  if (error) throw new Error(`Could not load contact form requests: ${error.message}`);
  return data;
}

export async function createContactSubmission(input: ContactSubmissionInput): Promise<void> {
  const { error } = await requireSupabase().from('contact_submissions').insert(input);
  if (error) throw new Error(`Could not send your enquiry: ${error.message}`);
}

export async function saveArticle(article: ArticleInput, id?: string): Promise<void> {
  const client = requireSupabase();
  const result = id
    ? await client.from('articles').update(article).eq('id', id)
    : await client.from('articles').insert(article);

  if (result.error) throw new Error(`Could not save blog article: ${result.error.message}`);
}

export async function setArticleStatus(
  article: Pick<AdminArticle, 'id' | 'published_at'>,
  status: ArticleStatus
): Promise<void> {
  const publishedAt =
    status === 'published' ? (article.published_at ?? new Date().toISOString()) : null;
  const { error } = await requireSupabase()
    .from('articles')
    .update({ status, published_at: publishedAt })
    .eq('id', article.id);

  if (error) throw new Error(`Could not update article status: ${error.message}`);
}

export async function removeArticle(id: string): Promise<void> {
  const { error } = await requireSupabase().from('articles').delete().eq('id', id);
  if (error) throw new Error(`Could not delete blog article: ${error.message}`);
}

export async function updateContactSubmissionStatus(
  id: string,
  status: SubmissionStatus
): Promise<void> {
  const { error } = await requireSupabase()
    .from('contact_submissions')
    .update({ status })
    .eq('id', id);

  if (error) throw new Error(`Could not update contact request: ${error.message}`);
}

export async function uploadArticleCover(
  file: File,
  articleSlug: string
): Promise<{ path: string; publicUrl: string }> {
  const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/avif'];
  const maxBytes = 8 * 1024 * 1024;
  if (!allowedTypes.includes(file.type)) {
    throw new Error('Choose a JPG, PNG, WebP, or AVIF cover image.');
  }
  if (file.size > maxBytes) throw new Error('Cover images must be 8 MB or smaller.');

  const extension = file.name.split('.').pop()?.toLowerCase() || 'jpg';
  const safeSlug = articleSlug.replace(/[^a-z0-9-]/g, '').slice(0, 60) || 'article';
  const path = `${safeSlug}/${crypto.randomUUID()}.${extension}`;
  const client = requireSupabase();
  const { error } = await client.storage.from(ARTICLE_IMAGE_BUCKET).upload(path, file, {
    cacheControl: '3600',
    contentType: file.type,
    upsert: false,
  });

  if (error) throw new Error(`Could not upload cover image: ${error.message}`);
  const { data } = client.storage.from(ARTICLE_IMAGE_BUCKET).getPublicUrl(path);
  return { path, publicUrl: data.publicUrl };
}

export async function removeArticleCover(path: string): Promise<void> {
  const { error } = await requireSupabase().storage.from(ARTICLE_IMAGE_BUCKET).remove([path]);
  if (error) throw new Error(`Could not remove the previous cover image: ${error.message}`);
}

export function getArticleCoverPath(url: string): string | null {
  const marker = `/storage/v1/object/public/${ARTICLE_IMAGE_BUCKET}/`;
  const markerIndex = url.indexOf(marker);
  return markerIndex < 0 ? null : decodeURIComponent(url.slice(markerIndex + marker.length));
}
