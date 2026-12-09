import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INSIGHT_ARTICLES } from '@/data/homeData';
import { Container, Section } from '@/components/layout';

export const InsightsSection: FC = () => (
  <Section id="insights" variant="white" className="py-16 md:py-20 lg:py-24">
    <Container>
      <div className="mb-8 flex items-end justify-between gap-6">
        <div>
          <p className="type-eyebrow mb-4 text-muted">Our insights</p>
          <h2 className="max-w-[500px] font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            Practical thinking on
            <br className="hidden sm:block" /> growth and capital.
          </h2>
        </div>
        <Link
          to="/insights"
          className="mb-1 hidden shrink-0 items-center gap-2 bg-primary px-3 py-2 text-[10px] font-semibold text-white transition-colors hover:bg-primary-dark sm:inline-flex"
        >
          View all insights <ArrowRight size={13} />
        </Link>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {INSIGHT_ARTICLES.slice(0, 3).map((article) => (
          <article key={article.slug} className="flex min-w-0 flex-col bg-surface p-4">
            <Link to={`/insights/${article.slug}`} className="block overflow-hidden rounded-sm">
              <img
                src={article.image}
                alt={article.imageAlt}
                className="aspect-[16/9] w-full object-cover transition-transform duration-slow hover:scale-[1.03]"
              />
            </Link>
            <div className="flex flex-1 flex-col pt-10">
              <p className="text-[9px] text-muted">
                {article.publishedAt} <span className="px-1">•</span> {article.readTime}
              </p>
              <h3 className="mt-3 max-w-[280px] text-sm font-semibold leading-snug text-foreground">
                <Link to={`/insights/${article.slug}`} className="hover:text-primary-dark">
                  {article.title}
                </Link>
              </h3>
              <Link
                to={`/insights/${article.slug}`}
                className="mx-[-1rem] mt-auto inline-flex items-center gap-1 border-t border-border px-4 pt-4 text-[10px] font-semibold text-secondaryText"
              >
                Read more <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        ))}
      </div>
      <Link
        to="/insights"
        className="mt-5 inline-flex items-center gap-2 bg-primary px-3 py-2 text-[10px] font-semibold text-white sm:hidden"
      >
        View all insights <ArrowRight size={13} />
      </Link>
    </Container>
  </Section>
);
