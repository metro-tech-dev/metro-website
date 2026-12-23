/**
 * File: src/config/navigation.ts
 * Purpose: Defines the shared site navigation links.
 * Used by: Navbar and Footer.
 * Notes: Keep route labels and hrefs synchronized.
 */
import type { NavItem } from '@/types';

export const PRIMARY_NAV_ITEMS: NavItem[] = [
  { label: 'About Us', href: '/#services' },
  { label: 'Sectors', href: '/#sectors' },
  { label: 'Impact', href: '/#impact' },
  { label: 'Insights', href: '/insights', isRoute: true },
];

export const FOOTER_COMPANY_LINKS: NavItem[] = [
  { label: 'About Us', href: '/#services' },
  { label: 'Sectors', href: '/#sectors' },
  { label: 'Impact', href: '/#impact' },
  { label: 'Insights', href: '/#insights' },
];
