export interface ImpactMetricValue {
  id: string;
  icon: 'sparkles' | 'handshake' | 'briefcase';
  label: string;
  target: number;
  prefix?: string;
  suffix?: string;
  minimumDigits?: number;
}

export const IMPACT_METRICS: ImpactMetricValue[] = [
  {
    id: 'clients-served',
    icon: 'sparkles',
    label: 'Client portfolio',
    target: 13,
    prefix: '+',
  },
  {
    id: 'capital-raised',
    icon: 'handshake',
    label: 'Deals in 2026',
    target: 364,
    prefix: '₦',
    suffix: 'B',
  },
  {
    id: 'active-sectors',
    icon: 'briefcase',
    label: 'Active sectors',
    target: 3,
    minimumDigits: 2,
  },
];
