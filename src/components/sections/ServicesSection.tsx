/**
 * File: src/components/sections/ServicesSection.tsx
 * Purpose: Presents the company service offerings.
 * Used by: HomePage.
 * Notes: Uses shared section and UI components.
 */
import type { FC } from 'react';
import { ArrowRight, Cpu, Landmark, TrendingUp } from '@/components/ui/icons';
import { SERVICES } from '@/data/homeData';
import { Container, Section, SectionHeader } from '@/components/layout';
import { IconBox } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';

const SERVICE_ICONS: Record<string, typeof TrendingUp> = {
  'growth-advisory': TrendingUp,
  'digital-advisory': Cpu,
  'capital-solutions': Landmark,
};

export const ServicesSection: FC = () => {
  const headingReveal = useReveal<HTMLDivElement>();
  const cardsReveal = useReveal<HTMLDivElement>();

  return (
    <Section id="services" variant="white" className="py-16 md:py-20 lg:py-24">
      <Container>
        <div
          ref={headingReveal.ref}
          className={`motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            headingReveal.visible ? 'opacity-100 blur-0' : 'translate-y-5 opacity-0 blur-sm'
          }`}
        >
          <SectionHeader
            eyebrow="What we offer"
            title="We are a growth advisory and capital solutions firm."
            className="mb-9 max-w-[540px]"
            eyebrowClassName="type-eyebrow mb-4 text-sm text-muted"
            titleClassName="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl lg:text-4xl"
          />
        </div>
        <div
          ref={cardsReveal.ref}
          className="grid grid-cols-1 gap-3 md:grid-cols-12 md:gap-x-1.5 md:gap-y-1.5"
        >
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[service.id] ?? TrendingUp;
            const placement =
              service.id === 'growth-advisory'
                ? 'md:col-start-1 md:row-start-1 md:col-span-6'
                : service.id === 'digital-advisory'
                  ? 'md:col-start-7 md:row-start-1 md:col-span-6'
                  : 'md:col-start-5 md:row-start-2 md:col-span-8';

            return (
              <article
                key={service.id}
                style={{ transitionDelay: `${index * 90}ms` }}
                className={`group flex min-h-[236px] flex-col bg-surface p-5 sm:p-8 ${placement} motion-safe:transition-[opacity,transform,filter,box-shadow] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  cardsReveal.visible
                    ? 'translate-y-0 opacity-100 blur-0'
                    : 'translate-y-6 opacity-0 blur-sm'
                } hover:shadow-md motion-safe:hover:-translate-y-1`}
              >
                <IconBox
                  variant="neutral"
                  size="lg"
                  className="mb-auto rounded-sm bg-white text-secondary transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
                >
                  <Icon size={22} strokeWidth={1.8} />
                </IconBox>
                <div className="mt-8">
                  <h3 className="font-display text-xl font-semibold leading-snug tracking-tight sm:text-2xl lg:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 max-w-[620px] text-sm leading-relaxed text-secondaryText sm:text-base lg:text-sm">
                    {service.description}
                  </p>
                </div>
              </article>
            );
          })}
          <article
            style={{ transitionDelay: `${SERVICES.length * 90}ms` }}
            className={`group relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-background-dark p-5 text-white md:col-start-1 md:row-start-2 md:col-span-4 md:min-h-[236px] sm:p-8 motion-safe:transition-[opacity,transform,filter,box-shadow] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
              cardsReveal.visible
                ? 'translate-y-0 opacity-100 blur-0'
                : 'translate-y-6 opacity-0 blur-sm'
            } hover:shadow-md motion-safe:hover:-translate-y-1`}
          >
            <img
              src="/images/what-we-offer.jpg"
              alt=""
              aria-hidden="true"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
            <h3 className="relative max-w-[280px] font-display text-xl font-medium uppercase leading-tight sm:text-2xl">
              Built around
              <br />
              follow-through.
            </h3>
            <a
              href="#contact"
              className="group/link relative inline-flex w-fit items-center gap-2 rounded-none bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              Let&apos;s connect
              <ArrowRight
                size={18}
                className="transition-transform duration-200 group-hover/link:translate-x-1"
              />
            </a>
          </article>
        </div>
      </Container>
    </Section>
  );
};
