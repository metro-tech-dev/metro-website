import type { FC, TextareaHTMLAttributes } from 'react';
const tw={
  "field":"[display:flex] [flex-direction:column] [gap:var(--space-2)] [width:100%]",
  "label":"[display:flex] [align-items:center] [justify-content:space-between] [font-size:var(--text-xs)] [font-weight:var(--font-weight-semibold)] [color:var(--color-text-primary)]",
  "required":"[color:var(--color-primary-hover)] [margin-left:var(--space-1)]",
  "control":"[width:100%] [height:44px] [padding:0_var(--space-3)] [border-radius:var(--radius-sm)] [border:var(--border-width-thin)_solid_var(--color-border)] [background-color:var(--color-surface-elevated)] [color:var(--color-text-primary)] [font-size:var(--text-sm)] [transition:border-color_var(--duration-fast)_var(--ease-standard),box-shadow_var(--duration-fast)_var(--ease-standard)] placeholder:[color:var(--color-text-muted)] hover:disabled:[border-color:var(--color-border-strong)] focus:[outline:none] focus:[border-color:var(--color-primary)] focus:[box-shadow:var(--shadow-focus)] disabled:[background-color:var(--color-disabled-bg)] disabled:[color:var(--color-disabled-text)] disabled:[cursor:not-allowed]",
  "controlInvalid":"[border-color:var(--color-error)]",
  "textarea":"[height:auto] [min-height:108px] [padding:var(--space-3)] [resize:vertical] [line-height:var(--leading-normal)]",
  "selectWrapper":"[position:relative]",
  "select":"[appearance:none] [padding-right:var(--space-8)] [cursor:pointer]",
  "selectChevron":"[position:absolute] [right:var(--space-3)] [top:50%] [transform:translateY(-50%)] [pointer-events:none] [color:var(--color-text-muted)]",
  "error":"[font-size:var(--text-xs)] [color:var(--color-error)]",
} as const;
interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  hasError?: boolean;
}

export const Textarea: FC<TextareaProps> = ({ hasError = false, className = '', ...props }) => (
  <textarea
    className={`${tw.control} ${tw.textarea} ${hasError ? tw.controlInvalid : ''} ${className}`}
    aria-invalid={hasError || undefined}
    {...props}
  />
);
