/**
 * File: src/components/ui/FormField.tsx
 * Purpose: Accessible form field wrapper pairing a label, required indicator, control, and error text.
 * Used by: Form sections and modal forms.
 * Notes: Associates label with control via htmlFor.
 */

import type { FC, ReactNode } from 'react';

export interface FormFieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  htmlFor?: string;
}

export const FormField: FC<FormFieldProps> = ({
  label,
  required,
  error,
  children,
  htmlFor,
}) => (
  <div className="flex w-full flex-col gap-2">
    <label
      htmlFor={htmlFor}
      className="flex items-center justify-between text-xs font-semibold text-foreground"
    >
      <span>
        {label}
        {required && (
          <span className="ml-1 text-primary-light" aria-hidden="true">
            *
          </span>
        )}
      </span>
    </label>
    {children}
    {error && (
      <p className="text-xs text-danger" role="alert">
        {error}
      </p>
    )}
  </div>
);
