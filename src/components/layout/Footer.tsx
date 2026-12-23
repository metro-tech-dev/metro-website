/**
 * File: src/components/layout/Footer.tsx
 * Purpose: Renders site footer navigation and contact information.
 * Used by: PageLayout.
 * Notes: Navigation entries come from shared config.
 */
import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChatCircle, LinkedinLogo } from '@/components/ui/icons';
import { FOOTER_COMPANY_LINKS } from '@/config/navigation';
import { Container } from './Container';
import { useReveal } from '@/hooks/useReveal';
import { ENV } from '@/config/env';

export const Footer: FC = () => {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <footer className="relative overflow-hidden bg-surface-footer-base px-0 pb-0 pt-16 text-white sm:pt-20">
      <div
        ref={reveal.ref}
        className={`motion-safe:transition-[opacity,transform,filter] motion-safe:duration-700 motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${
          reveal.visible ? 'translate-y-0 opacity-100 blur-0' : 'translate-y-6 opacity-0 blur-sm'
        }`}
      >
        <Container className="relative z-base">
          <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[1.5fr_0.4fr_0.8fr] lg:gap-x-16">
            <div className="col-span-2 lg:col-span-1">
              <Link to="/" className="mb-6 inline-flex" aria-label="Metro Finance home">
                <img src="/favicon.svg" alt="" width={42} height={40} />
              </Link>
              <h2 className="font-display text-xl font-semibold">Ready to grow with Metro?</h2>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
                Metro financial partners is an emerging corporate advisory and capital solutions
                firm.
              </p>
              <Link
                to="/#contact"
                className="group mt-5 inline-flex items-center gap-2 bg-primary px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
              >
                Let&apos;s connect
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
            <div>
              <p className="mb-4 text-sm font-medium text-white/40">Company</p>
              <nav className="flex flex-col gap-4" aria-label="Footer company links">
                {FOOTER_COMPANY_LINKS.map((item) =>
                  item.isRoute ? (
                    <Link
                      key={item.label}
                      to={item.href}
                      className="w-fit text-sm text-white/85 transition-colors hover:text-primary"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      key={item.label}
                      href={item.href}
                      className="w-fit text-sm text-white/85 transition-colors hover:text-primary"
                    >
                      {item.label}
                    </a>
                  )
                )}
              </nav>
            </div>
            <div>
              <p className="mb-4 text-sm font-medium text-white/40">Contact us</p>
              <address className="not-italic text-sm leading-relaxed text-white/85">
                <a
                  href={`tel:${ENV.contactPhone.replaceAll(' ', '')}`}
                  className="transition-colors hover:text-primary"
                >
                  {ENV.contactPhone}
                </a>
                <br />
                <a
                  href={`mailto:${ENV.contactEmail}`}
                  className="transition-colors hover:text-primary"
                >
                  {ENV.contactEmail}
                </a>
                <br />
                {ENV.officeAddress}
              </address>
            </div>
          </div>
          <div className="mt-20 flex flex-col gap-8 pb-16 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[470px] text-sm leading-relaxed text-white/55">
              Disclaimer: All information provided on this website is for general informational
              purposes only and does not constitute financial, investment, legal, or professional
              advice. Engagements are subject to applicable terms and conditions.
            </p>
            <div className="flex shrink-0 items-center gap-6">
              <a
                href="https://www.linkedin.com"
                aria-label="LinkedIn"
                className="text-white transition-transform duration-200 hover:-translate-y-1 hover:text-primary"
              >
                <LinkedinLogo className="h-[26px] w-[26px]" />
              </a>
              <a
                href="https://www.whatsapp.com"
                aria-label="WhatsApp"
                className="text-white transition-transform duration-200 hover:-translate-y-1 hover:text-primary"
              >
                <ChatCircle size={26} />
              </a>
              <a
                href="https://www.instagram.com"
                aria-label="Instagram"
                className="text-white transition-transform duration-200 hover:-translate-y-1 hover:text-primary"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-[26px] w-[26px] fill-none stroke-current stroke-2"
                >
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="18" cy="6" r="0.8" className="fill-current stroke-none" />
                </svg>
              </a>
            </div>
          </div>
        </Container>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none mt-12 flex h-[clamp(5rem,15vw,13rem)] w-full select-none items-end justify-center overflow-hidden"
      >
        <span className="whitespace-nowrap font-display text-[clamp(9rem,38vw,40rem)] font-bold leading-[0.68] tracking-[-0.075em] text-transparent opacity-50 [-webkit-text-stroke:1px_theme(colors.footer-stroke)]">
          metro
        </span>
      </div>
      <p className="relative z-base bg-surface-footer-bar px-4 py-5 text-center text-xs text-white/55">
        © {new Date().getFullYear()} Metro Financial Partners. All rights reserved.
      </p>
    </footer>
  );
};
