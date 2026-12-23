/**
 * File: src/pages/NotFoundPage.tsx
 * Purpose: Renders the fallback page for unmatched routes.
 * Used by: application route table.
 * Notes: Provides a link back to the homepage.
 */
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from '@/components/ui/icons';
import { Container, Section } from '@/components/layout';

export const NotFoundPage: FC = () => (
  <Section variant="light" className="flex min-h-[70vh] items-center pt-[140px]">
    <Container>
      <div className="flex max-w-[540px] flex-col items-start gap-4">
        <span className="type-eyebrow text-primary-text">404 Error</span>
        <h1 className="type-section-title">This page does not exist.</h1>
        <p className="type-body-lg text-secondaryText">
          The page you are looking for may have moved or does not exist. Return to the Metro Finance
          Limited home page or explore our latest insights.
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-button bg-primary px-5 py-3 text-sm font-semibold text-inverse transition-colors hover:bg-primary-dark"
          >
            <ArrowLeft size={16} /> Return Home
          </Link>
          <Link
            to="/insights"
            className="inline-flex items-center rounded-button border border-border bg-white px-5 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary-text"
          >
            View Insights
          </Link>
        </div>
      </div>
    </Container>
  </Section>
);
