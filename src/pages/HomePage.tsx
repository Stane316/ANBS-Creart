import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Maximize2, MessageCircle, Ruler } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { LOOKBOOK_ENTRIES, VINA_PHOTOS, type LookbookEntry } from '../data/seed';
import type { CategoryId } from '../types';
import { buildWhatsAppUrl, filterAndSortProducts } from '../utils/logic';
import { ProductCard } from '../components/product/ProductCard';
import { SafeImage } from '../components/ui/SafeImage';
import { AtelierMarquee, ScrollReveal } from '../components/ui/EditorialMotion';
import {
  MagneticButton,
  ParallaxBackdrop,
  ScrollScrubText,
  SplitHeading,
  SpotlightSurface,
} from '../components/ui/AtelierMotion';
import { NarrativeShowcase } from '../components/home/NarrativeShowcase';
import { InteractiveCategoryIndex } from '../components/home/InteractiveCategoryIndex';
import { LightboxModal } from '../components/ui/LightboxModal';

const HERO_TRIO = [
  {
    src: VINA_PHOTOS.bonnetChatVioletTopRose,
    alt: 'Bonnet oreilles de chat violet et écru porté avec un top rose poudré — création ANBS’ Créart',
    label: 'Bonnet Chat Violet',
    productId: 'prod-bonnet-chat-violet',
  },
  {
    src: VINA_PHOTOS.topLilasBobNoirBlanc,
    alt: 'Top bandana granny lilas et gris anthracite porté avec un bob volanté noir et blanc',
    label: 'Top Bandana Lilas',
    productId: 'prod-top-granny-lilas',
  },
  {
    src: VINA_PHOTOS.sacTerracottaVolants,
    alt: 'Sac épaule terracotta au crochet bordé de volants crème avec nœud blanc',
    label: 'Sac Terracotta Volants',
    productId: 'prod-sac-terracotta-volants',
  },
] as const;

const MARQUEE_ITEMS = [
  'Fait main à Porto-Novo',
  'Bonnets oreilles de chat',
  'Tops bandana granny',
  'Sacs volantés',
  'Bobs sculpturaux',
  'Cagoules convertibles',
  'Chouchous velours',
  'Sur mesure à vos couleurs',
];

const MANIFESTO_WORDS: { text: string; highlight?: boolean }[] = [
  { text: 'Chaque' },
  { text: 'maille' },
  { text: 'est' },
  { text: 'façonnée' },
  { text: 'à' },
  { text: 'la' },
  { text: 'main,' },
  { text: 'pensée' },
  { text: 'pour' },
  { text: 'le' },
  { text: 'mouvement,', highlight: true },
  { text: 'la' },
  { text: 'lumière', highlight: true },
  { text: 'et' },
  { text: 'les' },
  { text: 'couleurs' },
  { text: 'qui' },
  { text: 'vous' },
  { text: 'ressemblent.', highlight: true },
];

const LOOKBOOK_FILTERS: { id: CategoryId | 'all'; label: string }[] = [
  { id: 'all', label: 'Tout' },
  { id: 'chapeaux', label: 'Bonnets & Bobs' },
  { id: 'tops', label: 'Tops & Jupes' },
  { id: 'sacs', label: 'Sacs' },
  { id: 'accessoires', label: 'Accessoires' },
];

