/**
 * File: src/components/ui/Badge.tsx
 * Purpose: Small rounded status or category label pill.
 * Used by: InsightsPage, InsightDetailPage, and admin status indicators.
 * Notes: Supports neutral, primary, success, warning, and danger variants.
 */

import type { FC, HTMLAttributes } from 'react';

export type BadgeVariant = 'neutral' | 'primary' | 'success' | 'warning' | 'danger';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

const BADGE_VARIANTS: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-badge text-secondaryText',
  primary: 'bg-primary-subtle text-primary-text',
  success: 'bg-success-bg text-success-text',
  warning: 'bg-warning-bg text-warning',
  danger: 'bg-danger-bg text-danger',
};

export const Badge: FC<BadgeProps> = ({ variant = 'neutral', className = '', ...props }) => (
  <span
    className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${BADGE_VARIANTS[variant]} ${className}`}
    {...props}
  />
);
