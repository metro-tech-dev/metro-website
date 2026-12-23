/**
 * File: src/data/impactMetrics.ts
 * Purpose: Defines metrics shown in the impact section.
 * Used by: ImpactSection.
 * Notes: Stores presentation data.
 */
export interface ImpactMetricValue {
  id: string;
  icon: 'users' | 'handshake' | 'layers';
  label: string;
  target: number;
  prefix?: string;
  suffix?: string;
  minimumDigits?: number;
}

export const IMPACT_METRICS: ImpactMetricValue[] = [
  {
    id: 'clients-served',
    icon: 'users',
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
    icon: 'layers',
    label: 'Active sectors',
    target: 3,
    minimumDigits: 2,
  },
];
