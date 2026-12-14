import type { FC } from 'react';
import { ArrowDown } from '@/components/ui/icons';
import { Container } from '@/components/layout';
import { useReveal } from '@/hooks/useReveal';

export const HeroSection: FC = () => {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section className="group relative flex min-h-[100svh] items-end overflow-hidden bg-secondary pb-28 pt-28 text-inverse sm:pb-32">
      <img
        src="/images/hero-1.png"
        alt="Commercial vehicles prepared for fleet operations"
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-[1400ms] ease-out motion-safe:group-hover:scale-[1.02]"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/45 via-black/25 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-black/10" />
      <Container className="relative z-base w-full">
        <div
          ref={reveal.ref}
          className={`motion-safe:transition-[opacity,transform,filter] motion-safe:duration-1000 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            reveal.visible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-8 opacity-0 blur-sm'
          }`}
        >
          <h1
            aria-label="Clarity to grow. Structure to execute."
            className="max-w-[1040px] font-display text-[clamp(2rem,8vw,3rem)] font-medium uppercase leading-[0.98] tracking-[-0.045em] sm:text-[clamp(3.5rem,6.1vw,5rem)]"
          >
            <span className="block">Clarity to grow.</span>
            <span className="mt-1 block text-white/60">Structure to execute.</span>
          </h1>
        </div>
      </Container>
      <a
        href="#trusted-by"
        className="group/scroll absolute bottom-7 right-5 z-base inline-flex flex-col items-center gap-2 text-xs font-medium text-white transition-colors hover:text-white/75 sm:bottom-10 sm:right-10"
      >
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/80">
          <ArrowDown
            size={17}
            className="motion-safe:animate-bounce"
            aria-hidden="true"
          />
        </span>
        <span>Scroll down</span>
      </a>
    </section>
  );
};