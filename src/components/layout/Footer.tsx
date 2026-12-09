import type { FC } from 'react';
import { Link } from 'react-router-dom';
import { FOOTER_COMPANY_LINKS } from '@/config/navigation';
import { Container } from './Container';

export const Footer: FC = () => (
  <footer className="relative overflow-hidden bg-[#101111] px-0 pb-5 pt-12 text-white sm:pt-14">
    <Container className="relative z-base">
      <div className="grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-[1.3fr_0.7fr_0.8fr]">
        <div className="col-span-2 lg:col-span-1">
          <Link to="/" className="mb-5 inline-flex" aria-label="Metro Finance home">
            <img src="/favicon.svg" />
          </Link>
          <h2 className="font-display text-lg font-semibold">Ready to grow with Metro?</h2>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/55">
            Metro financial partners is an emerging corporate advisory and capital solutions firm.
          </p>
          <a
            href="#contact"
            className="mt-5 flex items-center justify-between bg-primary px-3 py-3 text-xs font-semibold text-white hover:bg-primary-dark sm:inline-flex sm:justify-start"
          >
            Talk to Metro <span className="ml-2" aria-hidden="true">→</span>
          </a>
        </div>
        <div>
          <p className="mb-4 text-xs font-medium text-white/45">
            Company
          </p>
          <nav className="flex flex-col gap-3">
            {FOOTER_COMPANY_LINKS.map((item) =>
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="text-xs text-white/75 hover:text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-xs text-white/75 hover:text-primary"
                >
                  {item.label}
                </a>
              ),
            )}
          </nav>
        </div>
        <div>
          <p className="mb-4 text-xs font-medium text-white/45">
            Contact us
          </p>
          <address className="not-italic text-xs leading-relaxed text-white/75">
            <a href="tel:+2348104771315" className="hover:text-primary">
              +234 810 477 1315
            </a>
            <br />
            <a href="mailto:info@metrofinancial.co" className="hover:text-primary">
              info@metrofinancial.co
            </a>
            <br />
            Block 94, Plot 5, The Providence Street, Lekki Phase 1
          </address>
          <div className="mt-5 flex gap-3">
            <a href="https://www.linkedin.com" aria-label="LinkedIn" className="grid h-6 w-6 place-items-center rounded-full border border-white/40 text-[9px] font-bold text-white/75 hover:text-primary">
              in
            </a>
            <a href="https://www.instagram.com" aria-label="Instagram" className="grid h-6 w-6 place-items-center rounded-full border border-white/40 text-[9px] font-bold text-white/75 hover:text-primary">
              ig
            </a>
            <a href="https://www.twitter.com" aria-label="Twitter" className="grid h-6 w-6 place-items-center rounded-full border border-white/40 text-[9px] font-bold text-white/75 hover:text-primary">
              x
            </a>
          </div>
        </div>
      </div>
      <div className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-3xl text-[9px] leading-relaxed text-white/40">
          Disclaimer: All information provided on this website is for general informational purposes
          only and does not constitute financial, investment, legal, or professional advice.
          Engagements are subject to applicable terms and conditions.
        </p>
        <div className="flex shrink-0 gap-4">
          <a href="https://www.linkedin.com" aria-label="LinkedIn" className="grid h-7 w-7 place-items-center rounded-sm bg-white text-xs font-bold text-[#101111]">in</a>
          <a href="https://www.whatsapp.com" aria-label="WhatsApp" className="grid h-7 w-7 place-items-center rounded-full border border-white text-xs font-bold text-white">w</a>
          <a href="https://www.instagram.com" aria-label="Instagram" className="grid h-7 w-7 place-items-center rounded-md border border-white text-xs font-bold text-white">◎</a>
        </div>
      </div>
    </Container>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-16 left-0 select-none whitespace-nowrap font-display text-[clamp(7rem,24vw,22rem)] font-bold leading-[0.7] tracking-tighter text-transparent opacity-20 [-webkit-text-stroke:1px_#545a57]"
    >
      metro
    </div>
    <p className="relative z-base mt-20 bg-[#292929] px-4 py-4 text-center text-[9px] text-white/45">
      © {new Date().getFullYear()} Metro Financial Partners. All rights reserved.
    </p>
  </footer>
);
