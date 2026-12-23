/**
 * File: src/lib/format.ts
 * Purpose: Shared formatting and error-extraction helpers reused across data modules and pages.
 * Used by: src/data/insights.ts, src/pages/AdminPage.tsx, and components displaying dates or errors.
 * Notes: Pure functions with no side effects or external dependencies.
 */

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function getErrorMessage(caught: unknown, fallback: string): string {
  return caught instanceof Error ? caught.message : fallback;
}
