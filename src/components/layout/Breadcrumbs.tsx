import type { FC } from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem { label: string; to?: string }
export const Breadcrumbs: FC<{ items: BreadcrumbItem[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs font-medium text-muted">
    {items.map((item, index) => <span key={item.label} className="flex items-center gap-2">{item.to ? <Link to={item.to} className="hover:text-primary">{item.label}</Link> : <span className="text-foreground">{item.label}</span>}{index < items.length - 1 && <span>/</span>}</span>)}
  </nav>
);
