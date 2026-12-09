import type { FC } from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { Container } from '@/components/layout';

export const HeroSection: FC<{ onScheduleCall: () => void }> = ({ onScheduleCall }) => (
  <section className="relative flex min-h-[100svh] items-end overflow-hidden bg-secondary pb-16 pt-28 text-inverse sm:items-center sm:pb-20 sm:pt-20">
    <img
      src="/images/Hero.png"
      alt="Commercial vehicles prepared for fleet operations"
      className="absolute inset-0 h-full w-full object-cover object-center"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/40 to-black/35" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15" />
    <Container className="relative z-base w-full">
      <p className="type-eyebrow text-white/90">Growth advisory &amp; capital solutions</p>
      <div className="mt-5 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-16">
        <h1 className="max-w-[680px] font-display text-[2rem] font-medium uppercase leading-[1.08] tracking-tight sm:text-[2.5rem] lg:text-[3rem]">
          Clarity to grow.
          <br />
          Structure to execute.
        </h1>
        <div className="max-w-[430px] lg:justify-self-end">
          <p className="type-body text-white/90 sm:text-base">
            We help growth-stage businesses make better decisions, prepare for investment, and
            execute with confidence.
          </p>
          <Button
            size="sm"
            className="mt-5 rounded-none bg-primary px-4 py-2 text-white hover:bg-primary-dark"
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
