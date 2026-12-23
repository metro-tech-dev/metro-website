/**
 * File: src/components/ui/Button.tsx
 * Purpose: Reusable button primitive supporting variants, sizes, loading, and icon slots.
 * Used by: Pages and components across the app requiring interactive button actions.
 * Notes: Uses complete static Tailwind variant maps so purge keeps every class.
 */

import type { ButtonHTMLAttributes, FC, ReactNode } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  unstyled?: boolean;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const BUTTON_VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-inverse hover:bg-primary-dark',
  secondary: 'bg-secondary text-inverse hover:bg-secondary-light',
  outline: 'border border-border text-foreground hover:border-primary hover:text-primary-text',
  ghost: 'text-foreground hover:bg-surface',
};

const BUTTON_SIZES: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-3 text-sm',
  lg: 'px-6 py-4 text-base',
};

export const Button: FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  unstyled = false,
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  className = '',
  children,
  disabled,
  type = 'button',
  ...props
}) => (
  <button
    type={type}
    className={
      unstyled
        ? className
        : `inline-flex items-center justify-center gap-2 rounded-button font-semibold transition-colors disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text ${BUTTON_VARIANTS[variant]} ${BUTTON_SIZES[size]} ${fullWidth ? 'w-full' : ''} ${className}`
    }
    disabled={disabled || loading}
    aria-busy={loading || undefined}
    {...props}
  >
    {loading ? <LoadingSpinner size="sm" /> : leftIcon}
    {children}
    {!loading && rightIcon}
  </button>
);
