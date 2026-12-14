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
  MagnifyingGlass,
  DoorOpen,
  Eraser,
  Cross,
} from '@/components/ui/icons';
import { Link, useNavigate } from 'react-router-dom';
import { isSupabaseConfigured, requireSupabase } from '@/lib/supabase';
import { endAdminDemoSession, isAdminDemoSession } from '@/lib/adminDemo';

type AdminTab = 'overview' | 'articles' | 'inbox';
type ArticleStatus = 'draft' | 'published';
type SubmissionStatus = 'new' | 'read' | 'archived';

interface ArticleRecord {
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

interface SubmissionRecord {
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

const DEMO_ARTICLES: ArticleRecord[] = [
  {
    id: 'demo-article-1',
    slug: 'building-a-bankable-growth-plan',
    title: 'Building a bankable growth plan',
    category: 'Growth Strategy',
    excerpt: 'A practical framework for connecting ambitious expansion plans with the capital and operational readiness to deliver them.',
    body: ['Start with a clear, measurable growth plan.'],
    image: '/images/insights-1.png',
    image_alt: 'Business leaders reviewing a growth plan',
    author_name: 'Amaka Okafor',
    author_role: 'Director, Capital Advisory',
    read_time: '5 min read',
    status: 'published',
    published_at: '2026-12-10T09:00:00.000Z',
    created_at: '2026-12-08T09:00:00.000Z',
    updated_at: '2026-12-10T09:00:00.000Z',
  },
  {
    id: 'demo-article-2',
    slug: 'financing-fleet-expansion',
    title: 'Financing fleet expansion without straining working capital',
    category: 'Capital Advisory',
    excerpt: 'How logistics operators can match asset financing to real-world cash flow and fleet utilization.',
    body: ['Match the facility tenor to the asset’s productive life.'],
    image: '/images/insights-2.png',
    image_alt: 'Commercial transport fleet',
    author_name: 'Alex Johnson',
    author_role: 'Managing Partner',
    read_time: '4 min read',
    status: 'published',
    published_at: '2026-12-04T09:00:00.000Z',
    created_at: '2026-12-02T09:00:00.000Z',
    updated_at: '2026-12-04T09:00:00.000Z',
  },
  {
    id: 'demo-article-3',
    slug: 'getting-ready-for-investment',
    title: 'Getting your business ready for investment',
    category: 'Financial Readiness',
    excerpt: 'The financial reporting and governance essentials that help investors move with confidence.',
    body: ['Build disciplined reporting before the fundraising process begins.'],
    image: '/images/insights-3.png',
    image_alt: 'Executives reviewing financial reports',
    author_name: 'Tunde Balogun',
    author_role: 'Principal, Growth Strategy',
    read_time: '6 min read',
    status: 'draft',
    published_at: null,
    created_at: '2026-12-12T09:00:00.000Z',
    updated_at: '2026-12-13T09:00:00.000Z',
  },
];

const DEMO_SUBMISSIONS: SubmissionRecord[] = [
  {
    id: 'demo-submission-1',
    full_name: 'Adaeze Okoro',
    role: 'Chief Financial Officer',
    company: 'Northstar Logistics',
    location: 'Lagos',
    email: 'adaeze@example.test',
    phone: '+234 800 000 0101',
    service: 'Capital and Funding solutions',
    message: 'We are exploring asset financing to expand our regional delivery fleet and would like to discuss a suitable structure.',
    status: 'new',
    created_at: '2026-12-14T08:30:00.000Z',
  },
  {
    id: 'demo-submission-2',
    full_name: 'Chidi Eze',
    role: 'Founder',
    company: 'Harvest Ridge Foods',
    location: 'Abuja',
    email: 'chidi@example.test',
    phone: '+234 800 000 0102',
    service: 'Growth advisory',
    message: 'We are preparing to scale our processing capacity and want to strengthen our growth plan before speaking with investors.',
    status: 'read',
    created_at: '2026-12-13T11:15:00.000Z',
  },
  {
    id: 'demo-submission-3',
    full_name: 'Ngozi Bello',
    role: 'Managing Director',
    company: 'Lumen Energy Services',
    location: 'Lagos',
    email: 'ngozi@example.test',
    phone: '+234 800 000 0103',
    service: 'Digital advisory',
    message: 'We would like to explore operational systems that can improve reporting across our growing locations.',
    status: 'archived',
    created_at: '2026-12-11T14:45:00.000Z',
  },
];

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(value));
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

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
      .join(','),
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
  const demoMode = isAdminDemoSession();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [articles, setArticles] = useState<ArticleRecord[]>([]);
  const [submissions, setSubmissions] = useState<SubmissionRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [search, setSearch] = useState('');
  const [articleFilter, setArticleFilter] = useState<'all' | ArticleStatus>('all');
  const [submissionFilter, setSubmissionFilter] = useState<'all' | SubmissionStatus>('all');
  const [editorOpen, setEditorOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState<ArticleRecord | null>(null);
  const [draft, setDraft] = useState<ArticleDraft>(emptyDraft);
  const [selectedSubmission, setSelectedSubmission] = useState<SubmissionRecord | null>(null);

  const loadWorkspace = useCallback(async () => {
    if (demoMode) return;
    setLoading(true);
    setError('');
    try {
      const client = requireSupabase();
      const [articleResult, submissionResult] = await Promise.all([
        client.from('articles').select('*').order('updated_at', { ascending: false }),
        client.from('contact_submissions').select('*').order('created_at', { ascending: false }),
      ]);
      if (articleResult.error) throw articleResult.error;
      if (submissionResult.error) throw submissionResult.error;
      setArticles((articleResult.data ?? []) as ArticleRecord[]);
      setSubmissions((submissionResult.data ?? []) as SubmissionRecord[]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to load admin data.');
    } finally {
      setLoading(false);
    }
  }, [demoMode]);

  useEffect(() => {
    if (demoMode) {
      setArticles(DEMO_ARTICLES);
      setSubmissions(DEMO_SUBMISSIONS);
      setLoading(false);
    } else if (isSupabaseConfigured) void loadWorkspace();
    else {
      setLoading(false);
      setError('Configure Supabase environment variables to use the admin workspace.');
    }
  }, [demoMode, loadWorkspace]);

  const newSubmissionCount = useMemo(
    () => submissions.filter((submission) => submission.status === 'new').length,
    [submissions],
  );
  const publishedCount = useMemo(
    () => articles.filter((article) => article.status === 'published').length,
    [articles],
  );
  const filteredArticles = useMemo(
    () =>
      articles.filter((article) => {
        const matchesStatus = articleFilter === 'all' || article.status === articleFilter;
        const query = search.trim().toLowerCase();
        const matchesSearch =
          !query ||
          [article.title, article.category, article.author_name].some((value) =>
            value.toLowerCase().includes(query),
          );
        return matchesStatus && matchesSearch;
      }),
    [articleFilter, articles, search],
  );
  const filteredSubmissions = useMemo(
    () =>
      submissions.filter((submission) => {
        const matchesStatus = submissionFilter === 'all' || submission.status === submissionFilter;
        const query = search.trim().toLowerCase();
        const matchesSearch =
          !query ||
          [submission.full_name, submission.company, submission.email, submission.service].some(
            (value) => value.toLowerCase().includes(query),
          );
        return matchesStatus && matchesSearch;
      }),
    [search, submissionFilter, submissions],
  );

  const startNewArticle = () => {
    setEditing(null);
    setDraft(emptyDraft);
    setEditorOpen(true);
    setError('');
  };

  const startEditArticle = (article: ArticleRecord) => {
    setEditing(article);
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

    try {
      const client = requireSupabase();
      const body = draft.body
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);
      if (body.length === 0) throw new Error('Add at least one article paragraph.');

      const currentStatus = editing?.status ?? 'draft';
      const articleData = {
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
          currentStatus === 'published' ? editing?.published_at ?? new Date().toISOString() : null,
      };
      if (!articleData.slug) throw new Error('Enter a title or a valid URL slug.');

      if (demoMode) {
        const now = new Date().toISOString();
        const demoArticle: ArticleRecord = {
          ...articleData,
          id: editing?.id ?? `demo-${Date.now()}`,
          created_at: editing?.created_at ?? now,
          updated_at: now,
        };
        setArticles((current) =>
          editing
            ? current.map((article) => (article.id === editing.id ? demoArticle : article))
            : [demoArticle, ...current],
        );
        setEditorOpen(false);
        setNotice(editing ? 'Demo article changes saved for this session.' : 'Demo draft created for this session.');
        return;
      }

      const query = editing
        ? client.from('articles').update(articleData).eq('id', editing.id)
        : client.from('articles').insert(articleData);
      const { error: saveError } = await query;
      if (saveError) throw saveError;

      setEditorOpen(false);
      setNotice(editing ? 'Article changes saved.' : 'Draft article created.');
      await loadWorkspace();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'Unable to save article.');
    } finally {
      setSaving(false);
    }
  };

