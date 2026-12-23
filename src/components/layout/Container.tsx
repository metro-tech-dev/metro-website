/**
 * File: src/components/layout/Container.tsx
 * Purpose: Provides the shared responsive content width and horizontal padding.
 * Used by: layout and section components.
 * Notes: Accepts standard div props.
 */
import type { FC, HTMLAttributes } from 'react';

export const Container: FC<HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => (
  <div
    className={`mx-auto w-full max-w-content px-gutter md:px-gutter-md lg:px-gutter-lg ${className}`}
    {...props}
  />
);
