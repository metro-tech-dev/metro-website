import { useState, type FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@/components/ui/icons';
import { useInsights } from '@/hooks/useInsights';
import { Accordion, Badge, type AccordionEntry } from '@/components/ui';
import { Breadcrumbs, Container, Section, SectionHeader } from '@/components/layout';
const tw={
  "pageTop":"[padding-top:calc(var(--header-height)_+_var(--space-12))]",
  "intro":"[max-width:640px] [margin-bottom:var(--space-8)]",
  "introTitle":"[margin-top:var(--space-3)] [margin-bottom:var(--space-4)]",
  "introCopy":"[color:var(--color-text-secondary)]",
  "filters":"[display:flex] [flex-wrap:wrap] [gap:var(--space-2)] [margin-bottom:var(--space-10)]",
  "filterButton":"[padding:var(--space-2)_var(--space-4)] [border-radius:var(--radius-sm)] [font-size:var(--text-xs)] [font-weight:var(--font-weight-semibold)] [border:var(--border-width-thin)_solid_var(--color-border)] [background-color:var(--color-surface-elevated)] [color:var(--color-text-secondary)] [transition:background-color_var(--duration-fast)_var(--ease-standard),_color_var(--duration-fast)_var(--ease-standard),_border-color_var(--duration-fast)_var(--ease-standard)] hover:[border-color:var(--color-text-primary)] hover:[color:var(--color-text-primary)]",
  "filterActive":"[background-color:var(--color-secondary)] [border-color:var(--color-secondary)] [color:var(--color-text-inverse)]",
  "grid":"[display:grid] [grid-template-columns:1fr] [gap:var(--grid-gap)] md:[grid-template-columns:repeat(3,_minmax(0,_1fr))]",
  "card":"group [display:flex] [flex-direction:column] [background-color:var(--color-surface)] [border-radius:var(--radius-xs)] [overflow:hidden]",
  "imageWrap":"[aspect-ratio:16_/_10] [overflow:hidden] [background-color:#d7e4e2]",
  "image":"[width:100%] [height:100%] [object-fit:cover] [filter:saturate(0.45)_contrast(1.04)] [transition:transform_var(--duration-slow)_var(--ease-standard)] group-hover:[transform:scale(1.04)]",
  "body":"[display:flex] [flex-direction:column] [justify-content:space-between] [flex:1] [gap:var(--space-5)] [padding:var(--space-6)]",
  "excerpt":"[margin-top:var(--space-3)] [color:var(--color-text-secondary)]",
  "readMore":"[display:inline-flex] [align-items:center] [gap:var(--space-2)] [font-size:var(--text-xs)] [font-weight:var(--font-weight-semibold)] [color:var(--color-text-primary)] hover:[color:var(--color-primary-hover)]",
  "faqWrap":"[max-width:760px]",
} as const;
const ADVISORY_FAQS: AccordionEntry[] = [
  {
    id: 'mandate-size',
    title: 'What transaction sizes does Metro Finance Limited advise on?',
    content:
      'We typically structure debt, asset-backed, and growth equity mandates ranging from ₦250 million to ₦10 billion for operating companies with proven commercial traction.',
  },
  {
    id: 'timeline',
    title: 'How long does a typical capital structuring engagement take?',
    content:
      'Initial financial readiness and lender structuring usually take 3 to 4 weeks, with full facility close spanning 8 to 14 weeks depending on collateral complexity and diligence scope.',
  },
  {
    id: 'sectors',
    title: 'Do you work with businesses outside logistics, energy, and agriculture?',
    content:
      'While our deepest sector specialization lies in real-sector value chains, we selectively partner with high-margin manufacturing, healthcare, and industrial service operators.',
  },
];

export const InsightsPage: FC = () => {
  const { articles, loading, error, refresh } = useInsights();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const categories = ['All', ...Array.from(new Set(articles.map((article) => article.category)))];

  const visibleArticles =
    selectedCategory === 'All'
      ? articles
      : articles.filter((article) => article.category === selectedCategory);

  return (
    <>
      <Section variant="light" className={tw.pageTop}>
        <Container>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Insights' }]} />

          <div className={tw.intro}>
            <span className="type-eyebrow text-muted">
              Insights &amp; Research
            </span>
            <h1 className={`type-section-title ${tw.introTitle}`}>
              Practical thinking on growth and capital.
            </h1>
            <p className={`type-body-lg ${tw.introCopy}`}>
              Perspectives from our advisory and credit structuring teams on navigating real-sector
              expansion, asset financing, and institutional readiness.
            </p>
          </div>

          {error && (
            <div role="alert" className="mb-6 rounded-md bg-danger-bg p-4 text-sm text-danger">
              <p>{error}</p>
              <button type="button" onClick={() => void refresh()} className="mt-2 font-semibold underline">
                Try again
              </button>
            </div>
          )}

          <div className={tw.filters} role="group" aria-label="Filter insights by category">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`${tw.filterButton} ${
                  selectedCategory === category ? tw.filterActive : ''
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {loading && <p className="mb-6 type-body">Loading published insights…</p>}
          {!loading && !error && visibleArticles.length === 0 && (
            <p className="mb-6 type-body">No published insights found in this category.</p>
          )}
          <div className={tw.grid}>
            {visibleArticles.map((article) => (
              <article key={article.slug} className={tw.card}>
                <Link to={`/insights/${article.slug}`} className={tw.imageWrap}>
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className={tw.image}
                    loading="lazy"
                  />
                </Link>
                <div className={tw.body}>
                  <div>
                    <Badge variant="neutral">{article.category}</Badge>
                    <h2 className="mt-3 type-card-title-sm">
                      <Link to={`/insights/${article.slug}`}>{article.title}</Link>
                    </h2>
                    <p className={`type-body ${tw.excerpt}`}>{article.excerpt}</p>
                  </div>
                  <Link to={`/insights/${article.slug}`} className={tw.readMore}>
                    <span>Read Article</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>

      <Section variant="muted">
        <Container>
          <SectionHeader eyebrow="Advisory FAQs" title="Common questions from founders and CFOs." />
          <div className={tw.faqWrap}>
            <Accordion items={ADVISORY_FAQS} defaultOpenId="mandate-size" />
          </div>
        </Container>
      </Section>
    </>
  );
};
