import { useState, type FC } from 'react';
import { Outlet } from 'react-router-dom';
import { ScheduleContext } from '@/context/ScheduleContext';
import { Navbar } from './Navbar';
import { MobileNav } from './MobileNav';
import { Footer } from './Footer';
import { Modal } from '@/components/ui';

export const PageLayout: FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const openScheduleModal = () => setScheduleOpen(true);
  return (
    <ScheduleContext.Provider value={{ openScheduleModal }}>
      <Navbar onMenu={() => setMenuOpen(true)} onScheduleCall={openScheduleModal} />
      <MobileNav open={menuOpen} onClose={() => setMenuOpen(false)} />
      <main><Outlet /></main>
      <Footer />
      <Modal open={scheduleOpen} onClose={() => setScheduleOpen(false)} title="Schedule a conversation" subtitle="Tell us how we can help your business."><p className="type-body text-secondaryText">Our advisory team will respond within one business day.</p><a href="mailto:hello@metrofinance.ng" className="mt-6 inline-flex rounded-button bg-primary px-5 py-3 text-sm font-semibold text-inverse">Email our team</a></Modal>
    </ScheduleContext.Provider>
  );
};
