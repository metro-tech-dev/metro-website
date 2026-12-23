/**
 * File: src/pages/HomePage.tsx
 * Purpose: Composes homepage sections in display order.
 * Used by: application route table.
 * Notes: Section order defines the homepage experience.
 */
import type { FC } from 'react';
import {
  ContactSection,
  HeroSection,
  ImpactSection,
  InsightsSection,
  SectorsSection,
  ServicesSection,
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
      <InsightsSection />
      <ContactSection />
    </>
  );
};
