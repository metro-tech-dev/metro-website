/**
 * File: src/components/ui/Accordion.tsx
 * Purpose: Expandable disclosure list component with accessible aria-expanded state.
 * Used by: Exported from src/components/ui/index.ts for FAQ and collapsible content blocks.
 * Notes: Manages open item id locally; accepts optional defaultOpenId.
 */

import { useState, type FC } from 'react';
import { CaretDown } from '@/components/ui/icons';

export interface AccordionEntry {
  id: string;
  title: string;
  content: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  defaultOpenId?: string;
}

export const Accordion: FC<AccordionProps> = ({ items, defaultOpenId }) => {
  const [openId, setOpenId] = useState(defaultOpenId ?? '');

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? '' : item.id)}
              className="flex w-full items-center justify-between gap-4 py-5 text-left font-display text-base font-semibold"
              aria-expanded={isOpen}
            >
              <span>{item.title}</span>
              <CaretDown
                size={18}
                className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>
            {isOpen && <div className="type-body pb-5 text-secondaryText">{item.content}</div>}
          </div>
        );
      })}
    </div>
  );
};
