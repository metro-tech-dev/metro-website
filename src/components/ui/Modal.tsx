import { useEffect, useId, type FC, type ReactNode } from 'react';
import { Cross } from '@/components/ui/icons';
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock';
const tw={
  "backdrop":"[position:fixed] [inset:0] [z-index:var(--z-modal)] [display:flex] [align-items:center] [justify-content:center] [padding:var(--space-4)] [background-color:var(--overlay-modal)] [backdrop-filter:blur(4px)] animate-fade-in",
  "dialog":"[position:relative] [width:100%] [max-width:580px] [max-height:90vh] [overflow-y:auto] [background-color:var(--color-surface-elevated)] [border-radius:var(--radius-md)] [padding:var(--space-6)] [box-shadow:var(--shadow-lg)] animate-slide-up md:[padding:var(--space-8)]",
  "header":"[display:flex] [align-items:flex-start] [justify-content:space-between] [gap:var(--space-4)] [margin-bottom:var(--space-6)]",
  "subtitle":"[margin-top:var(--space-1)] [color:var(--color-text-secondary)]",
  "closeButton":"[display:inline-flex] [align-items:center] [justify-content:center] [width:36px] [height:36px] [border-radius:var(--radius-sm)] [color:var(--color-text-secondary)] [transition:background-color_var(--duration-fast)_var(--ease-standard)] hover:[background-color:var(--color-surface)] hover:[color:var(--color-text-primary)]",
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
            <Cross size={20} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};
