import type { FC } from 'react';
import { useScheduleCall } from '@/context/ScheduleContext';
import {
  ContactSection,
  HeroSection,
  ImpactSection,
  InsightsSection,
  SectorsSection,
  ServicesSection,
  TeamSection,
  TrustedBySection,
} from '@/components/sections';

export const HomePage: FC = () => {
  const openScheduleModal = useScheduleCall();

  return (
    <>
      <HeroSection onScheduleCall={openScheduleModal} />
      <TrustedBySection />
      <ServicesSection onScheduleCall={openScheduleModal} />
      <SectorsSection onScheduleCall={openScheduleModal} />
      <ImpactSection />
      <TeamSection />
      <InsightsSection />
      <ContactSection />
    </>
  );
};
