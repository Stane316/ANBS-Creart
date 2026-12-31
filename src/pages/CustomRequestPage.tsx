import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, MessageCircle, Ruler, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { SizeGuideCategory } from '../utils/sizeGuide';
import type { AtelierRequest } from '../types';
import {
  buildCustomRequestWhatsAppMessage,
  buildWhatsAppUrl,
  validateCustomRequestForm,
  type ValidationErrors,
} from '../utils/logic';
import { SafeImage } from '../components/ui/SafeImage';

interface CustomRequestPageProps {
  inspirationId?: string;
}

const CREATION_TYPES = [
  'Top / Dos-nu granny',
  'Bonnet oreilles de chat',
  'Bob volanté',
  'Cagoule convertible',
  'Ensemble jupe + bonnet',
  'Sac épaule / Cabas',
  'Chouchou / Lot assorti',
  'Autre création sur mesure',
];

const COLOR_HARMONIES = [
  {
    id: 'violet-atelier',
    name: 'Violet d’Atelier',
    label: 'Prune, Lilas & Écru',
    swatches: ['#472952', '#9A78BD', '#F5F0E8'],
  },
  {
    id: 'soleil-creme',
    name: 'Soleil & Crème',
    label: 'Jaune solaire & Crème',
    swatches: ['#F0CC35', '#F6E8B1', '#FCF9F4'],
  },
  {
    id: 'rose-bonbon',
    name: 'Rose Bonbon',
    label: 'Fuchsia, Rose poudré & Noir',
    swatches: ['#E54E91', '#F3C5CE', '#2A252C'],
  },
  {
    id: 'nuit-ciel',
    name: 'Nuit & Ciel',
    label: 'Bleu roi, Marine & Blanc',
    swatches: ['#1565B7', '#1B3D78', '#FAF9F6'],
  },
  {
    id: 'terracotta-lin',
    name: 'Terracotta & Lin',
    label: 'Terracotta, Pêche & Cacao',
    swatches: ['#A25C43', '#E59F88', '#52342A'],
  },
];

