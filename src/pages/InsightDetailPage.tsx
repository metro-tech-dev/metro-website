import { useEffect, useState, type FC } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from '@/components/ui/icons';
import { getPublishedInsight } from '@/data/insights';
import type { InsightArticle } from '@/types';
import { useScheduleCall } from '@/context/ScheduleContext';
import { Badge, Button } from '@/components/ui';
import { Breadcrumbs, Container, Section } from '@/components/layout';
const tw={
  "pageTop":"[padding-top:calc(var(--header-height)_+_var(--space-12))]",
  "meta":"[display:flex] [flex-wrap:wrap] [align-items:center] [gap:var(--space-3)] [margin-bottom:var(--space-4)] [color:var(--color-text-muted)]",
  "title":"[margin-bottom:var(--space-6)]",
  "authorRow":"[display:flex] [align-items:center] [justify-content:space-between] [padding-block:var(--space-4)] [border-top:var(--border-width-thin)_solid_var(--color-border)] [border-bottom:var(--border-width-thin)_solid_var(--color-border)] [margin-bottom:var(--space-8)]",
  "authorName":"[font-weight:var(--font-weight-semibold)] [color:var(--color-text-primary)]",
  "authorRole":"[font-size:var(--text-xs)] [color:var(--color-text-muted)]",
  "heroImage":"[width:100%] [aspect-ratio:16_/_9] [object-fit:cover] [border-radius:var(--radius-xs)] [margin-bottom:var(--space-8)]",
  "prose":"[display:flex] [flex-direction:column] [gap:var(--space-5)] [color:var(--color-text-secondary)]",
  "ctaBanner":"[margin-top:var(--space-12)] [padding:var(--space-8)] [border-radius:var(--radius-xs)] [background-color:var(--color-surface)] [display:flex] [flex-direction:column] [align-items:flex-start] [gap:var(--space-4)]",
} as const;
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
        if (active) setError(caught instanceof Error ? caught.message : 'Unable to load this article.');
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
      <Section variant="light" className={tw.pageTop}>
        <Container className="max-w-narrow">
          <p className="type-body">Loading article…</p>
        </Container>
      </Section>
    );
  }
  if (!article) {
    return (
      <Section variant="light" className={tw.pageTop}>
        <Container className="max-w-narrow">
          <h1 className="type-section-title">Article not found</h1>
          <p className="my-4 type-body">
            {error || 'The insight you requested could not be found.'}
          </p>
          <Link to="/insights">
            <Button variant="primary" leftIcon={<ArrowLeft size={15} />}>
              Back to Insights
            </Button>
          </Link>
        </Container>
      </Section>
    );
  }

  return (
    <Section variant="light" className={tw.pageTop}>
      <Container className="max-w-narrow">
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: 'Insights', to: '/insights' },
            { label: article.title },
          ]}
        />

        <div className={tw.meta}>
          <Badge variant="primary">{article.category}</Badge>
          <span className="type-caption">{article.publishedAt}</span>
          <span className="type-caption">&bull; {article.readTime}</span>
        </div>

        <h1 className={`type-section-title ${tw.title}`}>{article.title}</h1>

        <div className={tw.authorRow}>
          <div>
            <p className={`type-body ${tw.authorName}`}>{article.author.name}</p>
            <p className={tw.authorRole}>{article.author.role}</p>
          </div>
          <Link
            to="/insights"
            className="type-caption text-secondaryText"
          >
            All Insights
          </Link>
        </div>

        <img src={article.image} alt={article.imageAlt} className={tw.heroImage} />

        <div className={tw.prose}>
          {article.body.map((paragraph, index) => (
            <p key={index} className="type-body-lg">
              {paragraph}
            </p>
          ))}
        </div>

        <div className={tw.ctaBanner}>
          <h2 className="type-card-title">Structuring capital for your next growth phase?</h2>
          <p className="type-body text-secondaryText">
            Speak directly with our advisory partners to evaluate debt, working capital, or growth
            strategy options tailored to your business.
          </p>
          <Button
            variant="primary"
            size="md"
            rightIcon={<ArrowRight size={15} />}
            onClick={openScheduleModal}
          >
            Schedule a Call
          </Button>
        </div>
      </Container>
    </Section>
  );
};
