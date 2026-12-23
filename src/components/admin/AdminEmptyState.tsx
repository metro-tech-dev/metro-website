/**
 * File: src/components/admin/AdminEmptyState.tsx
 * Purpose: Renders an icon, title, and message for empty admin views.
 * Used by: src/pages/AdminPage.tsx.
 * Notes: Presentation only.
 */
import type { ReactNode } from 'react';

export function AdminEmptyState({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="grid min-h-64 place-items-center p-8 text-center">
      <div>
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-surface text-secondaryText">
          {icon}
        </span>
        <h2 className="mt-4 font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-secondaryText">{description}</p>
      </div>
    </div>
  );
}
