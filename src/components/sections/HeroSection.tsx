/**
 * File: src/components/sections/HeroSection.tsx
 * Purpose: Renders the homepage hero and featured imagery.
 * Used by: HomePage.
 * Notes: Uses responsive hero assets.
 */
import type { FC } from 'react';
import { useEffect, useState } from 'react';
import { Container } from '@/components/layout';
import { Button } from '@/components/ui';
import { useReveal } from '@/hooks/useReveal';

const SLIDE_DURATION = 4200;

const HERO_IMAGES = [
  { src: '/hero/logistics.jpeg', label: 'Logistics and mobility' },
  { src: '/hero/energy.jpeg', label: 'Energy' },
  { src: '/hero/agribusiness.jpeg', label: 'Agribusiness' },
  { src: '/hero/finance.jpg', label: 'Financial services' },
];

export const HeroSection: FC = () => {
  const reveal = useReveal<HTMLDivElement>();
  const [activeIndex, setActiveIndex] = useState(0);
  const [reduceMotion, setReduceMotion] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
      : false
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setReduceMotion(preference.matches);
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  // Auto-advance slides. Restarts whenever activeIndex changes so clicking a
  // dot gives the chosen image its full display duration.
  useEffect(() => {
    if (reduceMotion || HERO_IMAGES.length < 2) return;

    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      setActiveIndex((current) => (current + 1) % HERO_IMAGES.length);
    }, SLIDE_DURATION);

    return () => window.clearTimeout(timer);
  }, [activeIndex, reduceMotion]);

  return (
    <section className="group relative flex min-h-[100svh] items-end overflow-hidden bg-background-dark pb-32 pt-28 text-inverse sm:pb-24">
      {HERO_IMAGES.map((image, index) => {
        const isActive = index === activeIndex;

        return (
          <img
            key={image.src}
            src={image.src}
            alt=""
            aria-hidden="true"
            decoding={index === 0 ? 'sync' : 'async'}
            fetchPriority={index === 0 ? 'high' : 'low'}
            loading="eager"
            className={`absolute inset-0 h-full w-full object-cover object-center will-change-[opacity,transform] motion-safe:transition-[opacity,transform] motion-safe:duration-[1200ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
            }`}
          />
        );
      })}
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-black/25 to-black/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/10" />

      <Container className="relative z-base w-full">
        <div
          ref={reveal.ref}
          className={`motion-safe:transition-[opacity,transform,filter] motion-safe:duration-1000 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            reveal.visible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-8 opacity-0 blur-sm'
          }`}
        >
          <h1
            aria-label="Clarity to grow. Structure to execute."
            className="max-w-[1040px] font-display text-[clamp(2rem,8vw,3rem)] font-normal uppercase leading-[0.98] tracking-[-0.045em] sm:text-[clamp(3.5rem,6.1vw,5rem)]"
          >
            <span className="block motion-safe:animate-enter-up">Clarity to grow.</span>
            <span
              style={{ animationDelay: '140ms', animationFillMode: 'both' }}
              className="mt-1 block text-white/60 motion-safe:animate-enter-up"
            >
              Structure to execute.
            </span>
          </h1>
        </div>
      </Container>

      {HERO_IMAGES.length > 1 && (
        <div
          role="group"
          aria-label="Choose a hero image"
          className="absolute bottom-7 left-5 z-base flex items-center gap-2 sm:bottom-10 sm:left-10"
        >
          {HERO_IMAGES.map((image, index) => {
            const isActive = index === activeIndex;
            return (
              <Button
                unstyled
                key={image.src}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show ${image.label}`}
                aria-pressed={isActive}
                className={`h-2 rounded-full transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white ${
                  isActive ? 'w-8 bg-white' : 'w-2 bg-white/50 hover:bg-white/80'
                }`}
              />
            );
          })}
        </div>
      )}

      <a
        href="#trusted-by"
        className="group/scroll absolute bottom-7 right-5 z-base inline-flex flex-col items-center gap-1.5 text-sm font-normal leading-4 text-white transition-colors hover:text-white/75 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:bottom-10 sm:right-10 sm:gap-2 sm:text-base sm:leading-[18px]"
      >
        <span className="grid h-11 w-11 place-items-center rounded-full border-2 border-white transition-transform duration-300 group-hover/scroll:scale-105 sm:h-12 sm:w-12">
          <svg
            viewBox="0 0 24 32"
            className="h-6 w-[18px] motion-safe:animate-bounce sm:h-7 sm:w-5"
            aria-hidden="true"
          >
            <path d="M4 1h16l-8 9zM4 11h16l-8 9zM4 21h16l-8 9z" fill="currentColor" />
          </svg>
        </span>
        <span>Scroll down</span>
      </a>
    </section>
  );
};
