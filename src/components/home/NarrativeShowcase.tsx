import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Ruler } from 'lucide-react';
import { VINA_PHOTOS } from '../../data/seed';
import { useStore } from '../../context/StoreContext';
import { SafeImage } from '../ui/SafeImage';
import type { SizeGuideCategory } from '../../utils/sizeGuide';

export interface NarrativeChapter {
  id: string;
  index: string;
  kicker: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  caption: string;
  swatches: string[];
  productId: string;
  ctaLabel: string;
  sizeGuideCategory?: SizeGuideCategory;
}

export const NARRATIVE_CHAPTERS: NarrativeChapter[] = [
  {
    id: 'maille-couleur',
    index: '01',
    kicker: 'La matière & les contrastes',
    title: 'Des mailles granny qui signent l’allure',
    description:
      'Chaque pièce naît d’un assemblage patient de fils choisis pour leur tenue, leur douceur sur la peau et leur éclat au soleil de Porto-Novo. Lilas profond, anthracite, pêche ou jaune solaire : aucune combinaison n’est figée.',
    image: VINA_PHOTOS.topLilasBobNoirBlanc,
    imageAlt: 'Top bandana granny lilas et gris anthracite porté avec un bob volanté noir et blanc',
    imagePosition: 'object-[50%_32%]',
    caption: 'Top Bandana Granny Lilas & Bob Volanté',
    swatches: ['#9A78BD', '#4F4E54', '#FAF9F6'],
    productId: 'prod-top-granny-lilas',
    ctaLabel: 'Voir le top Lilas',
  },
  {
    id: 'silhouette-sculptee',
    index: '02',
    kicker: 'Signature visuelle',
    title: 'Des formes expressives, pensées pour être portées',
    description:
      'Du bonnet oreilles de chat contrasté aux bobs volantés sculpturaux, l’atelier joue avec le volume et les rayures graphiques pour créer des silhouettes immédiatement reconnaissables.',
    image: VINA_PHOTOS.bonnetChatVioletTopRose,
    imageAlt: 'Bonnet oreilles de chat violet et écru porté avec un top rose poudré',
    imagePosition: 'object-[50%_18%]',
    caption: 'Bonnet Oreilles de Chat Violet & Écru',
    swatches: ['#6F348C', '#F5F0E8', '#F6CFD4'],
    productId: 'prod-bonnet-chat-violet',
    ctaLabel: 'Découvrir le bonnet',
  },
  {
    id: 'details-finitions',
    index: '03',
    kicker: 'Détails tactiles',
    title: 'Volants nuage, nœuds rubans & main d’atelier',
    description:
      'Les finitions font toute la différence : une bordure double volant sur un sac terracotta, une fleur délicate sur une bretelle ou un chouchou chenille moelleux qui préserve la fibre capillaire.',
    image: VINA_PHOTOS.sacTerracottaVolants,
    imageAlt: 'Sac épaule terracotta au crochet bordé de volants nuage crème',
    imagePosition: 'object-center',
    caption: 'Sac Épaule Terracotta à Volants Crème',
    swatches: ['#A25C43', '#FCF9F4', '#E59F88'],
    productId: 'prod-sac-terracotta-volants',
    ctaLabel: 'Voir le sac',
  },
  {
    id: 'ajuste-sur-mesure',
    index: '04',
    kicker: 'Ajustement exact',
    title: 'Façonné à votre morphologie & vos coiffures',
    description:
      'Parce que la maille au crochet se détend naturellement, chaque top, jupe ou bonnet tient compte de l’aisance réelle et du volume capillaire — tresses, vanilles ou locks. Utilisez notre guide interactif pour calculer vos mesures.',
    image: VINA_PHOTOS.ensembleJupeBleu,
    imageAlt: 'Ensemble mini-jupe rayée bleu marine et bonnet assorti porté au quotidien',
    imagePosition: 'object-[50%_16%]',
    caption: 'Ensemble Mini-Jupe & Bonnet Rayés Bleu',
    swatches: ['#1B3D78', '#4A7BC0', '#FAF9F6'],
    productId: 'prod-ensemble-jupe-bonnet-bleu',
    ctaLabel: 'Voir l’ensemble',
    sizeGuideCategory: 'jupes',
  },
];

