/**
 * File: src/components/ui/IconBox.tsx
 * Purpose: Consistent container badge for framing icons inside cards and feature blocks.
 * Used by: ServicesSection, ImpactSection, and shared layouts.
 * Notes: Supports primary, neutral, and dark surface variants in sm, md, and lg sizes.
 */

import type { FC, HTMLAttributes } from 'react';

export interface IconBoxProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'primary' | 'neutral' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

const ICON_BOX_VARIANTS: Record<NonNullable<IconBoxProps['variant']>, string> = {
  primary: 'bg-primary text-inverse',
  neutral: 'bg-surface-subtle text-foreground',
  dark: 'bg-surface-dark text-primary',
};

const ICON_BOX_SIZES: Record<NonNullable<IconBoxProps['size']>, string> = {
  sm: 'h-8 w-8',
  md: 'h-10 w-10',
  lg: 'h-12 w-12',
};

export const IconBox: FC<IconBoxProps> = ({
  variant = 'neutral',
  size = 'md',
  className = '',
  ...props
}) => (
  <div
    className={`grid shrink-0 place-items-center rounded-full ${ICON_BOX_VARIANTS[variant]} ${ICON_BOX_SIZES[size]} ${className}`}
    {...props}
  />
);
