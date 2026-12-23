/**
 * File: src/components/ui/formStyles.ts
 * Purpose: Centralised Tailwind class strings for shared form controls.
 * Used by: src/components/ui/Input.tsx, src/components/ui/Textarea.tsx, src/components/ui/Dropdown.tsx.
 * Notes: Keeps focus, error, and disabled styling consistent across all form inputs.
 */

export const FORM_CONTROL_BASE_CLASS =
  'w-full rounded-input border border-border bg-surface-elevated px-3 text-sm text-foreground placeholder:text-muted outline-none transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-disabled-bg disabled:text-disabled-text';

export const FORM_CONTROL_ERROR_CLASS = 'border-danger focus:border-danger focus:ring-danger/20';
