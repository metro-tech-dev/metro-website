import type { FC } from 'react';
import { Banknote, Box, Globe, ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/homeData';
import { Container, Section } from '@/components/layout';
import { Button, IconBox } from '@/components/ui';

const icons = [Globe, Box, Banknote];

export const ServicesSection: FC<{ onScheduleCall: () => void }> = ({ onScheduleCall }) => (
  <Section id="services" variant="white" className="py-16 md:py-20 lg:py-24">
    <Container>
      <div className="mb-9 max-w-[540px]">
        <p className="type-eyebrow mb-4 text-muted">What we offer</p>
        <h2 className="font-display text-2xl font-medium leading-tight tracking-tight sm:text-3xl">
          We are a growth advisory and capital solutions firm.
        </h2>
      </div>
      <div className="grid gap-1 md:grid-cols-12">
        {SERVICES.slice(0, 2).map((service, index) => {
          const Icon = icons[index] ?? Globe;
          return (
            <article
              key={service.id}
              className="flex min-h-[236px] flex-col bg-surface p-6 sm:p-8 md:col-span-6"
            >
              <IconBox variant="neutral" size="sm" className="mb-auto rounded-sm bg-white text-secondary">
                <Icon size={16} />
              </IconBox>
              <div className="mt-8">
                <h3 className="type-card-title-sm">{service.title}</h3>
                <p className="mt-3 max-w-[560px] text-xs leading-relaxed text-secondaryText">
                  {service.description}
                </p>
              </div>
            </article>
          );
        })}
        <article className="relative flex min-h-[236px] flex-col justify-between overflow-hidden bg-secondary p-6 text-white sm:p-8 md:col-span-4">
          <img
            src="/images/what-we-offer.png"
            alt=""
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-black/10" />
          <h3 className="relative max-w-[280px] font-display text-2xl font-medium uppercase leading-tight">
            Built around
            <br />
            follow-through.
          </h3>
          <Button
            size="sm"
            className="relative w-fit rounded-none bg-primary px-4 py-2 text-white hover:bg-primary-dark"
            rightIcon={<ArrowRight size={14} />}
            onClick={onScheduleCall}
          >
            Talk to Metro
          </Button>
        </article>
        {SERVICES.slice(2).map((service) => (
          <article
            key={service.id}
            className="flex min-h-[236px] flex-col bg-surface p-6 sm:p-8 md:col-span-8"
          >
            <IconBox variant="neutral" size="sm" className="mb-auto rounded-sm bg-white text-secondary">
              <Banknote size={16} />
            </IconBox>
            <div className="mt-8">
              <h3 className="type-card-title-sm">{service.title}</h3>
              <p className="mt-3 max-w-[620px] text-xs leading-relaxed text-secondaryText">
                {service.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </Container>
  </Section>
);
