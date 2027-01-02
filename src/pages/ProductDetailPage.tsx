import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Maximize2,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  AVAILABILITY_LABELS,
  buildWhatsAppUrl,
  formatPrice,
} from '../utils/logic';
import { SafeImage } from '../components/ui/SafeImage';
import { ProductCard } from '../components/product/ProductCard';
import { LightboxModal } from '../components/ui/LightboxModal';
import type { SizeGuideCategory } from '../utils/sizeGuide';

interface ProductDetailPageProps {
  productId: string;
}

const isCollagePhoto = (src?: string) =>
  Boolean(
    src &&
      (src.includes('20.37.06__1__67e89e2d') ||
        src.includes('20.37.05_344ea4e4') ||
        src.includes('20.37.02__1__ca6a467f'))
  );

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ productId }) => {
  const {
    state,
    navigate,
    addToSelection,
    setSelectionOpen,
    openSizeGuide,
    savedDimensionsSummary,
    clearSavedDimensions,
  } = useStore();
  const product = state.products.find((p) => p.id === productId);

  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [selectedFit, setSelectedFit] = useState<'standard' | 'sur_mesure'>('standard');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIndex, setActiveImageIndex] = useState<number>(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [openInfo, setOpenInfo] = useState<'details' | 'care' | 'delivery' | null>('details');

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setSelectedFit(savedDimensionsSummary ? 'sur_mesure' : 'standard');
      setQuantity(1);
      setActiveImageIndex(0);
      setZoomOpen(false);
    }
  }, [product, savedDimensionsSummary]);

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-semibold text-ink">Création introuvable</h1>
        <p className="mt-3 text-sm text-ink-soft">
          Cette pièce n’est plus publiée ou l’adresse saisie est incorrecte.
        </p>
        <button
          type="button"
          onClick={() => navigate({ page: 'catalog' })}
          className="mt-6 px-5 py-2.5 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors"
        >
          Retourner au catalogue
        </button>
      </div>
    );
  }

  const category = state.categories.find((c) => c.id === product.categoryId);
  const selectedVariant =
    product.variants.find((v) => v.id === selectedVariantId) ?? product.variants[0];
  // Une création sans prix vaut 0 dans le panier : le montant réel est
  // confirmé avec Vina, comme le précise `depositNotice`.
  const unitPrice = (product.price ?? 0) + (selectedVariant?.priceDelta ?? 0);
  const activeImage = product.images[activeImageIndex] || product.images[0];
  const imagePosition = isCollagePhoto(activeImage) ? 'object-center' : 'object-top';

  const related = state.products
    .filter((p) => p.id !== product.id && p.publicationStatus === 'publie')
    .slice(0, 3);

  const targetGuideCategory: SizeGuideCategory =
    product.categoryId === 'tops'
      ? 'tops'
      : product.categoryId === 'chapeaux'
        ? 'chapeaux'
        : product.categoryId === 'sacs'
          ? 'sacs'
          : product.name.toLowerCase().includes('jupe')
            ? 'jupes'
            : 'chapeaux';

  const fitText =
    selectedFit === 'sur_mesure'
      ? savedDimensionsSummary
        ? `coupe sur mesure — ${savedDimensionsSummary}`
        : 'coupe sur mesure (mensurations à préciser)'
      : 'taille standard';

  const waUrl = buildWhatsAppUrl(
    state.settings.whatsappPhone,
    `Bonjour ${state.settings.brandName}, je m’intéresse à la création « ${product.name} » (${
      selectedVariant?.label ?? 'standard'
    }, ${fitText}, quantité ${quantity}). Pouvez-vous me confirmer la disponibilité, le tarif exact et le délai ?`
  );

  const handleAdd = () => {
    addToSelection(product, selectedVariant?.id ?? 'default', quantity);
    setSelectionOpen(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-7 sm:py-10 lg:py-12">
      {/* Breadcrumb / Back */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-earth mb-6 sm:mb-8">
        <button
          type="button"
          onClick={() => navigate({ page: 'catalog' })}
          className="inline-flex items-center gap-1.5 text-plum hover:underline underline-offset-4 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Catalogue</span>
        </button>
        <span aria-hidden="true">/</span>
        <span>{category?.name ?? 'Création'}</span>
        <span aria-hidden="true">/</span>
        <span className="text-ink-soft truncate max-w-[220px]">{product.name}</span>
      </div>

      {/* Contiguous PDP split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left: Portrait Media Gallery with Zoom */}
        <div className="lg:col-span-6 lg:sticky lg:top-24">
          <div className="relative aspect-[3/4] max-h-[680px] w-full overflow-hidden rounded-[6px] bg-oat border border-taupe/55 group">
            <SafeImage
              src={activeImage}
              alt={`${product.name} — vue principale`}
              loading="eager"
              className={`w-full h-full object-cover ${imagePosition}`}
              fallbackLabel={product.name}
            />
            <button
              type="button"
              onClick={() => setZoomOpen(true)}
              aria-label="Agrandir la photographie en plein écran"
              className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-plum-deep/80 text-parchment border border-parchment/25 rounded-[4px] backdrop-blur-xs hover:bg-plum-deep transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Agrandir</span>
            </button>
          </div>

          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2.5 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`Voir la photo ${idx + 1}`}
                  className={`w-16 h-20 rounded-[4px] overflow-hidden border transition-all shrink-0 cursor-pointer ${
                    activeImageIndex === idx
                      ? 'border-plum ring-1 ring-plum/30'
                      : 'border-taupe/60 opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={img}
                    alt=""
                    className={`w-full h-full object-cover ${
                      isCollagePhoto(img) ? 'object-center' : 'object-top'
                    }`}
                  />
                </button>
              ))}
            </div>
          )}

          <p className="mt-2.5 text-xs text-earth">
            {product.isDemoMedia
              ? 'Photographie et tarif de démonstration — adaptables depuis l’espace Atelier.'
              : `Photographie réelle · Création faite main par ${state.settings.artisanName}.`}
          </p>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-6">
          <div className="flex items-center gap-2 text-xs text-earth">
            <span>{category?.name ?? 'Création'}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-plum">
              {AVAILABILITY_LABELS[product.availability]}
            </span>
          </div>

          <h1 className="mt-2 font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-ink leading-[1.08]">
            {product.name}
          </h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <p className="text-2xl font-semibold text-plum tabular-nums font-lining">
              {formatPrice(unitPrice, state.settings.currencyLabel)}
            </p>
            {product.priceNote && <p className="text-xs text-earth">{product.priceNote}</p>}
          </div>

          <p className="mt-5 text-sm sm:text-[0.95rem] leading-relaxed text-ink-soft">
            {product.description}
          </p>

          {/* Color / Variant selector */}
          {product.variants.length > 0 && (
            <div className="mt-7 pt-6 border-t border-taupe/60">
              <p className="text-xs font-medium text-earth">
                Teinte / variante :{' '}
                <span className="text-ink font-semibold">{selectedVariant?.label}</span>
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = variant.id === selectedVariant?.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => setSelectedVariantId(variant.id)}
                      aria-pressed={active}
                      className={`inline-flex items-center gap-2 px-3 py-2 text-xs sm:text-sm rounded-[4px] border transition-colors cursor-pointer min-h-[40px] ${
                        active
                          ? 'border-plum bg-lavender-tint/80 text-plum font-medium'
                          : 'border-taupe bg-parchment text-ink-soft hover:border-plum/60'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: variant.colorHex }}
                        className="w-3.5 h-3.5 rounded-full border border-ink/20 shrink-0"
                      />
                      <span>{variant.label}</span>
                      {variant.priceDelta !== 0 && (
                        <span className="text-xs opacity-80 tabular-nums font-lining">
                          ({variant.priceDelta > 0 ? '+' : ''}
                          {formatPrice(variant.priceDelta, state.settings.currencyLabel)})
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Fit / Size selector */}
          <div className="mt-5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-earth">Ajustement souhaité</p>
              <button
                type="button"
                onClick={() => openSizeGuide(targetGuideCategory)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-plum hover:underline underline-offset-4 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Guide des tailles</span>
              </button>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2.5">
              <button
                type="button"
                aria-pressed={selectedFit === 'standard'}
                onClick={() => setSelectedFit('standard')}
                className={`px-3.5 py-2.5 text-left text-xs sm:text-sm rounded-[4px] border transition-colors cursor-pointer ${
                  selectedFit === 'standard'
                    ? 'border-plum bg-lavender-tint/70 text-plum font-medium'
                    : 'border-taupe bg-parchment text-ink-soft hover:border-plum/60'
                }`}
              >
                <span className="block">Taille standard</span>
                <span className="block text-[11px] opacity-80 font-normal mt-0.5">
                  Coupe atelier classique
                </span>
              </button>
              <button
                type="button"
                aria-pressed={selectedFit === 'sur_mesure'}
                onClick={() => setSelectedFit('sur_mesure')}
                className={`px-3.5 py-2.5 text-left text-xs sm:text-sm rounded-[4px] border transition-colors cursor-pointer ${
                  selectedFit === 'sur_mesure'
                    ? 'border-plum bg-lavender-tint/70 text-plum font-medium'
                    : 'border-taupe bg-parchment text-ink-soft hover:border-plum/60'
                }`}
              >
                <span className="block">Sur mesure</span>
                <span className="block text-[11px] opacity-80 font-normal mt-0.5">
                  Selon vos mensurations
                </span>
              </button>
            </div>

            {selectedFit === 'sur_mesure' && savedDimensionsSummary && (
              <div className="mt-2.5 p-3 rounded-[4px] bg-lavender-tint/55 border border-plum/30 flex items-start justify-between gap-2.5">
                <div className="text-xs text-ink-soft leading-relaxed">
                  <span className="font-semibold text-plum block mb-0.5">
                    Mensurations appliquées
                  </span>
                  <span>{savedDimensionsSummary}</span>
                </div>
                <button
                  type="button"
                  onClick={clearSavedDimensions}
                  aria-label="Retirer les mensurations appliquées"
                  className="p-1 text-earth hover:text-rust transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>

          {/* Quantity & Actions */}
          <div className="mt-7 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-taupe rounded-[4px] bg-parchment h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Diminuer la quantité"
                  className="w-11 h-full inline-flex items-center justify-center text-ink hover:bg-oat transition-colors"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="px-4 text-sm font-semibold tabular-nums font-lining text-ink">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Augmenter la quantité"
                  className="w-11 h-full inline-flex items-center justify-center text-ink hover:bg-oat transition-colors"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 inline-flex items-center justify-center gap-2 px-5 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ajouter à ma sélection</span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-plum border border-plum/70 rounded-[4px] hover:bg-lavender-tint transition-colors min-h-[44px] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Via WhatsApp</span>
              </a>
              {product.customizable && (
                <button
                  type="button"
                  onClick={() => navigate({ page: 'custom', inspirationId: product.id })}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-ink border border-taupe rounded-[4px] hover:bg-oat transition-colors cursor-pointer min-h-[44px] whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-4 h-4 text-lavender shrink-0" aria-hidden="true" />
                  <span>Sur-mesure</span>
                </button>
              )}
            </div>
          </div>

          {/* Disclosures */}
          <div className="mt-8 border-t border-taupe/70 divide-y divide-taupe/70">
            <div>
              <button
                type="button"
                aria-expanded={openInfo === 'details'}
                onClick={() => setOpenInfo(openInfo === 'details' ? null : 'details')}
                className="w-full py-4 flex items-center justify-between text-sm font-medium text-ink cursor-pointer"
              >
                <span>Dimensions & matières</span>
                <ChevronDown
                  className={`w-4 h-4 text-earth transition-transform ${
                    openInfo === 'details' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openInfo === 'details' && (
                <div className="pb-4 space-y-2 text-sm text-ink-soft leading-relaxed">
                  <p>
                    <span className="font-medium text-ink">Dimensions :</span> {product.dimensions}
                  </p>
                  <p>
                    <span className="font-medium text-ink">Fils & matières :</span>{' '}
                    {product.materials}
                  </p>
                  <p>
                    <span className="font-medium text-ink">Délai de réalisation :</span>{' '}
                    {product.leadTime}
                  </p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={openInfo === 'care'}
                onClick={() => setOpenInfo(openInfo === 'care' ? null : 'care')}
                className="w-full py-4 flex items-center justify-between text-sm font-medium text-ink cursor-pointer"
              >
                <span>Conseils d’entretien</span>
                <ChevronDown
                  className={`w-4 h-4 text-earth transition-transform ${
                    openInfo === 'care' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openInfo === 'care' && (
                <p className="pb-4 text-sm text-ink-soft leading-relaxed">
                  {product.careInstructions}
                </p>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={openInfo === 'delivery'}
                onClick={() => setOpenInfo(openInfo === 'delivery' ? null : 'delivery')}
                className="w-full py-4 flex items-center justify-between text-sm font-medium text-ink cursor-pointer"
              >
                <span>Commande, acompte & remise</span>
                <ChevronDown
                  className={`w-4 h-4 text-earth transition-transform ${
                    openInfo === 'delivery' ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
              {openInfo === 'delivery' && (
                <div className="pb-4 space-y-2 text-sm text-ink-soft leading-relaxed">
                  <p>{state.settings.deliveryZones}</p>
                  <p className="text-xs text-earth">{state.settings.depositNotice}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Creations */}
      {related.length > 0 && (
        <section className="mt-20 pt-12 border-t border-taupe/60">
          <h2 className="font-display text-3xl font-semibold text-ink mb-8">
            Vous aimerez peut-être aussi
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-3.5 sm:gap-x-7 gap-y-8">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      <LightboxModal
        open={zoomOpen}
        imageSrc={activeImage}
        title={product.name}
        subtitle={product.shortDescription}
        onClose={() => setZoomOpen(false)}
      />
    </div>
  );
};
