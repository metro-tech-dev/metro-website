import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { Container } from '@/components/layout';

export const HeroSection: FC<{ onScheduleCall: () => void }> = ({ onScheduleCall }) => (
  <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-secondary pb-24 pt-28 text-inverse sm:pb-28 lg:pb-32">
    <img
      src="/images/Hero.png"
      alt="Commercial vehicles prepared for fleet operations"
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/30" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-black/15" />
    <Container className="relative z-base w-full">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
        <div>
          <p className="type-eyebrow text-[0.6875rem] font-medium text-white/90">
            Growth advisory &amp; capital solutions
          </p>
          <h1 className="mt-5 max-w-[560px] font-display text-[1.875rem] font-medium uppercase leading-[1.2] tracking-tight sm:text-[2.25rem] lg:text-[2.5rem]">
            Clarity to grow.
            <br />
            Structure to execute.
          </h1>
        </div>
        <div className="max-w-[430px] lg:justify-self-end">
          <p className="type-body text-white/90 sm:text-sm">
            We help growth-stage businesses make better decisions, prepare for investment, and
            execute with confidence.
          </p>
          <Button
            className="mt-7 h-11 rounded-none bg-primary px-4 text-sm text-white transition-colors duration-200 hover:bg-primary-dark"
            rightIcon={<ArrowRight size={15} />}
            onClick={onScheduleCall}
          >
            Talk to Metro
          </Button>
        </div>
      </div>
    </Container>
  </section>
);
