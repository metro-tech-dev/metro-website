/**
 * File: src/types/index.ts
 * Purpose: Defines shared application data and component types.
 * Used by: data, hooks, and components.
 * Notes: Keep cross-feature interfaces centralized.
 */
export type IconName =
  | 'globe'
  | 'box'
  | 'banknote'
  | 'trending-up'
  | 'landmark'
  | 'briefcase'
  | 'truck'
  | 'fuel'
  | 'sprout'
  | 'factory'
  | 'users'
  | 'coins'
  | 'layers'
  | 'quote';

export interface NavItem {
  label: string;
  href: string;
  isRoute?: boolean;
}

export interface ClientLogo {
  id: string;
  name: string;
  logo: string;
}

export interface ServiceItem {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface SectorItem {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ImpactMetric {
  id: string;
  icon: IconName;
  label: string;
  value: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
  imageAlt: string;
  linkedinUrl?: string;
}

export interface InsightArticle {
  slug: string;
  category: string;
  publishedAt: string;
  readTime: string;
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: {
    name: string;
    role: string;
  };
  body: string[];
}

export interface InquiryFormData {
  firstName: string;
  lastName: string;
  company: string;
  industry: string;
  email: string;
  phone: string;
  serviceInterest: string;
  message: string;
}
