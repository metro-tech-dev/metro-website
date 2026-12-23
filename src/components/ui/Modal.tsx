/**
 * File: src/components/ui/Modal.tsx
 * Purpose: Implements the shared accessible modal dialog.
 * Used by: admin pages.
 * Notes: Locks body scrolling while open.
 */
import { useEffect, useId, type FC, type ReactNode } from 'react';
import { X } from '@/components/ui/icons';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
const tw = {
  backdrop:
    'fixed inset-0 z-modal flex items-center justify-center p-4 bg-secondary/75 backdrop-blur-md motion-safe:animate-fade-in',
  dialog:
    'relative w-full max-w-[560px] max-h-[90vh] overflow-y-auto rounded-xl border border-white/10 bg-white p-6 shadow-modal motion-safe:animate-enter-up sm:p-8',
  header: 'mb-6 flex items-start justify-between gap-4',
  subtitle: 'mt-2 max-w-md text-sm leading-relaxed text-secondaryText',
  closeButton:
    'grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-surface text-secondaryText transition-colors hover:border-secondary/30 hover:bg-secondary hover:text-white',
} as const;
interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: ReactNode;
}

/**
 * Accessible dialog modal with Escape key and backdrop dismissal.
 */
export const Modal: FC<ModalProps> = ({ open, onClose, title, subtitle, children }) => {
  const titleId = useId();
  useBodyScrollLock(open);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className={tw.backdrop}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className={tw.dialog} role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <div className={tw.header}>
          <div>
            <h2 id={titleId} className="type-card-title">
              {title}
            </h2>
            {subtitle && <p className={`type-body ${tw.subtitle}`}>{subtitle}</p>}
          </div>
          <button
            type="button"
            className={tw.closeButton}
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
