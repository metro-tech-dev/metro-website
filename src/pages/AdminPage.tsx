/**
 * File: src/pages/AdminPage.tsx
 * Purpose: Administrator workspace for managing blog articles and viewing/updating contact form enquiries.
 * Used by: src/App.tsx on /admin (protected by AdminGuard).
 * Notes: Uses src/lib/auth.ts for sign-out and src/data/adminPortal.ts for all CRUD operations.
 */

import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Archive,
  Article,
  ArrowRight,
  ArrowSquareOut,
  CalendarBlank,
  CheckCircle,
  Clock,
  DownloadSimple,
  EnvelopeSimple,
  FilePlus,
  LayoutDashboard,
  LogOut,
  MagnifyingGlass,
  Menu,
  Pencil,
  Trash2,
  X,
  type LucideIcon,
} from '@/components/ui/icons';
import { Link, useNavigate } from 'react-router-dom';
import { isSupabaseConfigured, signOutAdmin } from '@/lib/auth';
import { formatDate, getErrorMessage, slugify } from '@/lib/format';
import { Button, Dropdown, Input, Textarea } from '@/components/ui';
import { CONTACT_SERVICES } from '@/data/contactServices';
import {
  getArticleCoverPath,
  listAdminArticles,
  listContactSubmissions,
  removeArticle,
  removeArticleCover,
  saveArticle as persistArticle,
  setArticleStatus as persistArticleStatus,
  updateContactSubmissionStatus,
  uploadArticleCover,
} from '@/data/adminPortal';
import type {
  AdminArticle,
  ArticleInput,
  ArticleStatus,
  ContactSubmission,
  SubmissionStatus,
} from '@/types/admin';

type AdminTab = 'overview' | 'articles' | 'inbox';
type ArticleRecord = AdminArticle;
type SubmissionRecord = ContactSubmission;

