/**
 * File: src/components/admin/AdminOverview.tsx
 * Purpose: Renders admin workspace summary statistics and recent activity.
 * Used by: src/pages/AdminPage.tsx.
 * Notes: Receives loaded records and tab navigation through props.
 */
import { ArrowRight, Article, EnvelopeSimple } from '@/components/ui/icons';
import { Button } from '@/components/ui';
import { formatDate } from '@/lib/format';
import type { AdminArticle, AdminTab, ContactSubmission } from '@/types/admin';

export function AdminOverview({
  articles,
  submissions,
  publishedCount,
  newSubmissionCount,
  onTabChange,
}: {
  articles: AdminArticle[];
  submissions: ContactSubmission[];
  publishedCount: number;
  newSubmissionCount: number;
  onTabChange: (tab: AdminTab) => void;
}) {
  const recentSubmissions = submissions.slice(0, 5);
  const recentArticles = articles.slice(0, 4);
  const stats = [
    {
      label: 'Published articles',
      value: publishedCount,
      icon: Article,
      tone: 'bg-primary/10 text-primary-text',
    },
    {
      label: 'Drafts in progress',
      value: articles.length - publishedCount,
      icon: Article,
      tone: 'bg-warning-bg text-warning',
    },
    {
      label: 'New enquiries',
      value: newSubmissionCount,
      icon: EnvelopeSimple,
      tone: 'bg-secondary/10 text-secondary',
    },
  ];

  return (
    <div className="motion-safe:animate-enter-up">
      <div className="mb-7">
        <p className="text-sm text-secondaryText">
          A quick view of your publishing and enquiry activity.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(({ label, value, icon: Icon, tone }) => (
          <article key={label} className="rounded-xl border border-border bg-white p-5">
            <span className={`grid h-11 w-11 place-items-center rounded-xl ${tone}`}>
              <Icon size={22} />
            </span>
            <p className="mt-5 text-sm text-secondaryText">{label}</p>
            <p className="mt-1 font-display text-3xl font-semibold">{value}</p>
          </article>
        ))}
      </div>
      <div className="mt-7 grid gap-5 xl:grid-cols-2">
        <section className="rounded-xl border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border p-5">
            <div>
              <h2 className="font-semibold">Recent enquiries</h2>
              <p className="mt-1 text-xs text-muted">Latest contact form submissions</p>
            </div>
            <Button
              unstyled
              type="button"
              onClick={() => onTabChange('inbox')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary-text"
            >
              Open inbox <ArrowRight size={15} />
            </Button>
          </div>
          {recentSubmissions.length ? (
            <div className="divide-y divide-border">
              {recentSubmissions.map((submission) => (
                <div
                  key={submission.id}
                  className="flex items-center justify-between gap-3 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{submission.full_name}</p>
                    <p className="mt-1 truncate text-xs text-muted">
                      {submission.company} · {submission.service}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs text-muted">
                    {formatDate(submission.created_at)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="p-5 text-sm text-muted">No enquiries received yet.</p>
          )}
        </section>
        <section className="rounded-xl border border-border bg-white">
          <div className="flex items-center justify-between border-b border-border p-5">
            <div>
              <h2 className="font-semibold">Recently updated articles</h2>
              <p className="mt-1 text-xs text-muted">Drafts and published insights</p>
            </div>
            <Button
              unstyled
              type="button"
              onClick={() => onTabChange('articles')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary-text"
            >
              Manage blog <ArrowRight size={15} />
            </Button>
          </div>
          {recentArticles.length ? (
            <div className="divide-y divide-border">
              {recentArticles.map((article) => (
                <div key={article.id} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{article.title}</p>
                    <p className="mt-1 text-xs text-muted">{formatDate(article.updated_at)}</p>
                  </div>
                  <span className="rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold capitalize text-secondaryText">
                    {article.status}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="p-5 text-sm text-muted">No articles created yet.</p>
          )}
        </section>
      </div>
    </div>
  );
}
