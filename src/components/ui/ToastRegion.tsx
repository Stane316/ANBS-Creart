import React from 'react';
import { X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const ToastRegion: React.FC = () => {
  const { toasts, dismissToast } = useStore();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      aria-atomic="false"
      className="fixed bottom-24 left-4 right-4 sm:left-auto sm:right-6 sm:bottom-24 z-50 flex flex-col gap-2 pointer-events-none sm:max-w-sm"
    >
      {toasts.map((toast) => {
        const toneClass =
          toast.tone === 'success'
            ? 'bg-plum text-parchment border-plum'
            : toast.tone === 'error'
              ? 'bg-rust text-parchment border-rust'
              : 'bg-ink text-parchment border-ink';

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 text-sm rounded-[4px] border shadow-lg animate-atelier-enter ${toneClass}`}
          >
            <span className="leading-snug">{toast.text}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Fermer la notification"
              className="p-1 opacity-80 hover:opacity-100 shrink-0"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
