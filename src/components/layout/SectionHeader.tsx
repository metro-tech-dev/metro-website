/**
 * File: src/components/layout/SectionHeader.tsx
 * Purpose: Renders a consistent section title and optional introduction.
 * Used by: homepage sections.
 * Notes: Presentation component.
 */
import type { FC } from 'react';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  copy?: string;
  align?: 'left' | 'center';
  inverse?: boolean;
}

export const SectionHeader: FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  copy,
  align = 'left',
  inverse = false,
}) => (
  <header
    className={`mb-10 md:mb-12 ${align === 'center' ? 'mx-auto max-w-narrow text-center' : 'max-w-narrow'}`}
  >
    {eyebrow && <p className="type-eyebrow mb-3 text-primary">{eyebrow}</p>}
    <h2 className={`type-section-title ${inverse ? 'text-inverse' : 'text-foreground'}`}>
      {title}
    </h2>
    {copy && (
      <p
        className={`type-body-lg mt-5 max-w-standard ${inverse ? 'text-white/75' : 'text-secondaryText'}`}
      >
        {copy}
      </p>
    )}
  </header>
);
