/**
 * File: src/pages/InsightDetailPage.tsx
 * Purpose: Renders an individual insight article route.
 * Used by: application route table.
 * Notes: Resolves content using the route slug.
 */
import { useEffect, useState, type FC } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from '@/components/ui/icons';
import { getPublishedInsight } from '@/data/insights';
import type { InsightArticle } from '@/types';
import { useScheduleCall } from '@/context/ScheduleContext';
import { Badge, Button } from '@/components/ui';
import { Breadcrumbs, Container, Section } from '@/components/layout';

export const InsightDetailPage: FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const openScheduleModal = useScheduleCall();
  const [article, setArticle] = useState<InsightArticle | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    void getPublishedInsight(slug ?? '')
      .then((result) => {
        if (active) setArticle(result);
      })
      .catch((caught: unknown) => {
        if (active) {
          setError(caught instanceof Error ? caught.message : 'Unable to load this article.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <Section variant="light" className="pt-[108px] sm:pt-[116px] lg:pt-[136px]">
        <Container className="max-w-4xl">
          <p className="text-sm text-secondaryText">Loading article…</p>
        </Container>
      </Section>
    );
  }

  if (!article) {
    return (
      <Section variant="light" className="pt-[108px] sm:pt-[116px] lg:pt-[136px]">
        <Container className="max-w-4xl">
          <Breadcrumbs
            items={[
              { label: 'Home', to: '/' },
              { label: 'Insights', to: '/insights' },
            ]}
          />
          <h1 className="font-display text-3xl font-semibold">Article not found</h1>
          <p className="my-4 max-w-xl text-base leading-relaxed text-secondaryText">
            {error || 'The insight you requested could not be found.'}
          </p>
          <Link
            to="/insights"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary-text"
          >
            <ArrowLeft size={17} /> Back to insights
          </Link>
        </Container>
      </Section>
    );
  }

  return (
    <Section variant="light" className="pb-20 pt-[108px] sm:pt-[116px] lg:pt-[136px]">
      <Container className="max-w-6xl">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Insights', to: '/insights' },
            { label: article.title },
          ]}
        />

        <header className="mx-auto mb-9 max-w-4xl text-center sm:mb-12">
          <Badge variant="primary">{article.category}</Badge>
          <h1 className="mt-5 font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {article.title}
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-base leading-relaxed text-secondaryText sm:text-lg">
            {article.excerpt}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-secondaryText">
            <div className="text-left">
              <p className="font-semibold text-foreground">{article.author.name}</p>
              <p className="mt-0.5 text-xs">{article.author.role}</p>
            </div>
            <span className="h-8 w-px bg-border" aria-hidden="true" />
            <span>{article.publishedAt}</span>
            <span className="inline-flex items-center gap-1.5">
              <Clock size={16} aria-hidden="true" />
              {article.readTime}
            </span>
          </div>
        </header>

        <figure className="mx-auto mb-12 max-w-5xl overflow-hidden rounded-xl bg-surface shadow-sm sm:mb-16">
          <img
            src={article.image}
            alt={article.imageAlt}
            className="aspect-[16/9] w-full object-cover"
          />
        </figure>

        <article className="mx-auto max-w-[760px]">
          <div className="space-y-6 text-base leading-[1.9] text-secondaryText sm:space-y-8 sm:text-lg">
            {article.body.map((paragraph, index) => (
              <p key={`${index}-${paragraph.slice(0, 24)}`}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-14 border-t border-border pt-8 sm:mt-16">
            <Link
              to="/insights"
              className="inline-flex items-center gap-2 text-sm font-semibold text-primary-text transition-colors hover:text-primary"
            >
              <ArrowLeft size={17} /> All insights
            </Link>
          </div>
        </article>

        <aside className="mx-auto mt-14 flex max-w-5xl flex-col gap-5 rounded-xl bg-secondary p-6 text-white sm:mt-20 sm:flex-row sm:items-center sm:justify-between sm:p-9">
          <div className="max-w-2xl">
            <p className="type-eyebrow text-white/60">Next step</p>
            <h2 className="mt-2 font-display text-2xl font-semibold leading-tight sm:text-3xl">
              Structuring capital for your next growth phase?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/75">
              Speak with our advisory team about the right strategy for your business.
            </p>
          </div>
          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight size={17} />}
            onClick={openScheduleModal}
          >
            Schedule a call
          </Button>
        </aside>
      </Container>
    </Section>
  );
};
