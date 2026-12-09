import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { SECTORS } from '@/data/homeData';
import { Container, Section } from '@/components/layout';

export const SectorsSection: FC<{ onScheduleCall: () => void }> = () => (
  <Section id="sectors" variant="white" className="py-16 md:py-20 lg:py-24">
    <Container>
      <div className="mb-9 grid gap-5 md:grid-cols-2 md:items-end lg:mb-12">
        <div>
          <p className="type-eyebrow mb-4 text-muted">Priority sectors</p>
          <h2 className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
            Built for businesses
            <br className="hidden sm:block" /> in motion.
          </h2>
        </div>
        <div className="md:justify-self-end md:max-w-[430px]">
          <p className="text-xs leading-relaxed text-secondaryText sm:text-sm">
            We work with growth-stage and frontier businesses in the real economy and with investors
            who want better access to credible businesses and projects.
          </p>
          <a
            href="#contact"
            className="mt-4 inline-flex items-center gap-2 bg-primary px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-primary-dark"
          >
            Talk to Metro <ArrowRight size={14} />
          </a>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {SECTORS.map((sector, index) => (
          <article key={sector.id} className="min-w-0">
            <div className="overflow-hidden">
              <img
                src={sector.image}
                alt={sector.imageAlt}
                className="aspect-[1.15/1] w-full object-cover transition-transform duration-slow hover:scale-[1.03]"
              />
            </div>
            <span className="mt-4 inline-flex h-5 min-w-5 items-center justify-center bg-surface-badge px-1 text-[10px] font-semibold text-muted">
              {['L', 'E', 'A', 'F'][index]}
            </span>
            <h3 className="mt-2 text-sm font-semibold text-foreground">{sector.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-secondaryText">{sector.description}</p>
          </article>
        ))}
      </div>
    </Container>
  </Section>
);