  const changeArticleStatus = async (article: ArticleRecord) => {
    setError('');
    setNotice('');
    const status: ArticleStatus = article.status === 'published' ? 'draft' : 'published';
    const publishedAt =
      status === 'published' ? article.published_at ?? new Date().toISOString() : null;
    if (demoMode) {
      setArticles((current) =>
        current.map((item) => (item.id === article.id ? { ...item, status, published_at: publishedAt } : item)),
      );
      setNotice(status === 'published' ? 'Demo article published for this session.' : 'Demo article moved to drafts.');
      return;
    }
    const { error: updateError } = await requireSupabase()
      .from('articles')
      .update({ status, published_at: publishedAt })
      .eq('id', article.id);
    if (updateError) {
      setError(`Could not update article status: ${updateError.message}`);
      return;
    }
    setNotice(status === 'published' ? 'Article published.' : 'Article moved to drafts.');
    await loadWorkspace();
  };

  const deleteArticle = async (article: ArticleRecord) => {
    if (!window.confirm(`Delete “${article.title}”? This cannot be undone.`)) return;
    setError('');
    if (demoMode) {
      setArticles((current) => current.filter((item) => item.id !== article.id));
      setNotice('Demo article removed for this session.');
      return;
    }
    const { error: deleteError } = await requireSupabase()
      .from('articles')
      .delete()
      .eq('id', article.id);
    if (deleteError) {
      setError(`Could not delete article: ${deleteError.message}`);
      return;
    }
    setNotice('Article deleted.');
    await loadWorkspace();
  };