export const CustomRequestPage: React.FC<CustomRequestPageProps> = ({ inspirationId }) => {
  const { state, submitCustomRequest, navigate, openSizeGuide, savedDimensionsSummary } = useStore();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [creationType, setCreationType] = useState('Top / Dos-nu granny');
  const [dimensions, setDimensions] = useState('');
  const [colorPreference, setColorPreference] = useState('');
  const [selectedHarmonyId, setSelectedHarmonyId] = useState<string>('violet-atelier');
  const [quantity, setQuantity] = useState(1);
  const [indicativeBudget, setIndicativeBudget] = useState('');
  const [inspirationProductId, setInspirationProductId] = useState(inspirationId ?? '');
  const [notes, setNotes] = useState('');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [city, setCity] = useState('');
  const [referenceImageName, setReferenceImageName] = useState<string | undefined>();
  const [referenceImageDataUrl, setReferenceImageDataUrl] = useState<string | undefined>();
  const [imageError, setImageError] = useState('');
  const [errors, setErrors] = useState<ValidationErrors<string>>({});
  const [submittedRequest, setSubmittedRequest] = useState<AtelierRequest | null>(null);

  useEffect(() => {
    if (inspirationId) {
      setInspirationProductId(inspirationId);
      const found = state.products.find((p) => p.id === inspirationId);
      if (found) {
        if (found.categoryId === 'tops') setCreationType('Top / Dos-nu granny');
        else if (found.categoryId === 'chapeaux') {
          if (found.name.toLowerCase().includes('bob')) setCreationType('Bob volanté');
          else if (found.name.toLowerCase().includes('cagoule'))
            setCreationType('Cagoule convertible');
          else setCreationType('Bonnet oreilles de chat');
        } else if (found.categoryId === 'sacs') setCreationType('Sac épaule / Cabas');
        else setCreationType('Chouchou / Lot assorti');
      }
    }
  }, [inspirationId, state.products]);

  useEffect(() => {
    if (savedDimensionsSummary) {
      setDimensions(savedDimensionsSummary);
    }
  }, [savedDimensionsSummary]);

  const guideCategoryForType = (type: string): SizeGuideCategory => {
    const lower = type.toLowerCase();
    if (lower.includes('jupe')) return 'jupes';
    if (lower.includes('bonnet') || lower.includes('bob') || lower.includes('cagoule')) {
      return 'chapeaux';
    }
    if (lower.includes('sac')) return 'sacs';
    return 'tops';
  };

  const inspirationProduct = state.products.find((p) => p.id === inspirationProductId);
  const activeHarmony =
    COLOR_HARMONIES.find((h) => h.id === selectedHarmonyId) ?? COLOR_HARMONIES[0];

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setImageError('Sélectionnez un fichier image (JPG, PNG, WebP).');
      return;
    }
    if (file.size > 2.5 * 1024 * 1024) {
      setImageError('L’image dépasse 2,5 Mo. Choisissez une image plus légère.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setReferenceImageName(file.name);
        setReferenceImageDataUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const clearImage = () => {
    setReferenceImageName(undefined);
    setReferenceImageDataUrl(undefined);
    setImageError('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const selectHarmony = (harmony: (typeof COLOR_HARMONIES)[number]) => {
    setSelectedHarmonyId(harmony.id);
    setColorPreference(harmony.label);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateCustomRequestForm({
      creationType,
      dimensions,
      colorPreference,
      quantity,
      indicativeBudget,
      notes,
      customerName,
      customerPhone,
      customerEmail,
      city,
    });
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    const created = submitCustomRequest({
      customerName,
      customerPhone,
      customerEmail,
      city,
      notes,
      creationType,
      dimensions,
      colorPreference: colorPreference.trim() || activeHarmony.label,
      quantity,
      indicativeBudget,
      inspirationProductId: inspirationProduct?.id,
      inspirationProductName: inspirationProduct?.name,
      referenceImageName,
      referenceImageDataUrl,
    });
    setSubmittedRequest(created);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleNewRequest = () => {
    setSubmittedRequest(null);
    setDimensions('');
    setColorPreference('');
    setQuantity(1);
    setIndicativeBudget('');
    setNotes('');
    clearImage();
    setErrors({});
  };

  if (submittedRequest && submittedRequest.customDetails) {
    const waUrl = buildWhatsAppUrl(
      state.settings.whatsappPhone,
      buildCustomRequestWhatsAppMessage(
        {
          reference: submittedRequest.reference,
          customerName: submittedRequest.customerName,
          city: submittedRequest.city,
          creationType: submittedRequest.customDetails.creationType,
          dimensions: submittedRequest.customDetails.dimensions,
          colorPreference: submittedRequest.customDetails.colorPreference,
          quantity: submittedRequest.customDetails.quantity,
          indicativeBudget: submittedRequest.customDetails.indicativeBudget,
          inspirationProductName: submittedRequest.customDetails.inspirationProductName,
          referenceImageName: submittedRequest.customDetails.referenceImageName,
          notes: submittedRequest.notes,
        },
        state.settings
      )
    );

    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 py-14">
        <div className="bg-parchment border border-taupe/70 rounded-[6px] p-7 sm:p-10 space-y-6">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-6 h-6 text-sage shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.12em] text-sage">
                Demande enregistrée
              </p>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-ink">
                Référence {submittedRequest.reference}
              </h1>
              <p className="mt-2 text-sm text-ink-soft leading-relaxed">
                Merci {submittedRequest.customerName}. Votre projet a été enregistré localement en
                mode démonstration et est consultable dans l’espace Atelier.
              </p>
            </div>
          </div>

          <div className="border-t border-b border-taupe/60 py-5 space-y-2.5 text-sm">
            <p>
              <span className="text-earth">Type :</span>{' '}
              <span className="text-ink font-medium">{submittedRequest.customDetails.creationType}</span>
            </p>
            <p>
              <span className="text-earth">Quantité :</span>{' '}
              <span className="text-ink tabular-nums font-lining">
                {submittedRequest.customDetails.quantity}
              </span>
            </p>
            {submittedRequest.customDetails.dimensions && (
              <p>
                <span className="text-earth">Dimensions :</span>{' '}
                <span className="text-ink">{submittedRequest.customDetails.dimensions}</span>
              </p>
            )}
            {submittedRequest.customDetails.colorPreference && (
              <p>
                <span className="text-earth">Couleurs :</span>{' '}
                <span className="text-ink">{submittedRequest.customDetails.colorPreference}</span>
              </p>
            )}
            {submittedRequest.customDetails.inspirationProductName && (
              <p>
                <span className="text-earth">Inspiration :</span>{' '}
                <span className="text-ink">{submittedRequest.customDetails.inspirationProductName}</span>
              </p>
            )}
            <p>
              <span className="text-earth">Description :</span>{' '}
              <span className="text-ink-soft">{submittedRequest.notes}</span>
            </p>
          </div>

          {submittedRequest.customDetails.referenceImageDataUrl && (
            <div>
              <p className="text-xs text-earth mb-2">
                Aperçu local joint ({submittedRequest.customDetails.referenceImageName}) — pensez à
                envoyer cette image aussi dans la discussion WhatsApp.
              </p>
              <img
                src={submittedRequest.customDetails.referenceImageDataUrl}
                alt="Image de référence jointe à la demande"
                className="w-32 h-40 object-cover rounded-[4px] border border-taupe"
              />
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Continuer sur WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={handleNewRequest}
              className="px-5 py-3 text-sm font-medium text-ink border border-taupe rounded-[4px] hover:bg-oat transition-colors cursor-pointer"
            >
              Nouvelle demande
            </button>
          </div>
          <button
            type="button"
            onClick={() => navigate({ page: 'catalog' })}
            className="text-sm text-plum hover:underline underline-offset-4 cursor-pointer"
          >
            Retourner au catalogue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left sticky studio column with Live Preview Card */}
        <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.14em] text-lavender">
              Création personnalisée
            </p>
            <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold text-ink leading-[1.05]">
              Imaginer votre pièce sur mesure
            </h1>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-soft">
              Choisissez une harmonie de couleurs, précisez vos mesures ou partagez une photo
              d’inspiration. {state.settings.artisanName} confirme ensuite la faisabilité et le
              délai.
            </p>
          </div>

          {/* Live custom project preview */}
          <div className="bg-plum-deep text-parchment rounded-[6px] p-5 border border-plum/40 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-lavender-light">
                Aperçu de votre projet
              </p>
              <span className="text-xs tabular-nums font-lining text-parchment/75">
                × {quantity || 1}
              </span>
            </div>

            <div className="flex items-center gap-3.5">
              {(referenceImageDataUrl || inspirationProduct?.images[0]) && (
                <div className="w-16 h-20 rounded-[4px] overflow-hidden border border-parchment/20 shrink-0 bg-plum/30">
                  <SafeImage
                    src={referenceImageDataUrl || inspirationProduct?.images[0]}
                    alt="Inspiration choisie"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}
              <div className="min-w-0">
                <p className="font-display text-xl font-medium text-parchment leading-snug">
                  {creationType}
                </p>
                {inspirationProduct && (
                  <p className="text-xs text-lavender-light truncate mt-0.5">
                    Inspiré de : {inspirationProduct.name}
                  </p>
                )}
                {dimensions && (
                  <p className="text-xs text-parchment/75 mt-1 truncate">{dimensions}</p>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-parchment/15 space-y-2">
              <div className="flex items-center gap-2">
                {activeHarmony.swatches.map((hex) => (
                  <span
                    key={hex}
                    style={{ backgroundColor: hex }}
                    className="w-5 h-5 rounded-full border border-parchment/35 shrink-0"
                  />
                ))}
                <span className="text-xs text-parchment/85 truncate">
                  {colorPreference.trim() || activeHarmony.label}
                </span>
              </div>
              {indicativeBudget && (
                <p className="text-xs text-lavender-light">
                  Budget indicatif : <span className="font-lining">{indicativeBudget}</span>
                </p>
              )}
            </div>
          </div>

          <div className="text-xs text-earth space-y-1.5 leading-relaxed">
            <p className="font-medium text-ink">Aucun paiement en ligne</p>
            <p>
              Dans cette version de démonstration, la demande et l’image de référence sont
              conservées localement dans votre navigateur.
            </p>
          </div>
        </div>

        {/* Form column */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="lg:col-span-8 bg-parchment border border-taupe/70 rounded-[6px] p-6 sm:p-8 space-y-6"
        >
          <h2 className="font-display text-2xl font-semibold text-ink border-b border-taupe/60 pb-3">
            01. Votre création
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cr-type" className="block text-sm font-medium text-ink mb-1.5">
                Type de création *
              </label>
              <select
                id="cr-type"
                value={creationType}
                onChange={(e) => setCreationType(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
              >
                {CREATION_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
              {errors.creationType && (
                <p className="mt-1 text-xs text-rust">{errors.creationType}</p>
              )}
            </div>

            <div>
              <label htmlFor="cr-qty" className="block text-sm font-medium text-ink mb-1.5">
                Quantité *
              </label>
              <input
                id="cr-qty"
                type="number"
                min={1}
                max={100}
                value={quantity}
                onChange={(e) => setQuantity(Number(e.target.value))}
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink tabular-nums font-lining focus:border-plum"
              />
              {errors.quantity && <p className="mt-1 text-xs text-rust">{errors.quantity}</p>}
            </div>
          </div>

          {/* Real workshop color harmony moodboard cards */}
          <div>
            <p className="block text-sm font-medium text-ink mb-2.5">
              Harmonie de fils inspirée de l’atelier
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {COLOR_HARMONIES.map((harmony) => {
                const active = selectedHarmonyId === harmony.id;
                return (
                  <button
                    key={harmony.id}
                    type="button"
                    onClick={() => selectHarmony(harmony)}
                    aria-pressed={active}
                    className={`p-3 rounded-[5px] border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-plum bg-lavender-tint/65 ring-1 ring-plum/25'
                        : 'border-taupe/70 bg-linen hover:border-plum/60'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 mb-2">
                      {harmony.swatches.map((hex) => (
                        <span
                          key={hex}
                          style={{ backgroundColor: hex }}
                          className="w-4 h-4 rounded-full border border-ink/15"
                        />
                      ))}
                    </div>
                    <p className="text-xs font-semibold text-ink">{harmony.name}</p>
                    <p className="text-[11px] text-earth truncate mt-0.5">{harmony.label}</p>
                  </button>
                );
              })}
            </div>

            <label htmlFor="cr-color" className="block text-xs text-earth mt-3 mb-1">
              Ou précisez librement vos couleurs souhaitées
            </label>
            <input
              id="cr-color"
              type="text"
              value={colorPreference}
              onChange={(e) => setColorPreference(e.target.value)}
              placeholder="Ex. Lilas dominant avec bordures noires"
              className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <label htmlFor="cr-dim" className="block text-sm font-medium text-ink">
                  Taille / mensurations
                </label>
                <button
                  type="button"
                  onClick={() => openSizeGuide(guideCategoryForType(creationType))}
                  className="inline-flex items-center gap-1 text-xs font-medium text-plum hover:underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  <Ruler className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Guide des tailles</span>
                </button>
              </div>
              <input
                id="cr-dim"
                type="text"
                value={dimensions}
                onChange={(e) => setDimensions(e.target.value)}
                placeholder="Ex. Taille M, tour de tête 56 cm"
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
              />
            </div>

            <div>
              <label htmlFor="cr-budget" className="block text-sm font-medium text-ink mb-1.5">
                Budget indicatif ({state.settings.currencyLabel}, optionnel)
              </label>
              <input
                id="cr-budget"
                type="text"
                value={indicativeBudget}
                onChange={(e) => setIndicativeBudget(e.target.value)}
                placeholder="Ex. 10 000 – 18 000 FCFA"
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
              />
            </div>
          </div>

          <div>
            <label htmlFor="cr-inspiration" className="block text-sm font-medium text-ink mb-1.5">
              S’inspirer d’un modèle du catalogue (optionnel)
            </label>
            <select
              id="cr-inspiration"
              value={inspirationProductId}
              onChange={(e) => setInspirationProductId(e.target.value)}
              className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
            >
              <option value="">Aucune inspiration particulière</option>
              {state.products
                .filter((p) => p.publicationStatus === 'publie')
                .map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
            </select>
          </div>

          <div>
            <label htmlFor="cr-notes" className="block text-sm font-medium text-ink mb-1.5">
              Décrivez votre besoin *
            </label>
            <textarea
              id="cr-notes"
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Détails souhaités (oreilles de chat, volants, lacets croisés, chouchou assorti), occasion..."
              className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum resize-y"
            />
            {errors.notes && <p className="mt-1 text-xs text-rust">{errors.notes}</p>}
          </div>

          {/* Local reference image upload */}
          <div>
            <p className="block text-sm font-medium text-ink mb-1.5">
              Image de référence (optionnel, aperçu local)
            </p>
            <input
              ref={fileInputRef}
              id="cr-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />
            {referenceImageDataUrl ? (
              <div className="flex items-center gap-4 p-3 rounded-[4px] bg-linen border border-taupe">
                <img
                  src={referenceImageDataUrl}
                  alt="Aperçu de l’image de référence"
                  className="w-16 h-20 object-cover rounded-[4px] border border-taupe/60"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-ink truncate">{referenceImageName}</p>
                  <p className="text-xs text-earth">
                    Stockée localement uniquement (à joindre aussi sur WhatsApp si besoin).
                  </p>
                </div>
                <button
                  type="button"
                  onClick={clearImage}
                  aria-label="Retirer l’image de référence"
                  className="p-2 text-earth hover:text-rust transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full sm:w-auto inline-flex items-center gap-2 px-4 py-2.5 text-sm text-ink-soft border border-dashed border-taupe rounded-[4px] bg-linen hover:border-plum hover:text-plum transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" aria-hidden="true" />
                <span>Ajouter une photo d’inspiration (max. 2,5 Mo)</span>
              </button>
            )}
            {imageError && <p className="mt-1 text-xs text-rust">{imageError}</p>}
          </div>

          <h2 className="pt-4 font-display text-2xl font-semibold text-ink border-b border-taupe/60 pb-3">
            02. Vos coordonnées
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cr-name" className="block text-sm font-medium text-ink mb-1.5">
                Nom complet *
              </label>
              <input
                id="cr-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Ex. Félicité Dossou"
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-rust">{errors.customerName}</p>
              )}
            </div>

            <div>
              <label htmlFor="cr-phone" className="block text-sm font-medium text-ink mb-1.5">
                Téléphone / WhatsApp *
              </label>
              <input
                id="cr-phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+229 01 ..."
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
              />
              {errors.customerPhone && (
                <p className="mt-1 text-xs text-rust">{errors.customerPhone}</p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="cr-city" className="block text-sm font-medium text-ink mb-1.5">
                Ville / quartier
              </label>
              <input
                id="cr-city"
                type="text"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ex. Porto-Novo, Sèmè-Podji..."
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
              />
            </div>

            <div>
              <label htmlFor="cr-email" className="block text-sm font-medium text-ink mb-1.5">
                E-mail (optionnel)
              </label>
              <input
                id="cr-email"
                type="email"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                placeholder="vous@exemple.bj"
                className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
              />
              {errors.customerEmail && (
                <p className="mt-1 text-xs text-rust">{errors.customerEmail}</p>
              )}
            </div>
          </div>

          <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-taupe/60">
            <p className="text-xs text-earth">
              Les champs suivis d’un * sont nécessaires pour traiter votre demande.
            </p>
            <button
              type="submit"
              className="px-6 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-deep transition-colors cursor-pointer whitespace-nowrap min-h-[44px]"
            >
              Envoyer ma demande
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
