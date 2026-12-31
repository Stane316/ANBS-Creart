import React from 'react';
import { Plus } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { Product } from '../../types';
import { AVAILABILITY_LABELS, formatPrice } from '../../utils/logic';
import { SafeImage } from '../ui/SafeImage';

interface ProductCardProps {
  product: Product;
  /** Optional priority loading for above-the-fold cards */
  priority?: boolean;
}

const isCollagePhoto = (src?: string) =>
  Boolean(
    src &&
      (src.includes('20.37.06__1__67e89e2d') ||
        src.includes('20.37.05_344ea4e4') ||
        src.includes('20.37.02__1__ca6a467f'))
  );

export const ProductCard: React.FC<ProductCardProps> = ({ product, priority = false }) => {
  const { navigate, addToSelection, state } = useStore();
  const category = state.categories.find((c) => c.id === product.categoryId);
  const defaultVariant = product.variants[0];
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1];
  const primaryPosition = isCollagePhoto(primaryImage) ? 'object-center' : 'object-top';
  const secondaryPosition = isCollagePhoto(secondaryImage) ? 'object-center' : 'object-top';

  const handleOpen = () => navigate({ page: 'product', productId: product.id });

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToSelection(product, defaultVariant?.id ?? 'default', 1);
  };

  return (
    <article className="group flex flex-col h-full">
      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[6px] bg-oat border border-taupe/45">
        <button
          type="button"
          onClick={handleOpen}
          aria-label={`Découvrir ${product.name}`}
          className="block w-full h-full cursor-pointer text-left relative"
        >
          <SafeImage
            src={primaryImage}
            alt={`${product.name} — création au crochet portée`}
            loading={priority ? 'eager' : 'lazy'}
            className={`w-full h-full object-cover ${primaryPosition} transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035] ${
              secondaryImage ? 'group-hover:opacity-0' : ''
            }`}
            fallbackLabel={product.name}
          />
          {secondaryImage && (
            <SafeImage
              src={secondaryImage}
              alt={`${product.name} — autre déclinaison`}
              loading="lazy"
              className={`absolute inset-0 w-full h-full object-cover ${secondaryPosition} opacity-0 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:opacity-100 group-hover:scale-[1.035]`}
              fallbackLabel={product.name}
            />
          )}
        </button>

        {/* Subtle bottom scrim for button contrast only */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-plum-deep/35 via-plum-deep/10 to-transparent opacity-0 sm:opacity-75 sm:group-hover:opacity-100 transition-opacity duration-300"
        />

        <button
          type="button"
          onClick={handleQuickAdd}
          aria-label={`Ajouter ${product.name} à ma sélection`}
          className="absolute bottom-2.5 right-2.5 sm:bottom-3 sm:right-3 inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-medium bg-parchment/96 text-ink border border-taupe/70 rounded-[4px] shadow-sm hover:bg-plum hover:text-parchment hover:border-plum transition-colors cursor-pointer min-h-[34px] sm:min-h-[36px] backdrop-blur-[2px]"
        >
          <Plus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Ajouter</span>
        </button>
      </div>

      <div className="pt-3 sm:pt-4 flex flex-col flex-1">
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-[11px] sm:text-xs text-earth">
          <span className="truncate max-w-[160px] sm:max-w-none">{category?.name ?? 'Création'}</span>
          <span aria-hidden="true">·</span>
          <span className="whitespace-nowrap">{AVAILABILITY_LABELS[product.availability]}</span>
        </div>

        <button
          type="button"
          onClick={handleOpen}
          className="mt-1 sm:mt-1.5 text-left font-display text-[1.15rem] sm:text-[1.38rem] font-semibold text-ink leading-[1.18] group-hover:text-plum transition-colors cursor-pointer"
        >
          {product.name}
        </button>

        <p className="mt-1 hidden sm:block text-sm text-ink-soft leading-relaxed line-clamp-2">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-2.5 sm:pt-3 flex items-center justify-between gap-2">
          <p className="text-[0.88rem] sm:text-[0.95rem] font-semibold text-plum tabular-nums font-lining whitespace-nowrap">
            {formatPrice(product.price, state.settings.currencyLabel)}
          </p>
          {product.variants.length > 0 && (
            <div className="flex items-center gap-1" aria-label="Teintes proposées">
              {product.variants.slice(0, 3).map((v) => (
                <span
                  key={v.id}
                  title={v.label}
                  style={{ backgroundColor: v.colorHex }}
                  className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full border border-ink/20 inline-block"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  );
};
