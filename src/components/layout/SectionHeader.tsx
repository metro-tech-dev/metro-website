/**
 * File: src/components/layout/SectionHeader.tsx
 * Purpose: Renders a consistent section title and optional introduction.
 * Used by: homepage sections.
 * Notes: Presentation component.
 */
import type { FC, ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: ReactNode;
  copy?: ReactNode;
  align?: 'left' | 'center';
  inverse?: boolean;
  className?: string;
  eyebrowClassName?: string;
  titleClassName?: string;
  copyClassName?: string;
}

export const SectionHeader: FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  copy,
  align = 'left',
  inverse = false,
  className,
  eyebrowClassName,
  titleClassName,
  copyClassName,
}) => (
  <header
    className={
      className ??
      `mb-10 md:mb-12 ${align === 'center' ? 'mx-auto max-w-narrow text-center' : 'max-w-narrow'}`
    }
  >
    {eyebrow && <p className={eyebrowClassName ?? 'type-eyebrow mb-3 text-primary'}>{eyebrow}</p>}
    <h2
      className={
        titleClassName ?? `type-section-title ${inverse ? 'text-inverse' : 'text-foreground'}`
      }
    >
      {title}
    </h2>
    {copy && (
      <p
        className={
          copyClassName ??
          `type-body-lg mt-5 max-w-standard ${inverse ? 'text-white/75' : 'text-secondaryText'}`
        }
      >
        {copy}
      </p>
    )}
  </header>
);
