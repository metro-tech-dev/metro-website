/**
 * File: src/components/ui/Textarea.tsx
 * Purpose: Shared multi-line textarea input styled with project design tokens.
 * Used by: Form views across the application.
 * Notes: Replaced broken CSS-variable arbitrary classes with Tailwind theme tokens via formStyles.ts.
 */

import type { FC, TextareaHTMLAttributes } from 'react';
import { FORM_CONTROL_BASE_CLASS, FORM_CONTROL_ERROR_CLASS } from './formStyles';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
  unstyled?: boolean;
}

export const Textarea: FC<TextareaProps> = ({
  hasError = false,
  unstyled = false,
  className = '',
  ...props
}) => (
  <textarea
    className={
      unstyled
        ? className
        : `min-h-28 resize-y py-3 ${FORM_CONTROL_BASE_CLASS} ${hasError ? FORM_CONTROL_ERROR_CLASS : ''} ${className}`
    }
    aria-invalid={hasError || undefined}
    {...props}
  />
);
