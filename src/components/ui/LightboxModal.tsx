import React, { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';

interface LightboxModalProps {
  open: boolean;
  imageSrc: string;
  title: string;
  subtitle?: string;
  ctaLabel?: string;
  onCta?: () => void;
  onClose: () => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  open,
  imageSrc,
  title,
  subtitle,
  ctaLabel,
  onCta,
  onClose,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-plum-deep/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8 animate-atelier-fade"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer l’aperçu plein écran"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 inline-flex items-center justify-center rounded-full border border-parchment/30 text-parchment hover:bg-parchment/15 transition-colors cursor-pointer"
      >
        <X className="w-5 h-5" aria-hidden="true" />
      </button>

      <div
        className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-12 gap-6 items-center animate-atelier-scale"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="md:col-span-8 flex items-center justify-center">
          <img
            src={imageSrc}
            alt={title}
            className="max-h-[75vh] w-auto max-w-full rounded-[6px] object-contain shadow-2xl border border-parchment/15"
          />
        </div>
        <div className="md:col-span-4 text-parchment space-y-4">
          <p className="text-xs tracking-[0.1em] text-lavender-light">
            Création réelle · Atelier Vina
          </p>
          <h3 className="font-display text-3xl sm:text-4xl font-semibold leading-tight">
            {title}
          </h3>
          {subtitle && (
            <p className="text-sm text-parchment/80 leading-relaxed">{subtitle}</p>
          )}
          {ctaLabel && onCta && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onCta();
              }}
              className="mt-2 inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-parchment text-plum-deep rounded-[4px] hover:bg-oat transition-colors cursor-pointer"
            >
              <span>{ctaLabel}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
