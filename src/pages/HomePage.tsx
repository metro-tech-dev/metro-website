import type { FC } from 'react';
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
  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <ServicesSection />
      <SectorsSection />
      <ImpactSection />
      <TeamSection />
      <InsightsSection />
      <ContactSection />
    </>
  );
};
