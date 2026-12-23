/**
 * File: src/components/ui/LoadingSpinner.tsx
 * Purpose: Accessible circular loading indicator using CSS border animation.
 * Used by: Button loading state and async views.
 * Notes: Announces loading status via role="status" and aria-label.
 */

import type { FC } from 'react';

export interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const SPINNER_SIZES: Record<NonNullable<LoadingSpinnerProps['size']>, string> = {
  sm: 'h-4 w-4',
  md: 'h-6 w-6',
  lg: 'h-9 w-9',
};

export const LoadingSpinner: FC<LoadingSpinnerProps> = ({ size = 'md', label = 'Loading' }) => (
  <span
    role="status"
    aria-label={label}
    className={`inline-block animate-spin rounded-full border-2 border-current border-r-transparent ${SPINNER_SIZES[size]}`}
  />
);