export const HomePage: React.FC = () => {
  const { state, navigate, openSizeGuide } = useStore();
  const [lookbookFilter, setLookbookFilter] = useState<CategoryId | 'all'>('all');
  const [activeLookbook, setActiveLookbook] = useState<LookbookEntry | null>(null);

  const featuredProducts = useMemo(
    () =>
      filterAndSortProducts(state.products, {
        includeArchived: false,
        sort: 'vedette',
      }).slice(0, 6),
    [state.products]
  );

  const filteredLookbook = useMemo(() => {
    if (lookbookFilter === 'all') return LOOKBOOK_ENTRIES;
    return LOOKBOOK_ENTRIES.filter((entry) => entry.categoryId === lookbookFilter);
  }, [lookbookFilter]);

  const publishedCount = state.products.filter((p) => p.publicationStatus === 'publie').length;

  const waUrl = buildWhatsAppUrl(
    state.settings.whatsappPhone,
    `Bonjour ${state.settings.brandName}, j’aimerais discuter d’une création au crochet.`
  );

  return (
    <div>
      {/* Section 1: Editorial Split Hero with SplitHeading & Multi-Depth Parallax Triptych */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-12 sm:pt-10 sm:pb-16 lg:pt-12 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left copy column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.06em] text-lavender">
              Atelier artisanal · Porto-Novo, Bénin
            </p>
            <SplitHeading
              as="h1"
              text="Le crochet porté,"
              emphasis="libre et singulier."
              className="mt-3 sm:mt-4 font-display text-[clamp(2.5rem,4.9vw,4.15rem)] font-semibold leading-[1.1] text-ink tracking-tight"
              emphasisClassName="italic text-plum font-medium"
            />
            <p className="mt-4 sm:mt-5 text-[0.95rem] sm:text-base leading-relaxed text-ink-soft max-w-md animate-atelier-fade">
              Des bonnets oreilles de chat, bobs volantés, tops granny et sacs façonnés à la main
              par {state.settings.artisanName}. Photographiés sur de vraies clientes, adaptables à
              vos couleurs.
            </p>

            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton
                onClick={() => navigate({ page: 'catalog' })}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                <span>Découvrir le catalogue</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </MagneticButton>
              <button
                type="button"
                onClick={() => navigate({ page: 'custom' })}
                className="inline-flex items-center px-4.5 py-3 text-sm font-medium text-plum border border-plum/55 rounded-[4px] hover:bg-lavender-tint transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[44px]"
              >
                Sur-mesure
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-taupe/65 grid grid-cols-3 gap-4 max-w-md">
              <div>
                <p className="font-display text-2xl sm:text-[1.75rem] font-semibold text-plum font-lining leading-none whitespace-nowrap">
                  {publishedCount}
                </p>
                <p className="mt-1 text-[11px] sm:text-xs text-earth">Modèles réels</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-[1.75rem] font-semibold text-plum font-lining leading-none whitespace-nowrap">
                  100%
                </p>
                <p className="mt-1 text-[11px] sm:text-xs text-earth">Fait main</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-[1.75rem] font-semibold text-plum font-lining leading-none whitespace-nowrap">
                  Au choix
                </p>
                <p className="mt-1 text-[11px] sm:text-xs text-earth">Couleurs & tailles</p>
              </div>
            </div>
          </div>

          {/* Right asymmetric 3-photo lookbook triptych with subtle layered scroll parallax */}
          <div className="lg:col-span-7 animate-atelier-fade">
            <div className="grid grid-cols-12 grid-rows-2 gap-3 sm:gap-4 h-[380px] sm:h-[490px] lg:h-[520px]">
              {/* Primary portrait: pinned frame with subtle inner parallax */}
              <button
                type="button"
                onClick={() => navigate({ page: 'product', productId: HERO_TRIO[0].productId })}
                className="group relative col-span-7 row-span-2 w-full h-full overflow-hidden rounded-[6px] border border-taupe/50 bg-oat text-left cursor-pointer block"
                aria-label={`Voir ${HERO_TRIO[0].label}`}
              >
                <ParallaxBackdrop offsetPx={16}>
                  <SafeImage
                    src={HERO_TRIO[0].src}
                    alt={HERO_TRIO[0].alt}
                    loading="eager"
                    className="w-full h-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.035]"
                  />
                </ParallaxBackdrop>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-plum-deep/90 via-plum-deep/48 to-transparent pointer-events-none"
                />
                <span className="absolute bottom-3.5 left-3.5 right-3.5 flex items-end justify-between gap-2 text-parchment pointer-events-none">
                  <span>
                    <span className="block text-[11px] font-medium tracking-[0.06em] text-parchment/90">
                      Signature atelier
                    </span>
                    <span className="font-display text-lg sm:text-2xl font-medium leading-tight">
                      {HERO_TRIO[0].label}
                    </span>
                  </span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 mb-1 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>

              {/* Secondary top portrait */}
              <button
                type="button"
                onClick={() => navigate({ page: 'product', productId: HERO_TRIO[1].productId })}
                className="group relative col-span-5 row-span-1 w-full h-full overflow-hidden rounded-[6px] border border-taupe/50 bg-oat text-left cursor-pointer block"
                aria-label={`Voir ${HERO_TRIO[1].label}`}
              >
                <ParallaxBackdrop offsetPx={-12}>
                  <SafeImage
                    src={HERO_TRIO[1].src}
                    alt={HERO_TRIO[1].alt}
                    loading="eager"
                    className="w-full h-full object-cover object-[50%_62%] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </ParallaxBackdrop>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-plum-deep/75 to-transparent pointer-events-none"
                />
                <span className="absolute bottom-2.5 left-3 right-3 font-display text-sm sm:text-base font-medium text-parchment leading-tight pointer-events-none">
                  {HERO_TRIO[1].label}
                </span>
              </button>

              {/* Secondary bottom portrait */}
              <button
                type="button"
                onClick={() => navigate({ page: 'product', productId: HERO_TRIO[2].productId })}
                className="group relative col-span-5 row-span-1 w-full h-full overflow-hidden rounded-[6px] border border-taupe/50 bg-oat text-left cursor-pointer block"
                aria-label={`Voir ${HERO_TRIO[2].label}`}
              >
                <ParallaxBackdrop offsetPx={18}>
                  <SafeImage
                    src={HERO_TRIO[2].src}
                    alt={HERO_TRIO[2].alt}
                    loading="eager"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                  />
                </ParallaxBackdrop>
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-plum-deep/75 to-transparent pointer-events-none"
                />
                <span className="absolute bottom-2.5 left-3 right-3 font-display text-sm sm:text-base font-medium text-parchment leading-tight pointer-events-none">
                  {HERO_TRIO[2].label}
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Tactile Marquee Ribbon */}
      <AtelierMarquee items={MARQUEE_ITEMS} />

      {/* Section 3: Scroll-Scrubbed Manifesto Statement */}
      <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.16em] text-earth mb-5">
          Manifeste ANBS’ Créart
        </p>
        <ScrollScrubText
          words={MANIFESTO_WORDS}
          className="font-display text-[clamp(1.85rem,4vw,3.35rem)] font-medium leading-[1.18] text-ink"
        />
        <div className="mt-8 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={() => openSizeGuide('tops')}
            className="editorial-link text-sm font-medium text-plum cursor-pointer"
          >
            <Ruler className="w-4 h-4" aria-hidden="true" />
            <span>Calculer mes mensurations</span>
          </button>
        </div>
      </section>

      {/* Section 4: Sticky Scroll-Storytelling Chapters (Awwwards darkroom spread) */}
      <NarrativeShowcase />

      {/* Section 5: Featured Creations Grid (2-col mobile, 3-col desktop, portrait 3:4) */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <ScrollReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-earth">
                Sélection de l’atelier
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-ink leading-tight">
                Créations mises en avant
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate({ page: 'catalog' })}
              className="editorial-link text-sm font-medium text-plum cursor-pointer self-start sm:self-auto"
            >
              <span>Voir tout le catalogue ({publishedCount})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3.5 sm:gap-x-7 gap-y-8 sm:gap-y-12">
          {featuredProducts.map((product, idx) => (
            <ScrollReveal key={product.id} delayMs={Math.min(idx * 55, 220)}>
              <ProductCard product={product} priority={idx < 2} />
            </ScrollReveal>
          ))}
        </div>

        <p className="mt-8 text-xs text-earth">
          Photographies réelles des créations faites main par {state.settings.artisanName}. Les
          tarifs et délais affichés restent indicatifs et sont confirmés ensemble sur WhatsApp.
        </p>
      </section>

      {/* Section 6: Darkroom Lookbook Gallery with layoutId tabs & Spotlight hover */}
      <section className="bg-plum-deep text-parchment py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-xl">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-lavender-light">
                  Lookbook porté
                </p>
                <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-parchment leading-[1.06]">
                  Les mailles dans la{' '}
                  <em className="italic text-lavender-light font-normal">vraie vie.</em>
                </h2>
                <p className="mt-3 text-sm sm:text-base text-parchment/75 leading-relaxed">
                  Chaque cliché ci-dessous montre une création réelle portée. Touchez une photo
                  pour l’agrandir et découvrir la fiche du modèle.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Filtrer le lookbook"
                className="flex flex-wrap items-center gap-1.5"
              >
                {LOOKBOOK_FILTERS.map((item) => {
                  const active = lookbookFilter === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setLookbookFilter(item.id)}
                      className={`relative px-3 py-1.5 text-xs font-medium rounded-[4px] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'text-plum-deep border-parchment'
                          : 'border-parchment/25 text-parchment/80 hover:border-parchment/60 hover:text-parchment'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="lookbookActiveFilter"
                          transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                          className="absolute inset-0 bg-parchment rounded-[3px]"
                        />
                      )}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredLookbook.map((entry) => (
              <SpotlightSurface
                key={entry.id}
                className="rounded-[6px] border border-parchment/15 bg-plum/30"
              >
                <button
                  type="button"
                  onClick={() => setActiveLookbook(entry)}
                  aria-label={`Agrandir ${entry.title}`}
                  className="group relative block w-full aspect-[3/4] overflow-hidden text-left cursor-pointer"
                >
                  <SafeImage
                    src={entry.image}
                    alt={entry.title}
                    className={`w-full h-full object-cover ${
                      entry.productId === 'prod-sac-terracotta-volants'
                        ? 'object-center'
                        : 'object-top'
                    } transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]`}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-plum-deep/85 via-plum-deep/15 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-plum-deep/65 border border-parchment/30 inline-flex items-center justify-center text-parchment opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </span>
                  <div className="absolute inset-x-3 bottom-3">
                    <p className="font-display text-base sm:text-lg font-medium text-parchment leading-tight">
                      {entry.title}
                    </p>
                    <p className="mt-0.5 text-[11px] text-parchment/75 line-clamp-1">
                      {entry.subtitle}
                    </p>
                  </div>
                </button>
              </SpotlightSurface>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Interactive Hover-Preview Category Index + Sur-mesure Invitation */}
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 space-y-16">
        <ScrollReveal>
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-earth">
                Univers & catégories
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-ink">
                Explorer selon votre style
              </h2>
            </div>
            <p className="text-xs text-earth max-w-xs">
              Survolez une catégorie pour découvrir un aperçu porté avant d’ouvrir le catalogue.
            </p>
          </div>
          <InteractiveCategoryIndex />
        </ScrollReveal>

        <ScrollReveal delayMs={80}>
          <SpotlightSurface
            spotlightColor="rgba(125, 100, 152, 0.1)"
            className="bg-parchment border border-taupe/70 rounded-[6px] p-7 sm:p-10 lg:p-12"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-8">
                <p className="text-xs font-medium uppercase tracking-[0.14em] text-lavender">
                  Commandes personnalisées
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-[2.65rem] font-semibold leading-[1.06] text-ink">
                  Une couleur précise, une coupe ajustée ou une idée unique à réaliser ?
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-soft max-w-xl">
                  Choisissez une harmonie de fils, calculez vos mesures grâce au guide interactif
                  ou partagez une photo d’inspiration. {state.settings.artisanName} vérifie la
                  faisabilité et vous répond directement sur WhatsApp.
                </p>

                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-taupe/60">
                  <div>
                    <p className="font-display text-lg font-semibold text-plum font-lining">
                      01. Votre envie
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-earth">
                      Modèle inspiré du catalogue ou création imaginée de zéro.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-plum font-lining">
                      02. Échange direct
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-earth">
                      Validation des fils, délais et prix indicatif avec Vina.
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg font-semibold text-plum font-lining">
                      03. Façonnage
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-earth">
                      Crocheté à la main et remis à Porto-Novo ou livré sur demande.
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
                <MagneticButton
                  onClick={() => navigate({ page: 'custom' })}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors cursor-pointer min-h-[44px] w-full"
                >
                  <span>Décrire mon projet</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium text-plum border border-plum/50 rounded-[4px] hover:bg-lavender-tint transition-colors min-h-[44px] w-full"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Écrire sur WhatsApp</span>
                </a>
              </div>
            </div>
          </SpotlightSurface>
        </ScrollReveal>
      </section>

      {/* Lightbox fullscreen modal for Lookbook entries */}
      <LightboxModal
        open={activeLookbook !== null}
        imageSrc={activeLookbook?.image ?? ''}
        title={activeLookbook?.title ?? ''}
        subtitle={activeLookbook?.subtitle}
        ctaLabel="Voir cette création"
        onCta={
          activeLookbook
            ? () => navigate({ page: 'product', productId: activeLookbook.productId })
            : undefined
        }
        onClose={() => setActiveLookbook(null)}
      />
    </div>
  );
};
