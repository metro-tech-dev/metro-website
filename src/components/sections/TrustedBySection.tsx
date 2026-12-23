/**
 * File: src/components/sections/TrustedBySection.tsx
 * Purpose: Displays partner and client logos.
 * Used by: HomePage.
 * Notes: Logo paths come from homeData.
 */
import type { FC } from 'react';
import { TRUSTED_CLIENTS } from '@/data/homeData';
import { Container } from '@/components/layout';
import { useReveal } from '@/hooks/useReveal';

export const TrustedBySection: FC = () => {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section id="trusted-by" className="bg-white py-10 sm:py-12">
      <Container>
        <div
          ref={reveal.ref}
          className={`motion-safe:transition-[opacity,transform] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
            reveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
          }`}
        >
          <p className="mb-8 text-center text-xs text-muted">
            Trusted by 500+ businesses &amp; clients
          </p>
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-10 gap-y-6 sm:gap-x-12">
            {TRUSTED_CLIENTS.map((client, index) => (
              <div
                key={client.id}
                style={{ transitionDelay: `${index * 60}ms` }}
                className={`flex items-center justify-center transition-[opacity,transform] duration-500 ${
                  reveal.visible ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
                }`}
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  loading="lazy"
                  decoding="async"
                  className="h-7 w-auto max-w-[140px] object-contain opacity-80 grayscale transition-[opacity,filter,transform] duration-300 hover:scale-105 hover:opacity-100 hover:grayscale-0 sm:h-8 sm:max-w-[160px]"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
