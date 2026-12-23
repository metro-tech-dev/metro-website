/**
 * File: src/components/ui/index.ts
 * Purpose: Barrel export for shared UI primitive components.
 * Used by: Layout components, sections, and pages importing from '@/components/ui'.
 * Notes: Select.tsx was merged into Dropdown.tsx to maintain a single select/dropdown primitive.
 */

export { Accordion, type AccordionEntry } from './Accordion';
export { Badge } from './Badge';
export { Button, type ButtonProps, type ButtonSize, type ButtonVariant } from './Button';
export { Card, type CardProps } from './Card';
export { Dropdown, type DropdownOption } from './Dropdown';
export { FormField } from './FormField';
export { IconBox } from './IconBox';
export { Input, type InputProps } from './Input';
export { LoadingSpinner } from './LoadingSpinner';
export { Modal } from './Modal';
export { Textarea, type TextareaProps } from './Textarea';
