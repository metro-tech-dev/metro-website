/**
 * File: src/components/sections/SectorsSection.tsx
 * Purpose: Presents the sectors served by the company.
 * Used by: HomePage.
 * Notes: Image paths reference public assets.
 */
import type { FC } from 'react';
import { ArrowRight } from '@/components/ui/icons';
import { SECTORS } from '@/data/homeData';
import { Container, Section, SectionHeader } from '@/components/layout';
import { useReveal } from '@/hooks/useReveal';

export const SectorsSection: FC = () => {
  const headingReveal = useReveal<HTMLDivElement>();
  const sectorsReveal = useReveal<HTMLDivElement>();

  return (
    <Section id="sectors" variant="white" className="py-16 md:py-20 lg:py-24">
      <Container>
        <div
          ref={headingReveal.ref}
          className={`mb-9 grid gap-5 md:grid-cols-2 md:items-start lg:mb-16 motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headingReveal.visible ? 'opacity-100 blur-0' : 'translate-y-5 opacity-0 blur-sm'
          }`}
        >
          <SectionHeader
            eyebrow="Priority sectors"
            title={
              <>
                Built for businesses
                <br className="hidden sm:block" /> in motion.
              </>
            }
            className="mb-0 max-w-none"
            eyebrowClassName="type-eyebrow mb-4 text-sm text-muted"
            titleClassName="font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl"
          />
          <div className="md:justify-self-end md:pt-10 md:max-w-[430px]">
            <p className="text-base leading-relaxed text-secondaryText">
              We work with growth-stage and frontier businesses in the real economy, and with
              investors who want better access to credible businesses and projects. Our four focus
              sectors form LEAF.
            </p>
            <a
              href="#contact"
              className="group mt-5 inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-primary-dark focus-visible:bg-primary-dark"
            >
              Let's connect
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>
        <div
          ref={sectorsReveal.ref}
          className="grid gap-x-3 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-x-2"
        >
          {SECTORS.map((sector, index) => (
            <article
              key={sector.id}
              style={{ transitionDelay: `${index * 100}ms` }}
              className={`group min-w-0 motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                sectorsReveal.visible
                  ? 'translate-y-0 opacity-100 blur-0'
                  : 'translate-y-6 opacity-0 blur-sm'
              }`}
            >
              <div className="overflow-hidden rounded-[3px] bg-surface">
                <img
                  src={sector.image}
                  alt={sector.imageAlt}
                  width={800}
                  height={450}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1.2/1] w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
                />
              </div>
              <span className="mt-5 inline-flex h-7 min-w-7 items-center justify-center rounded-[2px] bg-brand-sector-marker px-2 text-base font-bold text-white transition-colors duration-300 group-hover:bg-primary">
                {['L', 'E', 'A', 'F'][index]}
              </span>
              <h3 className="mt-3 text-lg font-semibold leading-snug text-foreground">
                {sector.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-secondaryText">
                {sector.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
};
