import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from '@/components/ui/icons';
import { Button } from '@/components/ui';
import { Container, Section } from '@/components/layout';

export const NotFoundPage: FC = () => (
  <Section variant="light" className="flex min-h-[60vh] items-center pt-[160px]">
    <Container>
      <div className="flex max-w-[520px] flex-col items-start gap-4">
        <span className="type-eyebrow text-primary-light">404 Error</span>
        <h1 className="type-section-title">Page not found.</h1>
        <p className="type-body-lg text-secondaryText">The page you are looking for may have moved or does not exist. Return to the Metro Finance Limited home page to continue exploring our advisory services.</p>
        <Link to="/"><Button variant="primary" size="md" leftIcon={<ArrowLeft size={15} />}>Return Home</Button></Link>
      </div>
    </Container>
  </Section>
);
