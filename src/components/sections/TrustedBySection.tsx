import type { FC } from 'react';
import { TRUSTED_CLIENTS } from '@/data/homeData';
import { Container } from '@/components/layout';

export const TrustedBySection: FC = () => (
  <section id="trusted-by" className="bg-white py-8 sm:py-10">
    <Container>
      <p className="mb-6 text-center text-xs text-muted">Trusted by 500+ businesses &amp; clients</p>
      <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:justify-between sm:gap-x-5">
        {TRUSTED_CLIENTS.map((client, index) => (
          <span
            key={client.id}
            className={`font-display text-sm font-semibold tracking-tight text-foreground/65 sm:text-base ${index === 1 ? 'text-xl font-normal' : ''}`}
          >
            {client.name}
          </span>
        ))}
      </div>
    </Container>
  </section>
);
