import type { FC, HTMLAttributes } from 'react';

export const Container: FC<HTMLAttributes<HTMLDivElement>> = ({ className = '', ...props }) => (
  <div className={`mx-auto w-full max-w-content px-gutter md:px-gutter-md lg:px-gutter-lg ${className}`} {...props} />
);
