import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '../../context/StoreContext';

export const Header: React.FC = () => {
  const { navigate, cartCount, setSelectionOpen, state } = useStore();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-parchment/95 backdrop-blur-md border-taupe/75 shadow-[0_6px_24px_-16px_rgba(31,21,36,0.2)]'
          : 'bg-linen/92 backdrop-blur-sm border-taupe/45'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10 h-16 flex items-center justify-between gap-4">
        {/* Brand wordmark */}
        <button
          type="button"
          onClick={() => navigate({ page: 'home' })}
          className="font-display text-2xl sm:text-[1.75rem] font-semibold tracking-tight text-plum whitespace-nowrap shrink-0 cursor-pointer hover:text-plum-deep transition-colors"
        >
          {state.settings.brandName}
        </button>

        {/* Quiet editorial atelier signature (navigation lives in the horizontal bottom Dock) */}
        <p className="hidden md:block text-xs font-medium tracking-[0.12em] uppercase text-earth whitespace-nowrap">
          {state.settings.locationLabel}
        </p>

        {/* Quick selection bag trigger */}
        <button
          type="button"
          onClick={() => setSelectionOpen(true)}
          aria-label={`Ouvrir ma sélection (${cartCount} pièce${cartCount > 1 ? 's' : ''})`}
          className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 text-xs sm:text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px]"
        >
          <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span className="tabular-nums font-lining">
            Sélection{cartCount > 0 ? ` (${cartCount})` : ''}
          </span>
        </button>
      </div>
    </header>
  );
};