  const updateSubmissionStatus = async (
    submission: SubmissionRecord,
    status: SubmissionStatus,
  ) => {
    setError('');
    if (demoMode) {
      const updatedSubmission = { ...submission, status };
      setSubmissions((current) =>
        current.map((item) => (item.id === submission.id ? updatedSubmission : item)),
      );
      setSelectedSubmission(updatedSubmission);
      setNotice(`Demo enquiry marked ${status} for this session.`);
      return;
    }
    const { error: updateError } = await requireSupabase()
      .from('contact_submissions')
      .update({ status })
      .eq('id', submission.id);
    if (updateError) {
      setError(`Could not update enquiry: ${updateError.message}`);
      return;
    }
    setSelectedSubmission({ ...submission, status });
    setNotice(`Enquiry marked ${status}.`);
    await loadWorkspace();
  };

  const signOut = async () => {
    if (demoMode) {
      endAdminDemoSession();
      navigate('/admin/login', { replace: true });
      return;
    }
    const { error: signOutError } = await requireSupabase().auth.signOut();
    if (signOutError) setError(`Unable to sign out: ${signOutError.message}`);
  };

  const updateDraft = <K extends keyof ArticleDraft>(field: K, value: ArticleDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
  };

  const tabButton = (tab: AdminTab, label: string, Icon: typeof Article, count?: number) => (
    <button
      key={tab}
      type="button"
      onClick={() => {
        setActiveTab(tab);
        setSearch('');
      }}
      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
        activeTab === tab
          ? 'bg-primary/10 font-semibold text-primary'
          : 'text-white/65 hover:bg-white/5 hover:text-white'
      }`}
    >
      <Icon size={19} weight={activeTab === tab ? 'fill' : 'regular'} />
      {label}
      {count !== undefined && count > 0 && (
        <span className="ml-auto rounded-full bg-primary px-2 py-0.5 text-xs text-white">{count}</span>
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-[#f7f8f7] text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col bg-[#101b17] px-5 py-6 lg:flex">
        <Link to="/" className="mb-10 inline-flex w-fit" aria-label="Metro Finance home">
          <img src="/images/logo.svg" alt="Metro Finance" width={132} height={40} />
        </Link>
        <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/35">
          Workspace
        </p>
        <nav className="space-y-1">
          {tabButton('overview', 'Overview', Article)}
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
          <button
            type="button"
            onClick={() => void signOut()}
            className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/65 transition hover:bg-white/5 hover:text-white"
          >
            <DoorOpen size={19} /> Sign out
          </button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 border-b border-border bg-white/95 px-5 py-4 backdrop-blur sm:px-8">
          <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4">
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
            <button
              type="button"
              onClick={() => void signOut()}
              className="grid h-10 w-10 place-items-center rounded-lg border border-border text-secondaryText hover:bg-surface lg:hidden"
              aria-label="Sign out"
            >
              <DoorOpen size={19} />
            </button>
            <div className="hidden items-center gap-3 lg:flex">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-sm font-bold text-primary-text">
                M
              </span>
              <span className="text-sm font-medium">Metro Admin</span>
            </div>
          </div>
          <nav className="mx-auto mt-4 flex max-w-[1440px] gap-2 overflow-x-auto lg:hidden">
            {tabButton('overview', 'Overview', Article)}
            {tabButton('articles', 'Blog', Article)}
            {tabButton('inbox', 'Responses', EnvelopeSimple, newSubmissionCount)}
          </nav>
        </header>

        <main className="mx-auto max-w-[1440px] px-5 py-7 sm:px-8 sm:py-9">
          {demoMode && (
            <div className="mb-5 rounded-xl border border-primary/20 bg-primary/5 px-4 py-3 text-sm text-primary-text">
              Demo preview · sample content only · changes last for this browser session
            </div>
          )}
          {error && (
            <div role="alert" className="mb-5 flex items-start gap-3 rounded-xl border border-danger/20 bg-danger-bg p-4 text-sm text-danger">
              <span className="font-semibold">Something went wrong:</span> {error}
            </div>
          )}
          {notice && (
            <div role="status" className="mb-5 flex items-center gap-2 rounded-xl border border-success/20 bg-success-bg p-4 text-sm text-success-text">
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
            <section>
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm text-secondaryText">Create, edit, and publish website insights.</p>
                  <div className="mt-4 flex gap-2">
                    {(['all', 'published', 'draft'] as const).map((filter) => (
                      <button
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
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={startNewArticle}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-white transition hover:bg-primary-dark"
                >
                  <FilePlus size={19} /> New article
                </button>
              </div>
              <SearchField value={search} onChange={setSearch} placeholder="Search title, category, author…" />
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
                      <div key={article.id} className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:px-5">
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
                          <button
                            type="button"
                            onClick={() => startEditArticle(article)}
                            className="grid h-10 w-10 place-items-center rounded-lg border border-border text-secondaryText hover:bg-surface"
                            aria-label={`Edit ${article.title}`}
                          >
                            <Article size={18} />
                          </button>
                          <button
                            type="button"
                            onClick={() => void changeArticleStatus(article)}
                            className="rounded-lg border border-border px-3 text-xs font-semibold text-secondaryText hover:bg-surface"
                          >
                            {article.status === 'published' ? 'Unpublish' : 'Publish'}
                          </button>
                          <button
                            type="button"
                            onClick={() => void deleteArticle(article)}
                            className="grid h-10 w-10 place-items-center rounded-lg border border-border text-danger hover:bg-danger-bg"
                            aria-label={`Delete ${article.title}`}
                          >
                            <Eraser size={18} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          ) : (
            <section>
              <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm text-secondaryText">Review and manage contact form enquiries.</p>
                  <div className="mt-4 flex gap-2">
                    {(['all', 'new', 'read', 'archived'] as const).map((filter) => (
                      <button
                        key={filter}
                        type="button"
                        onClick={() => setSubmissionFilter(filter)}
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          submissionFilter === filter
                            ? 'bg-secondary text-white'
                            : 'bg-white text-secondaryText ring-1 ring-border hover:bg-surface'
                        }`}
                      >
                        {filter}
                      </button>
                    ))}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => downloadSubmissions(filteredSubmissions)}
                  disabled={filteredSubmissions.length === 0}
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-border bg-white px-3 text-sm font-medium hover:bg-surface disabled:opacity-50"
                >
                  <DownloadSimple size={18} /> Export CSV
                </button>
              </div>
              <SearchField value={search} onChange={setSearch} placeholder="Search name, company, email…" />
              <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)]">
                <div className="overflow-hidden rounded-xl border border-border bg-white">
                  {filteredSubmissions.length === 0 ? (
                    <EmptyState
                      icon={<EnvelopeSimple size={26} />}
                      title="No enquiries found"
                      description="New contact form submissions will appear here."
                    />
                  ) : (
                    <div className="divide-y divide-border">
                      {filteredSubmissions.map((submission) => (
                        <button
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
                                {submission.company} · {submission.service}
                              </p>
                            </div>
                            <span className="shrink-0 text-[11px] text-muted">
                              {formatDate(submission.created_at)}
                            </span>
                          </div>
                          <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-secondaryText">
                            {submission.message}
                          </p>
                          <span className="mt-3 inline-flex rounded-full bg-surface px-2.5 py-1 text-[11px] font-semibold capitalize text-secondaryText">
                            {submission.status}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {selectedSubmission ? (
                  <SubmissionDetails
                    submission={selectedSubmission}
                    onStatusChange={(status) => void updateSubmissionStatus(selectedSubmission, status)}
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
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-[#08100dcc] p-0 backdrop-blur-sm sm:items-center sm:p-5">
          <form
            onSubmit={saveArticle}
            className="max-h-[94vh] w-full max-w-3xl overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl sm:rounded-2xl sm:p-7"
          >
            <div className="mb-6 flex items-start justify-between gap-4">
              <div>
                <p className="type-eyebrow text-primary-text">{editing ? 'Edit article' : 'New draft'}</p>
                <h2 className="mt-1 font-display text-2xl font-semibold">
                  {editing ? 'Update your article' : 'Create a blog article'}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setEditorOpen(false)}
                className="grid h-10 w-10 place-items-center rounded-lg border border-border hover:bg-surface"
                aria-label="Close editor"
              >
                <Cross size={20} />
              </button>
            </div>
            {error && <p role="alert" className="mb-4 rounded-lg bg-danger-bg p-3 text-sm text-danger">{error}</p>}
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium sm:col-span-2">
                Article title
                <input className={inputClass} value={draft.title} onChange={(event) => updateDraft('title', event.target.value)} required maxLength={180} />
              </label>
              <label className="text-sm font-medium">
                URL slug
                <input className={inputClass} value={draft.slug} onChange={(event) => updateDraft('slug', event.target.value)} placeholder={slugify(draft.title) || 'article-url-slug'} />
              </label>
              <label className="text-sm font-medium">
                Category
                <input className={inputClass} value={draft.category} onChange={(event) => updateDraft('category', event.target.value)} required maxLength={80} />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Short excerpt
                <textarea className={`${textareaClass} min-h-20`} value={draft.excerpt} onChange={(event) => updateDraft('excerpt', event.target.value)} required maxLength={500} />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Article body <span className="font-normal text-muted">(separate paragraphs with a blank line)</span>
                <textarea className={`${textareaClass} min-h-48`} value={draft.body} onChange={(event) => updateDraft('body', event.target.value)} required />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Cover image URL
                <input className={inputClass} type="url" value={draft.image} onChange={(event) => updateDraft('image', event.target.value)} required />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Image description for accessibility
                <input className={inputClass} value={draft.image_alt} onChange={(event) => updateDraft('image_alt', event.target.value)} required />
              </label>
              <label className="text-sm font-medium">
                Author name
                <input className={inputClass} value={draft.author_name} onChange={(event) => updateDraft('author_name', event.target.value)} required />
              </label>
              <label className="text-sm font-medium">
                Author role
                <input className={inputClass} value={draft.author_role} onChange={(event) => updateDraft('author_role', event.target.value)} required />
              </label>
              <label className="text-sm font-medium sm:col-span-2">
                Reading time
                <input className={inputClass} value={draft.read_time} onChange={(event) => updateDraft('read_time', event.target.value)} required />
              </label>
            </div>
            <div className="mt-7 flex flex-col-reverse justify-end gap-3 border-t border-border pt-5 sm:flex-row">
              <button type="button" onClick={() => setEditorOpen(false)} className="h-11 rounded-lg border border-border px-5 text-sm font-semibold hover:bg-surface">
                Cancel
              </button>
              <button type="submit" disabled={saving} className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-secondary px-5 text-sm font-semibold text-white hover:bg-primary disabled:opacity-50">
                <FilePlus size={18} /> {saving ? 'Saving…' : editing ? 'Save changes' : 'Save as draft'}
              </button>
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
    { label: 'Published articles', value: publishedCount, icon: Article, tone: 'bg-primary/10 text-primary-text' },
    { label: 'Drafts in progress', value: articles.length - publishedCount, icon: Article, tone: 'bg-warning-bg text-warning' },
    { label: 'New enquiries', value: newSubmissionCount, icon: EnvelopeSimple, tone: 'bg-secondary/10 text-secondary' },
  ];

  return (
    <div>
      <div className="mb-7">
        <p className="text-sm text-secondaryText">A quick view of your publishing and enquiry activity.</p>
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
            <button type="button" onClick={() => onTabChange('inbox')} className="inline-flex items-center gap-1 text-xs font-semibold text-primary-text">
              Open inbox <ArrowRight size={15} />
            </button>
          </div>
          {recentSubmissions.length ? (
            <div className="divide-y divide-border">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="flex items-center justify-between gap-3 px-5 py-4">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{submission.full_name}</p>
                    <p className="mt-1 truncate text-xs text-muted">{submission.company} · {submission.service}</p>
                  </div>
                  <span className="shrink-0 text-xs text-muted">{formatDate(submission.created_at)}</span>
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
            <button type="button" onClick={() => onTabChange('articles')} className="inline-flex items-center gap-1 text-xs font-semibold text-primary-text">
              Manage blog <ArrowRight size={15} />
            </button>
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
      <input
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
          <p className="mt-1 text-sm text-secondaryText">{submission.role} · {submission.company}</p>
        </div>
        <time className="inline-flex shrink-0 items-center gap-1 text-xs text-muted">
          <CalendarBlank size={15} /> {formatDate(submission.created_at)}
        </time>
      </div>
      <div className="mt-5 space-y-2 border-y border-border py-4 text-sm">
        <p><span className="text-muted">Email:</span> <a className="text-primary-text hover:underline" href={`mailto:${submission.email}`}>{submission.email}</a></p>
        {submission.phone && <p><span className="text-muted">Phone:</span> <a className="hover:underline" href={`tel:${submission.phone}`}>{submission.phone}</a></p>}
        <p><span className="text-muted">Location:</span> {submission.location}</p>
        <p><span className="text-muted">Interested in:</span> {submission.service}</p>
      </div>
      <p className="whitespace-pre-wrap py-5 text-sm leading-relaxed text-secondaryText">{submission.message}</p>
      <div className="flex flex-wrap gap-2 border-t border-border pt-4">
        <a href={`mailto:${submission.email}?subject=${encodeURIComponent('Re: Metro Finance enquiry')}`} className="inline-flex h-10 items-center gap-2 rounded-lg bg-secondary px-3 text-sm font-semibold text-white hover:bg-primary">
          <EnvelopeSimple size={17} /> Reply
        </a>
        {submission.status !== 'archived' ? (
          <button type="button" onClick={() => onStatusChange('archived')} className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface">
            <Archive size={17} /> Archive
          </button>
        ) : (
          <button type="button" onClick={() => onStatusChange('read')} className="inline-flex h-10 items-center gap-2 rounded-lg border border-border px-3 text-sm font-semibold hover:bg-surface">
            <Clock size={17} /> Restore
          </button>
        )}
      </div>
    </aside>
  );
}
