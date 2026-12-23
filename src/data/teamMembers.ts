/**
 * File: src/data/teamMembers.ts
 * Purpose: Defines team member profile content.
 * Used by: TeamSection.
 * Notes: Image paths reference public assets.
 */
import type { TeamMember } from '@/types';

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'alex-johnson',
    name: 'Alex Johnson',
    role: 'Managing Partner',
    bio: 'Leads corporate growth advisory and structured capital mandates, bringing over 14 years of investment banking and real-sector credit experience.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Portrait of Alex Johnson, Managing Partner at Metro Finance Limited',
  },
  {
    id: 'amaka-okafor',
    name: 'Amaka Okafor',
    role: 'Director, Capital Advisory',
    bio: 'Heads debt capital markets and syndicated facility structuring for mid-market logistics, energy, and industrial borrowers.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Portrait of Amaka Okafor, Director of Capital Advisory',
  },
  {
    id: 'tunde-balogun',
    name: 'Tunde Balogun',
    role: 'Principal, Growth Strategy',
    bio: 'Partners with founder-led operators to strengthen unit economics, treasury controls, and expansion readiness prior to capital raises.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Portrait of Tunde Balogun, Principal of Growth Strategy',
  },
  {
    id: 'zainab-ibrahim',
    name: 'Zainab Ibrahim',
    role: 'Head of Credit Structuring',
    bio: 'Designs asset-backed lending structures, collateral frameworks, and risk-mitigated repayment schedules matched to cash conversion cycles.',
    image:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Portrait of Zainab Ibrahim, Head of Credit Structuring',
  },
  {
    id: 'chidi-nwosu',
    name: 'Chidi Nwosu',
    role: 'Vice President, Transactions',
    bio: 'Manages lender due diligence, financial modelling, and transaction execution across agribusiness and manufacturing clients.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Portrait of Chidi Nwosu, Vice President of Transactions',
  },
  {
    id: 'kofi-mensah',
    name: 'Kofi Mensah',
    role: 'Senior Associate, Portfolio',
    bio: 'Supports post-close financial reporting, covenant monitoring, and ongoing treasury advisory for portfolio partners.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Portrait of Kofi Mensah, Senior Associate',
  },
];
