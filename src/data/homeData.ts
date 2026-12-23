/**
 * File: src/data/homeData.ts
 * Purpose: Defines structured presentation data for homepage content.
 * Used by: homepage sections.
 * Notes: Includes public partner logo paths.
 */
import type { ClientLogo, InsightArticle, SectorItem, ServiceItem } from '@/types';

export const TRUSTED_CLIENTS: ClientLogo[] = [
  { id: 'sapphire-credit', name: 'SapphireCredit', logo: '/patners/SappireCredit.svg' },
  { id: 'vale', name: 'Vale', logo: '/patners/Vale.svg' },
  { id: 'sycamore', name: 'Sycamore', logo: '/patners/Sycamore.svg' },
  { id: 'creditpro', name: 'CreditPRO', logo: '/patners/CreditPro.svg' },
  { id: 'mindas', name: 'Mindas', logo: '/patners/Mindas.svg' },
  { id: 'chronos-investments', name: 'Chronos Investments', logo: '/patners/Chronos.svg' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'growth-advisory',
    icon: 'globe',
    title: 'Growth advisory',
    description:
      'We help management teams identify the opportunities that matter most and turn them into a practical growth plan with clear priorities, resources, timelines and measures of success. We then strengthen the processes, financial systems behind the plan.',
  },
  {
    id: 'digital-advisory',
    icon: 'box',
    title: 'Digital advisory',
    description:
      'Manual work & inefficient tools slow growing businesses down. We set a digital strategy that targets where time and money are lost, then help you implement it: choosing or building the right products and tools, and getting your team to use them',
  },
  {
    id: 'capital-solutions',
    icon: 'banknote',
    title: 'Capital solutions',
    description:
      'We prepare businesses for capital by refining the investment case, strengthening financial information and defining the funding requirement, then support the raise. For investors, we introduce vetted businesses and projects assessed for viability, growth potential and readiness.',
  },
];

export const SECTORS: SectorItem[] = [
  {
    id: 'logistics',
    icon: 'truck',
    title: 'Logistics and mobility',
    description:
      'Expanding fleets and routes while managing rising operating costs, cash flow, and asset financing.',
    image: '/images/logistics.jpeg',
    imageAlt: 'Commercial logistics delivery truck on the road',
  },
  {
    id: 'energy',
    icon: 'fuel',
    title: 'Energy',
    description:
      'Funding capital-intensive projects while managing infrastructure costs, regulatory demands, and market uncertainty.',
    image: '/images/energy.jpeg',
    imageAlt: 'Engineers installing commercial solar energy panels',
  },
  {
    id: 'agribusiness',
    icon: 'sprout',
    title: 'Agribusiness',
    description:
      'Scaling production and processing while managing seasonal cash flow, supply-chain constraints, and working capital.',
    image: '/images/agribusiness.jpeg',
    imageAlt: 'Agricultural grain storage silos at an agribusiness facility',
  },
  {
    id: 'financial-services',
    icon: 'landmark',
    title: 'Financial services',
    description:
      'Supporting financial services businesses with growth strategy, capital planning, and operational structuring.',
    image: '/images/finance.jpeg',
    imageAlt: 'Colleagues reviewing charts and a business report',
  },
];

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'why-bank-funding-stalls-for-growing-smes',
    category: 'Capital Advisory',
    publishedAt: '5 days ago',
    readTime: '5 min read',
    title: 'Why Modular Design Wins for Agri-Brands',
    excerpt:
      'Strong top-line momentum rarely guarantees credit approval when debt service timing clashes with working capital cycles.',
    image: '/images/insights-1.png',
    imageAlt: 'Business leader reviewing financial documents in a modern office',
    author: {
      name: 'Amaka Okafor',
      role: 'Director, Capital Advisory',
    },
    body: [
      'Growing operating companies frequently hit an unexpected wall when approaching commercial lenders for expansion capital. Despite healthy revenue growth and visible customer demand, credit committees often pause or scale back facilities due to misaligned repayment structures.',
      'In real-sector businesses—especially haulage, energy distribution, and agro-processing—cash inflows lag capital outlays by 45 to 90 days. Standard amortising loans that demand fixed monthly principal repayments from month one create artificial liquidity strain.',
      'At Metro Finance Limited, we begin every capital mandate by mapping true cash conversion cycles before engaging lenders. By introducing grace periods, seasonal step-ups, and ring-fenced receivable accounts, operators achieve higher approval certainty without over-collateralising core assets.',
    ],
  },
  {
    slug: 'structuring-fleet-debt-for-logistics-growth',
    category: 'Growth Strategy',
    publishedAt: '13 Oct, 2026',
    readTime: '4 min read',
    title: 'Why Modular Design Wins for Agri-Brands',
    excerpt:
      'How haulage and distribution operators balance asset acquisition tenors with day-to-day maintenance and fuel liquidity.',
    image: '/images/insights-2.png',
    imageAlt: 'Advisory team discussing operational expansion metrics together',
    author: {
      name: 'Alex Johnson',
      role: 'Managing Partner',
    },
    body: [
      'Expanding a commercial fleet is one of the highest-leverage decisions a logistics operator can make, yet poorly structured equipment debt can quickly erode operating margins.',
      'When vehicle tenors are shorter than the economic payback window of contracted routes, operators end up diverting working capital meant for tyres, preventive maintenance, and driver retention toward debt service.',
      'Matching asset-backed facility tenors to verified contract durations—and separating fleet CapEx from revolving working capital lines—protects fleet uptime and builds a bankable credit track record for future syndications.',
    ],
  },
  {
    slug: 'governance-and-reporting-before-raising-capital',
    category: 'Financial Readiness',
    publishedAt: '09 May, 2026',
    readTime: '6 min read',
    title: 'Why Modular Design Wins for Agri-Brands',
    excerpt:
      'Practical steps founders can take six months ahead of a raise to compress due diligence timelines and improve terms.',
    image: '/images/insights-3.png',
    imageAlt: 'Executives reviewing quarterly performance dashboards in boardroom',
    author: {
      name: 'Tunde Balogun',
      role: 'Principal, Growth Strategy',
    },
    body: [
      'Institutional capital providers evaluate not only historical profitability, but also the reliability and auditability of management reporting.',
      'Companies that separate related-party transactions, reconcile inventory and receivables monthly, and maintain a clean 3-statement forecast consistently close transactions weeks faster than peers with fragmented records.',
      'Investing in disciplined financial governance ahead of a capital raise directly reduces perceived risk—translating into lower pricing spreads and more flexible covenant packages.',
    ],
  },
];
