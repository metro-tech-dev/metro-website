/**
 * File: src/components/admin/ArticleEditor.tsx
 * Purpose: Renders the create and edit form for insight articles.
 * Used by: src/pages/AdminPage.tsx.
 * Notes: Draft values and persistence are controlled by the parent page.
 */
import { useId, useRef, type FormEventHandler } from 'react';
import { FilePlus, X } from '@/components/ui/icons';
import { Button, Input, Textarea } from '@/components/ui';
import { slugify } from '@/lib/format';
import type { AdminArticle, ArticleDraft } from '@/types/admin';
import { useDialogAccessibility } from '@/hooks/useDialogAccessibility';

const inputClass =
  'mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';
const textareaClass =
  'mt-2 min-h-28 w-full rounded-lg border border-border bg-white px-3 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';

interface ArticleEditorProps {
  open: boolean;
  editing: AdminArticle | null;
  error: string;
  draft: ArticleDraft;
  saving: boolean;
  imageFile: File | null;
  imagePreview: string;
  onClose: () => void;
  onSubmit: FormEventHandler<HTMLFormElement>;
  onDraftChange: (field: keyof ArticleDraft, value: string) => void;
  onImageFileChange: (file: File | null) => void;
}

export function ArticleEditor({
  open,
  editing,
  error,
  draft,
  saving,
  imageFile,
  imagePreview,
  onClose,
  onSubmit,
  onDraftChange,
  onImageFileChange,
}: ArticleEditorProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  useDialogAccessibility(open, onClose, dialogRef);
  if (!open) return null;

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-end justify-center bg-admin-backdrop p-0 backdrop-blur-sm motion-safe:animate-fade-in sm:items-center sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      tabIndex={-1}
    >
      <form
        onSubmit={onSubmit}
        className="max-h-[94svh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl motion-safe:animate-enter-up sm:rounded-2xl sm:p-7"
      >
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <p className="type-eyebrow text-primary-text">
              {editing ? 'Edit article' : 'New draft'}
            </p>
            <h2 id={titleId} className="mt-1 font-display text-2xl font-semibold">
              {editing ? 'Update your article' : 'Create a blog article'}
            </h2>
          </div>
          <Button
            unstyled
            type="button"
            onClick={onClose}
            className="grid h-10 w-10 place-items-center rounded-lg border border-border hover:bg-surface"
            aria-label="Close editor"
          >
            <X size={20} />
          </Button>
        </div>
        {error && (
          <p role="alert" className="mb-4 rounded-lg bg-danger-bg p-3 text-sm text-danger">
            {error}
          </p>
        )}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium sm:col-span-2">
            Article title
            <Input
              unstyled
              className={inputClass}
              value={draft.title}
              onChange={(event) => onDraftChange('title', event.target.value)}
              required
              maxLength={180}
            />
          </label>
          <label className="text-sm font-medium">
            URL slug
            <Input
              unstyled
              className={inputClass}
              value={draft.slug}
              onChange={(event) => onDraftChange('slug', event.target.value)}
              placeholder={slugify(draft.title) || 'article-url-slug'}
            />
          </label>
          <label className="text-sm font-medium">
            Category
            <Input
              unstyled
              className={inputClass}
              value={draft.category}
              onChange={(event) => onDraftChange('category', event.target.value)}
              required
              maxLength={80}
            />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Short excerpt
            <Textarea
              unstyled
              className={`${textareaClass} min-h-20`}
              value={draft.excerpt}
              onChange={(event) => onDraftChange('excerpt', event.target.value)}
              required
              maxLength={500}
            />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Article body{' '}
            <span className="font-normal text-muted">(separate paragraphs with a blank line)</span>
            <Textarea
              unstyled
              className={`${textareaClass} min-h-48`}
              value={draft.body}
              onChange={(event) => onDraftChange('body', event.target.value)}
              required
            />
          </label>
          <div className="space-y-3 sm:col-span-2">
            <label className="block text-sm font-medium">
              Upload cover image
              <Input
                unstyled
                className={`${inputClass} h-auto py-2`}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif"
                onChange={(event) => onImageFileChange(event.target.files?.[0] ?? null)}
              />
            </label>
            <p className="text-xs text-muted">
              JPG, PNG, WebP, or AVIF · up to 8 MB · uploads to the private-write, public-read
              article-covers bucket.
            </p>
            <label className="block text-sm font-medium">
              Or use an existing cover image URL
              <Input
                unstyled
                className={inputClass}
                type="url"
                value={draft.image}
                onChange={(event) => onDraftChange('image', event.target.value)}
                required={!imageFile}
                placeholder="https://…"
              />
            </label>
            {(imagePreview || draft.image) && (
              <img
                src={imagePreview || draft.image}
                alt=""
                className="mt-2 aspect-[16/7] max-h-56 w-full rounded-lg bg-surface object-cover"
              />
            )}
          </div>
          <label className="text-sm font-medium sm:col-span-2">
            Image description for accessibility
            <Input
              unstyled
              className={inputClass}
              value={draft.image_alt}
              onChange={(event) => onDraftChange('image_alt', event.target.value)}
              required
            />
          </label>
          <label className="text-sm font-medium">
            Author name
            <Input
              unstyled
              className={inputClass}
              value={draft.author_name}
              onChange={(event) => onDraftChange('author_name', event.target.value)}
              required
            />
          </label>
          <label className="text-sm font-medium">
            Author role
            <Input
              unstyled
              className={inputClass}
              value={draft.author_role}
              onChange={(event) => onDraftChange('author_role', event.target.value)}
              required
            />
          </label>
          <label className="text-sm font-medium sm:col-span-2">
            Reading time
            <Input
              unstyled
              className={inputClass}
              value={draft.read_time}
              onChange={(event) => onDraftChange('read_time', event.target.value)}
              required
            />
          </label>
        </div>
        <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-border pt-5 sm:flex-row">
          <Button
            unstyled
            type="button"
            onClick={onClose}
            className="h-11 rounded-lg border border-border px-5 text-sm font-semibold hover:bg-surface"
          >
            Cancel
          </Button>
          <Button
            unstyled
            type="submit"
            disabled={saving}
            className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-secondary px-5 text-sm font-semibold text-white hover:bg-primary disabled:opacity-50"
          >
            <FilePlus size={18} /> {saving ? 'Saving…' : editing ? 'Save changes' : 'Save as draft'}
          </Button>
        </div>
      </form>
    </div>
  );
}
