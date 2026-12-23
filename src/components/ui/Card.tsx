/**
 * File: src/components/ui/Card.tsx
 * Purpose: Reusable surface card container with default, elevated, and dark variants.
 * Used by: Sections and pages displaying grouped card content.
 * Notes: Styling is token-driven via tailwind.config.ts.
 */

import type { FC, HTMLAttributes } from 'react';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated' | 'dark';
}

const CARD_VARIANTS: Record<NonNullable<CardProps['variant']>, string> = {
  default: 'bg-surface',
  elevated: 'bg-surface-elevated shadow-md',
  dark: 'bg-surface-dark text-inverse',
};

export const Card: FC<CardProps> = ({ variant = 'default', className = '', ...props }) => (
  <div className={`rounded-card ${CARD_VARIANTS[variant]} ${className}`} {...props} />
);
