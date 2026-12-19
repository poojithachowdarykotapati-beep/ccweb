import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

export default function Modal({ open, onClose, title, subtitle, maxWidth = 'max-w-2xl', children, footer }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div className="no-print fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
      <div
        className="fixed inset-0 bg-gray-950/55 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <div
        className={`relative z-10 flex max-h-[90vh] w-full ${maxWidth} flex-col overflow-hidden rounded-2xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 shadow-elevated animate-view`}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-gray-200/80 dark:border-gray-800/80 px-6 py-4">
          <div className="min-w-0">
            <h3 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
              {title}
            </h3>
            {subtitle && (
              <p className="mt-0.5 text-xs text-ink-muted dark:text-ink-darkSecondary">
                {subtitle}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-gray-100 hover:text-ink dark:hover:bg-gray-800 dark:hover:text-ink-dark transition-colors shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

        {footer && (
          <div className="flex shrink-0 flex-wrap items-center justify-end gap-2 border-t border-gray-200/80 dark:border-gray-800/80 bg-surface-muted/40 dark:bg-surface-darkMuted/40 px-6 py-3.5">
            {footer}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
