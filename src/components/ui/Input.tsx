/**
 * File: src/components/ui/Input.tsx
 * Purpose: Shared single-line text input styled with project design tokens.
 * Used by: Form views across the application.
 * Notes: Uses FORM_CONTROL_BASE_CLASS from formStyles.ts for consistent states.
 */

import type { FC, InputHTMLAttributes } from 'react';
import { FORM_CONTROL_BASE_CLASS, FORM_CONTROL_ERROR_CLASS } from './formStyles';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  unstyled?: boolean;
}

export const Input: FC<InputProps> = ({
  hasError = false,
  unstyled = false,
  className = '',
  ...props
}) => (
  <input
    className={
      unstyled
        ? className
        : `h-11 ${FORM_CONTROL_BASE_CLASS} ${hasError ? FORM_CONTROL_ERROR_CLASS : ''} ${className}`
    }
    aria-invalid={hasError || undefined}
    {...props}
  />
);
