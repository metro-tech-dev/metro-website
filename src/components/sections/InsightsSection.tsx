/**
 * File: src/components/sections/InsightsSection.tsx
 * Purpose: Displays featured insights on the homepage.
 * Used by: HomePage.
 * Notes: Insight content comes from shared data.
 */
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight } from '@/components/ui/icons';
import { Container, Section, SectionHeader } from '@/components/layout';
import { useReveal } from '@/hooks/useReveal';
import { useInsights } from '@/hooks/useInsights';

const UPCOMING_TOPICS = [
  'Growth advisory',
  'Digital strategy',
  'Capital solutions',
  'LEAF sectors',
];

export const InsightsSection: FC = () => {
  const headingReveal = useReveal<HTMLDivElement>();
  const contentReveal = useReveal<HTMLDivElement>();
  const { articles, loading, error } = useInsights();

  const hasArticles = !loading && !error && articles.length > 0;
  const showEmptyState = !loading && !error && articles.length === 0;

  return (
    <Section id="insights" variant="white" className="py-16 md:py-20 lg:py-24">
      <Container>
        <div
          ref={headingReveal.ref}
          className={`mb-10 flex items-end justify-between gap-6 lg:mb-14 motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headingReveal.visible
              ? 'translate-y-0 opacity-100 blur-0'
              : 'translate-y-5 opacity-0 blur-sm'
          }`}
        >
          <SectionHeader
            eyebrow="Our insights"
            title={
              <>
                Practical thinking on
                <br className="hidden sm:block" /> growth and capital.
              </>
            }
            className="mb-0 max-w-none"
            eyebrowClassName="type-eyebrow mb-5 text-sm text-muted"
            titleClassName="max-w-[500px] font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
          />
          {hasArticles && (
            <Link
              to="/insights"
              className="group mb-1 hidden shrink-0 items-center gap-2 bg-primary px-3 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark sm:inline-flex"
            >
              View all insights
              <ArrowRight
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          )}
        </div>

        <div ref={contentReveal.ref}>
          {loading && (
            <div
              className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
              role="status"
              aria-label="Loading insights"
            >
              {[0, 1, 2].map((item) => (
                <div key={item} className="flex flex-col bg-surface p-4" aria-hidden="true">
                  <div className="aspect-[16/9] w-full animate-pulse rounded-sm bg-border/60" />
                  <div className="pt-8">
                    <div className="h-3 w-28 animate-pulse rounded bg-border/70" />
                    <div className="mt-4 h-5 w-4/5 animate-pulse rounded bg-border/70" />
                    <div className="mt-2 h-5 w-3/5 animate-pulse rounded bg-border/60" />
                  </div>
                  <div className="mt-8 border-t border-border pt-4">
                    <div className="h-3 w-20 animate-pulse rounded bg-border/60" />
                  </div>
                </div>
              ))}
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-sm border border-danger/20 bg-danger-bg px-5 py-4 text-sm text-danger"
            >
              {error}
            </div>
          )}

          {showEmptyState && (
            <div
              className={`relative overflow-hidden rounded-sm border border-border bg-surface px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20 motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                contentReveal.visible
                  ? 'translate-y-0 opacity-100 blur-0'
                  : 'translate-y-6 opacity-0 blur-sm'
              }`}
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-secondary/5 blur-3xl"
              />

              <div className="relative grid items-center gap-8 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
                <div>
                  <span className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-primary-text shadow-xs">
                    <Clock size={14} className="motion-safe:animate-pulse" aria-hidden="true" />
                    Publishing soon
                  </span>

                  <h3 className="mt-5 font-display text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl">
                    New insights are coming soon.
                  </h3>

                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-secondaryText sm:text-base">
                    Our advisory team is preparing sharp, field-tested perspectives on growth
                    strategy, digital transformation, and capital readiness for businesses in
                    motion.
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {UPCOMING_TOPICS.map((topic, index) => (
                      <span
                        key={topic}
                        style={{ transitionDelay: `${index * 60}ms` }}
                        className="rounded-sm border border-border bg-white px-3 py-1.5 text-xs font-medium text-secondaryText transition-colors hover:border-primary/40 hover:text-foreground"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-col items-start rounded-sm border border-border bg-white p-6 shadow-xs lg:items-start lg:p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-sm bg-primary/10 text-primary-text">
                    <BookOpen size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <p className="mt-4 font-display text-lg font-semibold leading-snug text-foreground">
                    Have a specific question?
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-secondaryText">
                    You don&apos;t have to wait for our first publication. Speak directly with our
                    team about what you&apos;re building.
                  </p>
                  <a
                    href="#contact"
                    className="group mt-5 inline-flex items-center gap-2 bg-primary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
                  >
                    Let&apos;s connect
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </a>
                </div>
              </div>
            </div>
          )}

          {hasArticles && (
            <>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {articles.slice(0, 3).map((article, index) => (
                  <article
                    key={article.slug}
                    style={{ transitionDelay: `${index * 110}ms` }}
                    className={`group flex min-w-0 flex-col bg-surface p-4 motion-safe:transition-[opacity,transform,filter,box-shadow] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      contentReveal.visible
                        ? 'translate-y-0 opacity-100 blur-0'
                        : 'translate-y-6 opacity-0 blur-sm'
                    } hover:shadow-md`}
                  >
                    <Link
                      to={`/insights/${article.slug}`}
                      className="relative block overflow-hidden rounded-sm"
                    >
                      <img
                        src={article.image}
                        alt={article.imageAlt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-[16/9] w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col pt-10">
                      <p className="text-[11px] text-muted">
                        {article.publishedAt} <span className="px-1">•</span> {article.readTime}
                      </p>
                      <h3 className="mt-3 max-w-[320px] text-base font-semibold leading-snug text-foreground">
                        <Link
                          to={`/insights/${article.slug}`}
                          className="transition-colors hover:text-primary-dark"
                        >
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
              </div>
              <Link
                to="/insights"
                className="group mt-5 inline-flex items-center gap-2 bg-primary px-4 py-3 text-xs font-semibold text-white transition-colors hover:bg-primary-dark sm:hidden"
              >
                View all insights
                <ArrowRight
                  size={16}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>
            </>
          )}
        </div>
      </Container>
    </Section>
  );
};
