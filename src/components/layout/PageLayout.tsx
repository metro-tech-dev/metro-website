/**
 * File: src/components/layout/PageLayout.tsx
 * Purpose: Composes the shared header, page content, and footer.
 * Used by: route pages.
 * Notes: Provides common site chrome.
 */
import { useState, type FC } from 'react';
import { Outlet } from 'react-router-dom';
import { ScheduleContext } from '@/context/ScheduleContext';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { Modal } from '@/components/ui';
import { ArrowRight, CalendarBlank, EnvelopeSimple } from '@/components/ui/icons';
import { ENV } from '@/config/env';

export const PageLayout: FC = () => {
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const openScheduleModal = () => setScheduleOpen(true);
  return (
    <ScheduleContext.Provider value={{ openScheduleModal }}>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <Modal
        open={scheduleOpen}
        onClose={() => setScheduleOpen(false)}
        title="Schedule a conversation"
        subtitle="Start a conversation with our advisory team."
      >
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="grid h-24 place-items-center bg-secondary text-primary">
            <div className="grid h-12 w-12 place-items-center rounded-full bg-white/10 ring-1 ring-white/15">
              <CalendarBlank size={24} />
            </div>
          </div>
          <div className="p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-secondaryText">
              Share your goals and the support you need. Our team will respond within one business
              day.
            </p>
            <a
              href={`mailto:${ENV.contactEmail}?subject=${encodeURIComponent('Schedule a conversation with Metro Finance')}`}
              className="mt-5 inline-flex h-12 w-full items-center justify-between rounded-md bg-primary px-4 text-sm font-semibold text-white transition-colors hover:bg-primary-dark"
            >
              <span className="flex items-center gap-2">
                <EnvelopeSimple size={19} /> Email our team
              </span>
              <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </Modal>
    </ScheduleContext.Provider>
  );
};
