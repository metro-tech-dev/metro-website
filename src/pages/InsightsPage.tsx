/**
 * File: src/pages/InsightsPage.tsx
 * Purpose: Renders the insights listing route.
 * Used by: application route table.
 * Notes: Uses the shared insights hook.
 */
import { useState, type FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@/components/ui/icons';
import { useInsights } from '@/hooks/useInsights';
import { Badge, Button } from '@/components/ui';
import { Breadcrumbs, Container, Section } from '@/components/layout';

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
      <Section variant="light" className="pt-[108px] sm:pt-[116px] lg:pt-[136px]">
        <Container>
          <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Insights' }]} />

          <div className="mb-10 max-w-3xl sm:mb-14">
            <p className="type-eyebrow text-primary-text">Insights &amp; research</p>
            <h1 className="mt-3 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Ideas for your next stage of growth.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-secondaryText sm:text-lg">
              Browse perspectives from our advisory team on building resilient businesses, raising
              capital, and making confident growth decisions.
            </p>
          </div>

          {error && (
            <div role="alert" className="mb-6 rounded-md bg-danger-bg p-4 text-sm text-danger">
              <p>{error}</p>
              <Button
                unstyled
                type="button"
                onClick={() => void refresh()}
                className="mt-2 font-semibold underline"
              >
                Try again
              </Button>
            </div>
          )}

          <div
            className="mb-8 flex flex-wrap gap-2"
            role="group"
            aria-label="Filter insights by category"
          >
            {categories.map((category) => (
              <Button
                unstyled
                key={category}
                type="button"
                className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'border-secondary bg-secondary text-white'
                    : 'border-border bg-white text-secondaryText hover:border-secondary hover:text-secondary'
                }`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          {loading && (
            <p className="mb-6 text-sm text-secondaryText">Loading published insights…</p>
          )}
          {!loading && !error && visibleArticles.length === 0 && (
            <p className="mb-6 text-sm text-secondaryText">
              No published articles found in this category.
            </p>
          )}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {visibleArticles.map((article) => (
              <article
                key={article.slug}
                className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border bg-white shadow-sm transition-shadow duration-300 hover:shadow-lg"
              >
                <Link
                  to={`/insights/${article.slug}`}
                  className="block aspect-[16/10] overflow-hidden bg-surface"
                >
                  <img
                    src={article.image}
                    alt={article.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                    loading="lazy"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-6">
                  <div>
                    <Badge variant="neutral">{article.category}</Badge>
                    <h2 className="mt-4 font-display text-xl font-semibold leading-snug tracking-tight">
                      <Link
                        to={`/insights/${article.slug}`}
                        className="transition-colors hover:text-primary-text"
                      >
                        {article.title}
                      </Link>
                    </h2>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-secondaryText">
                      {article.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/insights/${article.slug}`}
                    className="group/link inline-flex w-fit items-center gap-2 text-sm font-semibold text-primary-text"
                  >
                    <span>Read article</span>
                    <ArrowRight
                      size={16}
                      className="transition-transform group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
};
