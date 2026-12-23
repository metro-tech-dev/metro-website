/**
 * File: src/components/admin/AdminSubmissionDetails.tsx
 * Purpose: Renders details and actions for a selected contact request.
 * Used by: src/pages/AdminPage.tsx.
 * Notes: Status changes are delegated to the page through a callback.
 */
import { Archive, CalendarBlank, CheckCircle, Clock, EnvelopeSimple } from '@/components/ui/icons';
import { Button } from '@/components/ui';
import { formatDate } from '@/lib/format';
import type { ContactSubmission, SubmissionStatus } from '@/types/admin';

export function AdminSubmissionDetails({
  submission,
  onStatusChange,
}: {
  submission: ContactSubmission;
  onStatusChange: (status: SubmissionStatus) => void;
}) {
  return (
    <aside className="h-fit rounded-xl border border-border bg-white p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold capitalize text-secondaryText">
            {submission.status}
          </span>
          <h2 className="mt-3 font-display text-xl font-semibold">{submission.full_name}</h2>
          <p className="mt-1 text-sm text-secondaryText">
            {[submission.role, submission.company].filter(Boolean).join(' · ') || 'Contact request'}
          </p>
        </div>
        <time className="inline-flex shrink-0 items-center gap-1 text-xs text-muted">
          <CalendarBlank size={15} /> {formatDate(submission.created_at)}
        </time>
      </div>
      <div className="mt-5 space-y-2 border-y border-border py-4 text-sm">
        <p>
          <span className="text-muted">Email:</span>{' '}
          <a className="text-primary-text hover:underline" href={`mailto:${submission.email}`}>
            {submission.email}
          </a>
        </p>
        {submission.phone && (
          <p>
            <span className="text-muted">Phone:</span>{' '}
            <a className="hover:underline" href={`tel:${submission.phone}`}>
              {submission.phone}
            </a>
          </p>
        )}
        <p>
          <span className="text-muted">Location:</span> {submission.location}
        </p>
        <p>
          <span className="text-muted">Interested in:</span> {submission.service}
        </p>
      </div>
      <p className="whitespace-pre-wrap py-5 text-sm leading-relaxed text-secondaryText">
        {submission.message}
      </p>
      <div className="flex flex-wrap gap-2 border-t border-border pt-4">
        <a
          href={`mailto:${submission.email}?subject=${encodeURIComponent('Re: Metro Finance enquiry')}`}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-secondary px-3 text-sm font-semibold text-white hover:bg-primary"
        >
          <EnvelopeSimple size={17} /> Reply
        </a>
        {submission.status !== 'replied' && (
          <Button
            unstyled
            type="button"
            onClick={() => onStatusChange('replied')}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface"
          >
            <CheckCircle size={17} /> Mark replied
          </Button>
        )}
        {submission.status !== 'archived' ? (
          <Button
            unstyled
            type="button"
            onClick={() => onStatusChange('archived')}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface"
          >
            <Archive size={17} /> Archive
          </Button>
        ) : (
          <Button
            unstyled
            type="button"
            onClick={() => onStatusChange('read')}
            className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface"
          >
            <Clock size={17} /> Restore
          </Button>
        )}
      </div>
    </aside>
  );
}
