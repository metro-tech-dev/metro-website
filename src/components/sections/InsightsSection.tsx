import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from '@/components/ui/icons';
import { Container, Section } from '@/components/layout';
import { useReveal } from '@/hooks/useReveal';
import { useInsights } from '@/hooks/useInsights';

export const InsightsSection: FC = () => {
  const headingReveal = useReveal<HTMLDivElement>();
  const articlesReveal = useReveal<HTMLDivElement>();
  const { articles, loading, error } = useInsights();

  return (
    <Section id="insights" variant="white" className="py-16 md:py-20 lg:py-24">
      <Container>
        <div
          ref={headingReveal.ref}
          className={`mb-10 flex items-end justify-between gap-6 lg:mb-14 motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headingReveal.visible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-5 opacity-0 blur-sm'
          }`}
        >
          <div>
            <p className="type-eyebrow mb-5 text-sm text-muted">Our insights</p>
            <h2 className="max-w-[500px] font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">
              Practical thinking on
              <br className="hidden sm:block" /> growth and capital.
            </h2>
          </div>
          <Link
            to="/insights"
            className="group mb-1 hidden shrink-0 items-center gap-2 bg-primary px-3 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark sm:inline-flex"
          >
            View all insights
            <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
        <div
          ref={articlesReveal.ref}
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {articles.slice(0, 3).map((article, index) => (
            <article
              key={article.slug}
              style={{ transitionDelay: `${index * 110}ms` }}
              className={`group flex min-w-0 flex-col bg-surface p-4 motion-safe:transition-[opacity,transform,filter,box-shadow] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                articlesReveal.visible
                  ? 'translate-y-0 opacity-100 blur-0'
                  : 'translate-y-6 opacity-0 blur-sm'
              } hover:shadow-md`}
            >
              <Link to={`/insights/${article.slug}`} className="relative block overflow-hidden rounded-sm">
                <img
                  src={article.image}
                  alt={article.imageAlt}
                  className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-secondary/30 mix-blend-multiply transition-opacity duration-300 group-hover:opacity-0 group-focus-within:opacity-0"
                />
              </Link>
              <div className="flex flex-1 flex-col pt-10">
                <p className="text-[11px] text-muted">
                  {article.publishedAt} <span className="px-1">•</span> {article.readTime}
                </p>
                <h3 className="mt-3 max-w-[320px] text-base font-semibold leading-snug text-foreground">
                  <Link to={`/insights/${article.slug}`} className="transition-colors hover:text-primary-dark">
                    {article.title}
                  </Link>
                </h3>
                <Link
                  to={`/insights/${article.slug}`}
                  className="mx-[-1rem] mt-auto inline-flex items-center gap-2 border-t border-border px-4 pt-4 text-xs font-semibold text-secondaryText transition-colors hover:text-secondary"
                >
                  Read more
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </article>
          ))}
          {loading && (
            <p className="text-sm text-secondaryText">Loading latest insights…</p>
          )}
          {error && (
            <p role="alert" className="text-sm text-danger">
              {error}
            </p>
          )}
          {!loading && !error && articles.length === 0 && (
            <p className="text-sm text-secondaryText">New insights are coming soon.</p>
          )}
        </div>
        <Link
          to="/insights"
          className="group mt-5 inline-flex items-center gap-2 bg-primary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark sm:hidden"
        >
          View all insights
          <ArrowRight size={16} className="transition-transform duration-200 group-hover:translate-x-1" />
        </Link>
      </Container>
    </Section>
  );
};