interface ArticleDraft {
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

const emptyDraft: ArticleDraft = {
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

const inputClass =
  'mt-2 h-11 w-full rounded-lg border border-border bg-white px-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';
const textareaClass =
  'mt-2 min-h-28 w-full rounded-lg border border-border bg-white px-3 py-3 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15';

function csvEscape(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

function downloadSubmissions(rows: SubmissionRecord[]) {
  const headers = [
    'Received',
    'Name',
    'Role',
    'Company',
    'Location',
    'Email',
    'Phone',
    'Service',
    'Message',
    'Status',
  ];
  const csvRows = rows.map((row) =>
    [
      row.created_at,
      row.full_name,
      row.role,
      row.company,
      row.location,
      row.email,
      row.phone,
      row.service,
      row.message,
      row.status,
    ]
      .map(csvEscape)
      .join(',')
  );
  const blob = new Blob([[headers.map(csvEscape).join(','), ...csvRows].join('\r\n')], {
    type: 'text/csv;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `metro-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function AdminPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [articleFilter, setArticleFilter] = useState<'all' | ArticleStatus>('all');
  const [submissionFilter, setSubmissionFilter] = useState<'all' | SubmissionStatus>('all');
  const [serviceFilter, setServiceFilter] = useState('all');
  const [editorOpen, setEditorOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<ArticleRecord | null>(null);
  const [draft, setDraft] = useState<ArticleDraft>(emptyDraft);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [selectedSubmission, setSelectedSubmission] = useState<SubmissionRecord | null>(null);

  useEffect(() => {
    if (!imageFile) {
      setImagePreview('');
      return;
    }

    const previewUrl = URL.createObjectURL(imageFile);
    setImagePreview(previewUrl);
    return () => URL.revokeObjectURL(previewUrl);
  }, [imageFile]);

  const loadWorkspace = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [nextArticles, nextSubmissions] = await Promise.all([
        listAdminArticles(),
        listContactSubmissions(),
      ]);
      setArticles(nextArticles);
      setSubmissions(nextSubmissions);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to load admin data.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (isSupabaseConfigured) void loadWorkspace();
    else {
      setLoading(false);
      setError('Configure Supabase environment variables to use the admin workspace.');
    }
  }, [loadWorkspace]);

  const newSubmissionCount = useMemo(
    () => submissions.filter((submission) => submission.status === 'new').length,
    [submissions]
  );
  const publishedCount = useMemo(
    () => articles.filter((article) => article.status === 'published').length,
    [articles]
  );
  const filteredArticles = useMemo(
    () =>
      articles.filter((article) => {
        const matchesStatus = articleFilter === 'all' || article.status === articleFilter;
        const query = search.trim().toLowerCase();
        const matchesSearch =
          !query ||
          [article.title, article.category, article.author_name].some((value) =>
            value.toLowerCase().includes(query)
          );
        return matchesStatus && matchesSearch;
      }),
    [articleFilter, articles, search]
  );
  const filteredSubmissions = useMemo(
    () =>
      submissions.filter((submission) => {
        const matchesStatus = submissionFilter === 'all' || submission.status === submissionFilter;
        const matchesService = serviceFilter === 'all' || submission.service === serviceFilter;
        const query = search.trim().toLowerCase();
        const matchesSearch =
          !query ||
          [
            submission.full_name,
            submission.role,
            submission.company,
            submission.location,
            submission.email,
            submission.phone,
            submission.service,
            submission.message,
          ].some((value) => value.toLowerCase().includes(query));
        return matchesStatus && matchesService && matchesSearch;
      }),
    [search, serviceFilter, submissionFilter, submissions]
  );
  const visibleSelectedSubmission =
    filteredSubmissions.find((submission) => submission.id === selectedSubmission?.id) ?? null;

  const startNewArticle = () => {
    setEditing(null);
    setDraft(emptyDraft);
    setImageFile(null);
    setEditorOpen(true);
    setError('');
  };

  const startEditArticle = (article: ArticleRecord) => {
    setEditing(article);
    setImageFile(null);
    setDraft({
      title: article.title,
      slug: article.slug,
      category: article.category,
      excerpt: article.excerpt,
      body: article.body.join('\n\n'),
      image: article.image,
      image_alt: article.image_alt,
      author_name: article.author_name,
      author_role: article.author_role,
      read_time: article.read_time,
    });
    setEditorOpen(true);
    setError('');
  };

  const saveArticle = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setNotice('');
    let uploadedCoverPath: string | null = null;
    let articlePersisted = false;

    try {
      const body = draft.body
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);
      if (body.length === 0) throw new Error('Add at least one article paragraph.');

      const currentStatus = editing?.status ?? 'draft';
      const baseData: ArticleInput = {
        slug: slugify(draft.slug || draft.title),
        title: draft.title.trim(),
        category: draft.category.trim(),
        excerpt: draft.excerpt.trim(),
        body,
        image: draft.image.trim(),
        image_alt: draft.image_alt.trim(),
        author_name: draft.author_name.trim(),
        author_role: draft.author_role.trim(),
        read_time: draft.read_time.trim(),
        status: currentStatus,
        published_at:
          currentStatus === 'published'
            ? (editing?.published_at ?? new Date().toISOString())
            : null,
      };
      if (!baseData.slug) throw new Error('Enter a title or a valid URL slug.');
      if (!baseData.title || !baseData.category || !baseData.excerpt) {
        throw new Error('Add a title, category, and short excerpt.');
      }

      const cover = imageFile ? await uploadArticleCover(imageFile, baseData.slug) : null;
      uploadedCoverPath = cover?.path ?? null;
      const articleData: ArticleInput = {
        ...baseData,
        image: cover?.publicUrl ?? baseData.image,
      };
      if (!articleData.image) throw new Error('Add a cover image URL or choose an image file.');
      await persistArticle(articleData, editing?.id);
      articlePersisted = true;

      setEditorOpen(false);
      setImageFile(null);
      setNotice(editing ? 'Article changes saved.' : 'Draft article created.');
      const oldCoverPath = editing ? getArticleCoverPath(editing.image) : null;
      if (oldCoverPath && oldCoverPath !== cover?.path && articleData.image !== editing?.image) {
        try {
          await removeArticleCover(oldCoverPath);
        } catch (caught) {
          setError(
            `The article was saved, but its previous cover could not be removed. ${
              caught instanceof Error ? caught.message : 'Please clean it up from Supabase Storage.'
            }`
          );
        }
      }
      await loadWorkspace();
    } catch (caught) {
      let message = caught instanceof Error ? caught.message : 'Unable to save article.';
      if (uploadedCoverPath && !articlePersisted) {
        try {
          await removeArticleCover(uploadedCoverPath);
        } catch (cleanupError) {
          const cleanupMessage =
            cleanupError instanceof Error
              ? cleanupError.message
              : 'Could not clean up the uploaded file.';
          message = `${message} ${cleanupMessage}`;
        }
      }
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const changeArticleStatus = async (article: ArticleRecord) => {
    setError('');
    setNotice('');
    const status: ArticleStatus = article.status === 'published' ? 'draft' : 'published';
    try {
      await persistArticleStatus(article, status);
      setNotice(status === 'published' ? 'Article published.' : 'Article moved to drafts.');
      await loadWorkspace();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to update article status.');
    }
  };

  const deleteArticle = async (article: ArticleRecord) => {
    if (!window.confirm(`Delete “${article.title}”? This cannot be undone.`)) return;
    setError('');
    try {
      await removeArticle(article.id);
      setArticles((current) => current.filter((item) => item.id !== article.id));
      setNotice('Article deleted.');
      const coverPath = getArticleCoverPath(article.image);
      if (coverPath) {
        try {
          await removeArticleCover(coverPath);
        } catch (caught) {
          setError(
            `Article deleted, but its cover could not be removed from Storage. ${
              caught instanceof Error ? caught.message : ''
            }`
          );
        }
      }
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to delete article.');
    }
  };

  const updateSubmissionStatus = async (submission: SubmissionRecord, status: SubmissionStatus) => {
    setError('');
    try {
      await updateContactSubmissionStatus(submission.id, status);
      const updatedSubmission = { ...submission, status };
      setSelectedSubmission(updatedSubmission);
      setSubmissions((current) =>
        current.map((item) => (item.id === submission.id ? updatedSubmission : item))
      );
      setNotice(`Contact request marked ${status}.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to update contact request.');
    }
  };

  const signOut = async () => {
    try {
      await signOutAdmin();
      navigate('/admin/login', { replace: true });
    } catch (caught) {
      setError(`Unable to sign out: ${getErrorMessage(caught, 'Unknown error.')}`);
    }
  };

  const updateDraft = <K extends keyof ArticleDraft>(field: K, value: ArticleDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const tabButton = (tab: AdminTab, label: string, Icon: LucideIcon, count?: number) => (
    <Button
      unstyled
      key={tab}
      type="button"
      onClick={() => {
        setActiveTab(tab);
        setSearch('');
        setSelectedSubmission(null);
        setSidebarOpen(false);
      }}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
        activeTab === tab
          ? 'bg-primary/10 font-semibold text-primary'
          : 'text-white/65 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon size={19} strokeWidth={activeTab === tab ? 2.2 : 1.8} />
      {label}
      {count !== undefined && count > 0 && (
        <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs text-white">
          {count}
        </span>
      )}
    </Button>
  );

  return (
    <div className="min-h-screen bg-admin-canvas text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-admin-sidebar px-5 py-6 lg:flex">
        <Link to="/" className="mb-10 inline-flex w-fit" aria-label="Metro Finance home">
          <img src="/images/logo.svg" alt="Metro Finance" width={132} height={40} />
        </Link>
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
          Workspace
        </p>
        <nav className="space-y-1">
          {tabButton('overview', 'Overview', LayoutDashboard)}
          {tabButton('articles', 'Blog management', Article)}
          {tabButton('inbox', 'Form responses', EnvelopeSimple, newSubmissionCount)}
        </nav>
        <div className="mt-auto space-y-3">
          <a
            href="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
          >
            <ArrowSquareOut size={19} /> View website
          </a>
          <Button
            unstyled
            type="button"
            onClick={() => void signOut()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
          >
            <LogOut size={19} /> Sign out
          </Button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-border bg-white/95 px-5 py-4 backdrop-blur sm:px-8">
          <div className="mx-auto flex max-w-[1440px] items-center gap-4">
            <Button
              unstyled
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-border text-secondaryText hover:bg-surface lg:hidden"
              aria-label="Open admin navigation"
              aria-expanded={sidebarOpen}
            >
              <Menu size={21} />
            </Button>
            <div>
              <p className="text-xs font-medium text-muted">Metro Finance / Admin</p>
              <h1 className="mt-1 font-display text-xl font-semibold sm:text-2xl">
                {activeTab === 'overview'
                  ? 'Overview'
                  : activeTab === 'articles'
                    ? 'Blog management'
                    : 'Form responses'}
              </h1>
            </div>
            <div className="ml-auto hidden items-center gap-3 lg:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary-text">
                M
              </span>
              <span className="text-sm font-medium">Metro Admin</span>
            </div>
          </div>
        </header>

        {sidebarOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <Button
              unstyled
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="absolute inset-0 bg-black/35"
              aria-label="Close admin navigation"
            />
            <aside
              role="dialog"
              aria-modal="true"
              aria-label="Admin navigation"
              className="absolute inset-y-0 left-0 flex w-[min(84vw,340px)] flex-col bg-admin-sidebar px-5 py-6 shadow-2xl motion-safe:animate-enter-up"
            >
              <div className="mb-10 flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() => setSidebarOpen(false)}
                  className="inline-flex w-fit"
                  aria-label="Metro Finance home"
                >
                  <img src="/images/logo.svg" alt="" width={132} height={40} />
                </Link>
                <Button
                  unstyled
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  aria-label="Close admin navigation"
                  className="grid h-10 w-10 place-items-center rounded-lg text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <X size={21} />
                </Button>
              </div>
              <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
                Workspace
              </p>
              <nav className="space-y-1">
                {tabButton('overview', 'Overview', LayoutDashboard)}
                {tabButton('articles', 'Blog management', Article)}
                {tabButton('inbox', 'Form responses', EnvelopeSimple, newSubmissionCount)}
              </nav>
              <div className="mt-auto space-y-3">
                <a
                  href="/"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
                >
                  <ArrowSquareOut size={19} /> View website
                </a>
                <Button
                  unstyled
                  type="button"
                  onClick={() => void signOut()}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
                >
                  <LogOut size={19} /> Sign out
                </Button>
              </div>
            </aside>
          </div>
        )}

        <main className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-9">
          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-3 rounded-xl border border-danger/20 bg-danger-bg p-4 text-sm text-danger"
            >
              <span className="font-semibold">Something went wrong:</span> {error}
            </div>
          )}
          {notice && (
            <div
              role="status"
              className="mb-5 flex items-center gap-2 rounded-xl border border-success/20 bg-success-bg p-4 text-sm text-success-text"
            >
              <CheckCircle size={19} /> {notice}
            </div>
          )}
          {loading ? (
            <div className="rounded-2xl border border-border bg-white p-8 text-sm text-secondaryText">
              Loading workspace data…
            </div>
          ) : activeTab === 'overview' ? (
            <Overview
              articles={articles}
              submissions={submissions}
              publishedCount={publishedCount}
              newSubmissionCount={newSubmissionCount}
              onTabChange={setActiveTab}
            />
          ) : activeTab === 'articles' ? (
            <section className="motion-safe:animate-enter-up">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm text-secondaryText">
                    Create, edit, and publish website insights.
                  </p>
                  <div className="mt-4 flex gap-2">
                    {(['all', 'published', 'draft'] as const).map((filter) => (
                      <Button
                        unstyled
                        key={filter}
                        type="button"
                        onClick={() => setArticleFilter(filter)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          articleFilter === filter
                            ? 'bg-secondary text-white'
                            : 'bg-white text-secondaryText ring-1 ring-border hover:bg-surface'
                        }`}
                      >
                        {filter}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button
                  unstyled
                  type="button"
                  onClick={startNewArticle}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary-dark"
                >
                  <FilePlus size={19} /> New article
                </Button>
              </div>
              <SearchField
                value={search}
                onChange={setSearch}
                placeholder="Search title, category, author…"
              />
              <div className="mt-4 overflow-hidden rounded-xl border border-border bg-white">
                {filteredArticles.length === 0 ? (
                  <EmptyState
                    icon={<Article size={26} />}
                    title="No articles found"
                    description="Create a new draft or change your search."
                  />
                ) : (
                  <div className="divide-y divide-border">
                    {filteredArticles.map((article) => (
                      <div
                        key={article.id}
                        className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:px-5"
                      >
                        <img
                          src={article.image}
                          alt=""
                          className="h-20 w-28 shrink-0 rounded-lg bg-surface object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                article.status === 'published'
                                  ? 'bg-success-bg text-success-text'
                                  : 'bg-surface text-secondaryText'
                              }`}
                            >
                              {article.status}
                            </span>
                            <span className="text-xs text-muted">{article.category}</span>
                          </div>
                          <h2 className="mt-2 truncate font-semibold">{article.title}</h2>
                          <p className="mt-1 text-xs text-muted">
                            Updated {formatDate(article.updated_at)} · {article.author_name}
                          </p>
                        </div>
                        <div className="flex shrink-0 gap-2">
                          <Button
                            unstyled
                            type="button"
                            onClick={() => startEditArticle(article)}
                            className="grid h-10 w-10 place-items-center rounded-lg border border-border text-secondaryText hover:bg-surface"
                            aria-label={`Edit ${article.title}`}
                          >
                            <Pencil size={18} />
                          </Button>
                          <Button
                            unstyled
                            type="button"
                            onClick={() => void changeArticleStatus(article)}
                            className="rounded-lg border border-border px-3 text-xs font-semibold text-secondaryText hover:bg-surface"
                          >
                            {article.status === 'published' ? 'Unpublish' : 'Publish'}
                          </Button>
                          <Button
                            unstyled
                            type="button"
                            onClick={() => void deleteArticle(article)}
                            className="grid h-10 w-10 place-items-center rounded-lg border border-border text-danger hover:bg-danger-bg"
                            aria-label={`Delete ${article.title}`}
                          >
                            <Trash2 size={18} />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ) : (
            <section className="motion-safe:animate-enter-up">
              <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-secondaryText">
                    Review complete requests submitted through the website contact form.
                  </p>
                  <div className="mt-4 flex gap-2">
                    {(['all', 'new', 'read', 'replied', 'archived'] as const).map((filter) => (
                      <Button
                        unstyled
                        key={filter}
                        type="button"
                        onClick={() => {
                          setSubmissionFilter(filter);
                          setSelectedSubmission(null);
                        }}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          submissionFilter === filter
                            ? 'bg-secondary text-white'
                            : 'bg-white text-secondaryText ring-1 ring-border hover:bg-surface'
                        }`}
                      >
                        {filter}
                      </Button>
                    ))}
                  </div>
                </div>
                <Button
                  unstyled
                  type="button"
                  onClick={() => downloadSubmissions(filteredSubmissions)}
                  disabled={filteredSubmissions.length === 0}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-white px-3 text-sm font-medium hover:bg-surface disabled:opacity-50"
                >
                  <DownloadSimple size={18} /> Export CSV
                </Button>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <SearchField
                  value={search}
                  onChange={(value) => {
                    setSearch(value);
                    setSelectedSubmission(null);
                  }}
                  placeholder="Search name, role, company, location, email, phone, service, or message…"
                />
                <div className="w-full sm:min-w-56 sm:max-w-72">
                  <Dropdown
                    name="service-filter"
                    aria-label="Filter by requested service"
                    value={serviceFilter}
                    onChange={(service) => {
                      setServiceFilter(service);
                      setSelectedSubmission(null);
                    }}
                    placeholder="All requested services"
                    options={[
                      { value: 'all', label: 'All requested services' },
                      ...CONTACT_SERVICES,
                    ]}
                  />
                </div>
              </div>
              <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
                <div className="overflow-hidden rounded-xl border border-border bg-white">
                  {filteredSubmissions.length === 0 ? (
                    <EmptyState
                      icon={<EnvelopeSimple size={26} />}
                      title="No enquiries found"
                      description={
                        submissionFilter === 'all' && serviceFilter === 'all' && !search.trim()
                          ? 'New contact form submissions will appear here.'
                          : 'There are no requests matching the filters you selected.'
                      }
                    />
                  ) : (
                    <div className="divide-y divide-border">
                      {filteredSubmissions.map((submission) => (
                        <Button
                          unstyled
                          key={submission.id}
                          type="button"
                          onClick={() => {
                            setSelectedSubmission(submission);
                            if (submission.status === 'new') {
                              void updateSubmissionStatus(submission, 'read');
                            }
                          }}
                          className={`block w-full px-4 py-4 text-left transition hover:bg-surface sm:px-5 ${
                            selectedSubmission?.id === submission.id ? 'bg-primary/[0.04]' : ''
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <p className="truncate font-semibold">{submission.full_name}</p>
                              <p className="mt-1 truncate text-sm text-secondaryText">
                                {submission.role ? `${submission.role} · ` : ''}
                                {submission.company} · {submission.location}
                              </p>
                            </div>
                            <span className="shrink-0 text-[11px] text-muted">
                              {formatDate(submission.created_at)}
                            </span>
                          </div>
                          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-secondaryText">
                            {submission.message}
                          </p>
                          <span className="mt-3 inline-flex rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-semibold text-primary-text">
                            {submission.service}
                          </span>
                          <span className="ml-2 inline-flex rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold capitalize text-secondaryText">
                            {submission.status}
                          </span>
                        </Button>
                      ))}
                    </div>
                  )}
                </div>
                {visibleSelectedSubmission ? (
                  <SubmissionDetails
                    submission={visibleSelectedSubmission}
                    onStatusChange={(status) =>
                      void updateSubmissionStatus(visibleSelectedSubmission, status)
                    }
                  />
                ) : (
                  <div className="hidden min-h-64 place-items-center rounded-xl border border-dashed border-border bg-white p-8 text-center text-sm text-muted xl:grid">
                    Select an enquiry to view its full details.
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>

      {editorOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-admin-backdrop p-0 backdrop-blur-sm motion-safe:animate-fade-in sm:items-center sm:p-5">
          <form
            onSubmit={saveArticle}
            className="max-h-[94svh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl motion-safe:animate-enter-up sm:rounded-2xl sm:p-7"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="type-eyebrow text-primary-text">
                  {editing ? 'Edit article' : 'New draft'}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold">
                  {editing ? 'Update your article' : 'Create a blog article'}
                </h2>
              </div>
              <Button
                unstyled
                type="button"
                onClick={() => setEditorOpen(false)}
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
                  onChange={(event) => updateDraft('title', event.target.value)}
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
                  onChange={(event) => updateDraft('slug', event.target.value)}
                  placeholder={slugify(draft.title) || 'article-url-slug'}
                />
              </label>
              <label className="text-sm font-medium">
                Category
                <Input
                  unstyled
                  className={inputClass}
                  value={draft.category}
                  onChange={(event) => updateDraft('category', event.target.value)}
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
                  onChange={(event) => updateDraft('excerpt', event.target.value)}
                  required
                  maxLength={500}
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Article body{' '}
                <span className="font-normal text-muted">
                  (separate paragraphs with a blank line)
                </span>
                <Textarea
                  unstyled
                  className={`${textareaClass} min-h-48`}
                  value={draft.body}
                  onChange={(event) => updateDraft('body', event.target.value)}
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
                    onChange={(event) => setImageFile(event.target.files?.[0] ?? null)}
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
                    onChange={(event) => updateDraft('image', event.target.value)}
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
                  onChange={(event) => updateDraft('image_alt', event.target.value)}
                  required
                />
              </label>
              <label className="text-sm font-medium">
                Author name
                <Input
                  unstyled
                  className={inputClass}
                  value={draft.author_name}
                  onChange={(event) => updateDraft('author_name', event.target.value)}
                  required
                />
              </label>
              <label className="text-sm font-medium">
                Author role
                <Input
                  unstyled
                  className={inputClass}
                  value={draft.author_role}
                  onChange={(event) => updateDraft('author_role', event.target.value)}
                  required
                />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Reading time
                <Input
                  unstyled
                  className={inputClass}
                  value={draft.read_time}
                  onChange={(event) => updateDraft('read_time', event.target.value)}
                  required
                />
              </label>
            </div>
            <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-border pt-5 sm:flex-row">
              <Button
                unstyled
                type="button"
                onClick={() => setEditorOpen(false)}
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
                <FilePlus size={18} />{' '}
                {saving ? 'Saving…' : editing ? 'Save changes' : 'Save as draft'}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

function Overview({
  articles,
  submissions,
  publishedCount,
  newSubmissionCount,
  onTabChange,
}: {
  articles: ArticleRecord[];
  submissions: SubmissionRecord[];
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

function SearchField({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
}) {
  return (
    <label className="flex h-11 max-w-lg items-center gap-2 rounded-lg border border-border bg-white px-3 text-muted focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/15">
      <MagnifyingGlass size={18} />
      <Input
        unstyled
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="h-full min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
      />
    </label>
  );
}

function EmptyState({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="grid min-h-64 place-items-center p-8 text-center">
      <div>
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-surface text-secondaryText">
          {icon}
        </span>
        <h2 className="mt-4 font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-secondaryText">{description}</p>
      </div>
    </div>
  );
}

function SubmissionDetails({
  submission,
  onStatusChange,
}: {
  submission: SubmissionRecord;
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
