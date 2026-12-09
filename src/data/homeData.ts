import type {
  ClientLogo,
  ImpactMetric,
  InsightArticle,
  SectorItem,
  ServiceItem,
  TeamMember,
} from '@/types';

export const TRUSTED_CLIENTS: ClientLogo[] = [
  { id: 'sapphire-credit', name: 'SapphireCredit' },
  { id: 'vale', name: 'Vale' },
  { id: 'sycamore', name: 'Sycamore' },
  { id: 'creditpro', name: 'CreditPRO' },
  { id: 'mindas', name: 'Mindas' },
  { id: 'chronos-investments', name: 'Chronos Investments' },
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
    image: '/images/sectors-1.png',
    imageAlt: 'Stacked intermodal shipping containers at a commercial freight port',
  },
  {
    id: 'energy',
    icon: 'fuel',
    title: 'Energy',
    description:
      'Funding capital-intensive projects while managing infrastructure costs, regulatory demands, and market uncertainty.',
    image: '/images/sectors-2.png',
    imageAlt: 'Commercial stainless fuel tanker truck parked at an energy distribution depot',
  },
  {
    id: 'agriculture',
    icon: 'sprout',
    title: 'Agribusiness',
    description:
      'Scaling production and processing while managing seasonal cash flow, supply-chain constraints, and working capital.',
    image: '/images/sectors-3.png',
    imageAlt: 'Commercial yellow and green agricultural harvester operating in farmland',
  },
  {
    id: 'manufacturing',
    icon: 'factory',
    title: 'Financial services',
    description:
      'Supporting financial services businesses with growth strategy, capital planning, and operational structuring.',
    image: '/images/sectors-4.png',
    imageAlt: 'Worker handling coils of metal at a manufacturing and trade facility',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'clients-served',
    icon: 'users',
    label: 'Client portfolio',
    value: '+13',
  },
  {
    id: 'capital-raised',
    icon: 'coins',
    label: 'Deals in 2026',
    value: '₦XX Billion',
  },
  {
    id: 'active-sectors',
    icon: 'layers',
    label: 'Active sectors',
    value: '03',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'alex-johnson',
    name: 'Alex Johnson',
    role: 'Managing Partner',
    bio: 'Leads corporate growth advisory and structured capital mandates, bringing over 14 years of investment banking and real-sector credit experience.',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Portrait of Alex Johnson, Managing Partner at Metro Finance Limited',
  },
  {
    id: 'amaka-okafor',
    name: 'Amaka Okafor',
    role: 'Director, Capital Advisory',
    bio: 'Heads debt capital markets and syndicated facility structuring for mid-market logistics, energy, and industrial borrowers.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Portrait of Amaka Okafor, Director of Capital Advisory',
  },
  {
    id: 'tunde-balogun',
    name: 'Tunde Balogun',
    role: 'Principal, Growth Strategy',
    bio: 'Partners with founder-led operators to strengthen unit economics, treasury controls, and expansion readiness prior to capital raises.',
    image:
      'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Portrait of Tunde Balogun, Principal of Growth Strategy',
  },
  {
    id: 'zainab-ibrahim',
    name: 'Zainab Ibrahim',
    role: 'Head of Credit Structuring',
    bio: 'Designs asset-backed lending structures, collateral frameworks, and risk-mitigated repayment schedules matched to cash conversion cycles.',
    image:
      'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Portrait of Zainab Ibrahim, Head of Credit Structuring',
  },
  {
    id: 'chidi-nwosu',
    name: 'Chidi Nwosu',
    role: 'Vice President, Transactions',
    bio: 'Manages lender due diligence, financial modelling, and transaction execution across agribusiness and manufacturing clients.',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Portrait of Chidi Nwosu, Vice President of Transactions',
  },
  {
    id: 'kofi-mensah',
    name: 'Kofi Mensah',
    role: 'Senior Associate, Portfolio',
    bio: 'Supports post-close financial reporting, covenant monitoring, and ongoing treasury advisory for portfolio partners.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80',
    imageAlt: 'Portrait of Kofi Mensah, Senior Associate',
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
    image:
      '/images/insights-1.png',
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
    image:
      '/images/insights-2.png',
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
    image:
      '/images/insights-3.png',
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
