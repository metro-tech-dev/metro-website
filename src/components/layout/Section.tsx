import type { FC, HTMLAttributes } from 'react';

interface SectionProps extends HTMLAttributes<HTMLElement> {
  variant?: 'white' | 'light' | 'muted' | 'dark';
}

export const Section: FC<SectionProps> = ({ variant = 'white', className = '', ...props }) => {
  const variants = {
    white: 'bg-background text-foreground',
    light: 'bg-surface text-foreground',
    muted: 'bg-background-muted text-foreground',
    dark: 'bg-background-dark text-inverse',
  };
  return <section className={`py-section md:py-section-md lg:py-section-lg ${variants[variant]} ${className}`} {...props} />;
};
