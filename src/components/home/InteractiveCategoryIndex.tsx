import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import { VINA_PHOTOS } from '../../data/seed';
import type { CategoryId } from '../../types';
import { SafeImage } from '../ui/SafeImage';

const CATEGORY_PREVIEWS: Record<CategoryId, { src: string; alt: string; position: string }> = {
  chapeaux: {
    src: VINA_PHOTOS.bonnetChatBleu,
    alt: 'Bonnet oreilles de chat rayé bleu roi et noir',
    position: 'object-top',
  },
  tops: {
    src: VINA_PHOTOS.topPecheChocolat,
    alt: 'Top bandana granny pêche et chocolat',
    position: 'object-top',
  },
  sacs: {
    src: VINA_PHOTOS.sacTerracottaVolants,
    alt: 'Sac épaule terracotta à volants crème',
    position: 'object-center',
  },
  accessoires: {
    src: VINA_PHOTOS.chouchouPecheBrun,
    alt: 'Chouchou volanté pêche à liseré brun',
    position: 'object-top',
  },
};

export const InteractiveCategoryIndex: React.FC = () => {
  const { state, navigate } = useStore();
  const prefersReduced = useReducedMotion();
  const [hoveredCat, setHoveredCat] = useState<CategoryId>('chapeaux');
  const preview = CATEGORY_PREVIEWS[hoveredCat] ?? CATEGORY_PREVIEWS.chapeaux;

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
      <div className="md:col-span-7 divide-y divide-taupe/65 border-t border-b border-taupe/65">
        {state.categories.map((cat) => {
          const count = state.products.filter(
            (p) => p.categoryId === cat.id && p.publicationStatus === 'publie'
          ).length;
          const active = hoveredCat === cat.id;

          return (
            <button
              key={cat.id}
              type="button"
              onMouseEnter={() => setHoveredCat(cat.id)}
              onFocus={() => setHoveredCat(cat.id)}
              onClick={() => navigate({ page: 'catalog', category: cat.id })}
              className="w-full py-4 flex items-center justify-between gap-4 text-left group cursor-pointer"
            >
              <div>
                <p
                  className={`font-display text-xl sm:text-2xl font-semibold transition-colors ${
                    active ? 'text-plum' : 'text-ink group-hover:text-plum'
                  }`}
                >
                  {cat.name}
                </p>
                <p className="text-xs text-earth mt-0.5 leading-relaxed">{cat.description}</p>
              </div>
              <span
                className={`text-xs tabular-nums font-lining shrink-0 flex items-center gap-1.5 transition-colors ${
                  active ? 'text-plum' : 'text-earth'
                }`}
              >
                {count}
                <ArrowRight
                  className={`w-3.5 h-3.5 transition-transform ${
                    active ? 'translate-x-1' : 'group-hover:translate-x-0.5'
                  }`}
                  aria-hidden="true"
                />
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Hover Preview Portrait Frame */}
      <div className="hidden md:block md:col-span-5">
        <div className="relative aspect-[4/5] max-h-[440px] w-full overflow-hidden rounded-[6px] border border-taupe/60 bg-oat">
          <AnimatePresence mode="wait">
            <motion.div
              key={hoveredCat}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0"
            >
              <SafeImage
                src={preview.src}
                alt={preview.alt}
                className={`w-full h-full object-cover ${preview.position}`}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