export const NarrativeShowcase: React.FC = () => {
  const { navigate, openSizeGuide } = useStore();
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0.25);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);
  const listRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const lockUntilRef = useRef<number>(0);

  const computeActiveChapter = useCallback(() => {
    const nodes = stepRefs.current.filter((n): n is HTMLElement => n !== null);
    if (!nodes.length) return;

    // Continuous scroll progress along the desktop chapter column
    const listEl = listRef.current;
    if (listEl) {
      const rect = listEl.getBoundingClientRect();
      const targetY = window.innerHeight * 0.48;
      const firstRect = nodes[0].getBoundingClientRect();
      const lastRect = nodes[nodes.length - 1].getBoundingClientRect();
      const startY = firstRect.top + firstRect.height * 0.5;
      const endY = lastRect.top + lastRect.height * 0.5;
      const span = Math.max(1, endY - startY);
      const raw = (targetY - startY) / span;
      setScrollProgress(Math.max(0.06, Math.min(1, raw * 0.75 + 0.25)));
      void rect;
    }

    // Respect brief programmatic scroll lock when a user clicks a dot/chapter
    if (Date.now() < lockUntilRef.current) return;

    // Deterministic closest-midpoint detector so scrolling never skips 02 or 03
    const anchorY = window.innerHeight * 0.48;
    let bestIdx = 0;
    let bestDist = Number.POSITIVE_INFINITY;

    nodes.forEach((node, idx) => {
      const r = node.getBoundingClientRect();
      const midY = r.top + r.height * 0.5;
      const dist = Math.abs(midY - anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });

    setActiveIndex((prev) => (prev === bestIdx ? prev : bestIdx));
  }, []);

  useEffect(() => {
    const onScrollOrResize = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        computeActiveChapter();
      });
    };

    computeActiveChapter();
    window.addEventListener('scroll', onScrollOrResize, { passive: true });
    window.addEventListener('resize', onScrollOrResize, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScrollOrResize);
      window.removeEventListener('resize', onScrollOrResize);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [computeActiveChapter]);

  const jumpToChapter = (idx: number) => {
    setActiveIndex(idx);
    setScrollProgress(Math.max(0.25, (idx + 1) / NARRATIVE_CHAPTERS.length));
    const target = stepRefs.current[idx];
    if (target && window.innerWidth >= 1024) {
      lockUntilRef.current = Date.now() + 700;
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  const activeChapter = NARRATIVE_CHAPTERS[activeIndex] ?? NARRATIVE_CHAPTERS[0];

  return (
    <section
      aria-labelledby="narrative-heading"
      data-active-chapter={activeChapter.index}
      className="bg-plum-deep text-parchment py-16 sm:py-24 scroll-mt-16"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12 lg:mb-16">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-lavender-light">
            Récit de l’atelier
          </p>
          <h2
            id="narrative-heading"
            className="mt-2 font-display text-3xl sm:text-5xl font-medium leading-[1.05] text-parchment"
          >
            De la pelote à la{' '}
            <em className="italic text-lavender-light font-normal">silhouette portée.</em>
          </h2>
        </div>

        {/* Sticky 2-Column Editorial Spread (lg+) / Responsive Card-Spread (< lg) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Scrolling Narrative Chapters with continuous progress thread */}
          <div ref={listRef} className="lg:col-span-5 relative space-y-10 lg:space-y-0">
            {/* Vertical progress thread (desktop only) */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute left-0 top-10 bottom-10 w-[1px] bg-parchment/15"
            >
              <motion.div
                className="w-full h-full bg-lavender-light origin-top"
                animate={{ scaleY: scrollProgress }}
                transition={{ duration: prefersReduced ? 0.01 : 0.25, ease: 'easeOut' }}
              />
            </div>

            {NARRATIVE_CHAPTERS.map((chapter, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={chapter.id}
                  data-chapter-index={chapter.index}
                  ref={(el) => {
                    stepRefs.current[idx] = el;
                  }}
                  onClick={() => jumpToChapter(idx)}
                  className={`lg:pl-8 lg:min-h-[68vh] lg:py-14 flex flex-col justify-center border-b border-parchment/14 last:border-b-0 pb-10 lg:pb-14 cursor-pointer transition-opacity duration-300 ${
                    isActive ? 'opacity-100' : 'opacity-95 lg:opacity-40 hover:opacity-85'
                  }`}
                >
                  {/* Balanced 2-col on tablet / half-tab (768–1023px), stacked on mobile, text-only on lg+ */}
                  <div className="md:grid md:grid-cols-12 md:gap-8 md:items-center lg:block">
                    <div className="md:col-span-6 lg:col-span-12">
                      <div className="flex items-center gap-3 text-xs text-lavender-light">
                        <span
                          aria-hidden="true"
                          className={`hidden lg:inline-block w-2 h-2 rounded-full -ml-[2.28rem] mr-2 transition-colors ${
                            isActive ? 'bg-lavender-light ring-4 ring-lavender-light/20' : 'bg-parchment/30'
                          }`}
                        />
                        <span className="font-lining tabular-nums font-semibold">
                          Chapitre {chapter.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{chapter.kicker}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-2xl sm:text-3xl font-medium text-parchment leading-[1.12]">
                        {chapter.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-[0.95rem] leading-relaxed text-parchment/82">
                        {chapter.description}
                      </p>

                      {/* Workshop yarn palette */}
                      <div className="mt-4 flex items-center gap-2">
                        {chapter.swatches.map((hex) => (
                          <span
                            key={hex}
                            aria-hidden="true"
                            style={{ backgroundColor: hex }}
                            className="w-4 h-4 rounded-full border border-parchment/35 shrink-0"
                          />
                        ))}
                      </div>

                      <div className="mt-5 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            navigate({ page: 'product', productId: chapter.productId });
                          }}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-lavender-light hover:text-parchment transition-colors cursor-pointer"
                        >
                          <span>{chapter.ctaLabel}</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </button>

                        {chapter.sizeGuideCategory && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openSizeGuide(chapter.sizeGuideCategory);
                            }}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-parchment/12 border border-parchment/30 text-parchment rounded-[4px] hover:bg-parchment/20 transition-colors cursor-pointer"
                          >
                            <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Ouvrir le guide des tailles</span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Mobile / Tablet / Half-screen PC inline image — preserves full 4:5 portrait ratio without harsh cropping */}
                    <div className="lg:hidden md:col-span-6 mt-6 md:mt-0">
                      <figure className="w-full max-w-[380px] md:max-w-[360px] mx-auto md:ml-auto md:mr-0">
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[8px] border border-parchment/18 bg-plum/30">
                          <SafeImage
                            src={chapter.image}
                            alt={chapter.imageAlt}
                            className={`w-full h-full object-cover ${chapter.imagePosition}`}
                          />
                        </div>
                        <figcaption className="mt-2.5 flex items-center justify-between gap-2 text-xs text-parchment/72">
                          <span>{chapter.caption}</span>
                          <span className="font-lining tabular-nums text-lavender-light shrink-0">
                            {chapter.index} / 0{NARRATIVE_CHAPTERS.length}
                          </span>
                        </figcaption>
                      </figure>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right: Sticky Portrait Stage (Desktop lg+) — strictly keeps 4:5 ratio within viewport height */}
          <div className="hidden lg:flex lg:col-span-7 lg:sticky lg:top-24 self-start justify-center">
            <div className="relative w-full max-w-[min(520px,calc((100vh-10.5rem)*0.8))] aspect-[4/5] overflow-hidden rounded-[8px] border border-parchment/18 bg-plum/25 shadow-2xl">
              {/* All 4 frames stacked & preloaded for instant, zero-flash crossfade */}
              {NARRATIVE_CHAPTERS.map((chapter, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <motion.div
                    key={chapter.id}
                    aria-hidden={!isActive}
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      scale: prefersReduced ? 1 : isActive ? 1 : 1.035,
                    }}
                    transition={{
                      duration: prefersReduced ? 0.01 : 0.42,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`absolute inset-0 ${isActive ? 'z-10' : 'z-0 pointer-events-none'}`}
                  >
                    <SafeImage
                      src={chapter.image}
                      alt={chapter.imageAlt}
                      loading="eager"
                      className={`w-full h-full object-cover ${chapter.imagePosition}`}
                    />
                  </motion.div>
                );
              })}

              {/* Editorial darkroom scrim */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 z-20 h-36 bg-gradient-to-t from-plum-deep/92 via-plum-deep/38 to-transparent pointer-events-none"
              />

              {/* Bottom caption bar + chapter selector dots */}
              <div className="absolute inset-x-5 bottom-5 z-30 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-lavender-light font-lining tabular-nums">
                    {activeChapter.index} / 0{NARRATIVE_CHAPTERS.length} · {activeChapter.kicker}
                  </p>
                  <p className="mt-1 font-display text-2xl font-medium text-parchment leading-tight">
                    {activeChapter.caption}
                  </p>
                </div>

                <div
                  role="group"
                  aria-label="Choisir le chapitre"
                  className="flex items-center gap-1.5 shrink-0 pb-1"
                >
                  {NARRATIVE_CHAPTERS.map((ch, idx) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => jumpToChapter(idx)}
                      aria-label={`Aller au chapitre ${ch.index}`}
                      aria-pressed={idx === activeIndex}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === activeIndex
                          ? 'w-7 bg-parchment'
                          : 'w-2 bg-parchment/40 hover:bg-parchment/75'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
