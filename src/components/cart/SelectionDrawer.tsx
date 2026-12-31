import React, { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type { AtelierRequest } from '../../types';
import {
  buildSelectionWhatsAppMessage,
  buildWhatsAppUrl,
  formatPrice,
} from '../../utils/logic';
import { SafeImage } from '../ui/SafeImage';

export const SelectionDrawer: React.FC = () => {
  const {
    isSelectionOpen,
    setSelectionOpen,
    cart,
    cartSubtotal,
    updateCartQuantity,
    removeFromSelection,
    clearSelection,
    submitSelectionRequest,
    navigate,
    state,
  } = useStore();

  const [step, setStep] = useState<'list' | 'form' | 'confirmed'>('list');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; email?: string }>({});
  const [confirmedRequest, setConfirmedRequest] = useState<AtelierRequest | null>(null);

  useEffect(() => {
    if (!isSelectionOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectionOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSelectionOpen, setSelectionOpen]);

  useEffect(() => {
    if (!isSelectionOpen) {
      setStep('list');
      setErrors({});
    }
  }, [isSelectionOpen]);

  if (!isSelectionOpen) return null;

  const { settings } = state;

  const handleClose = () => setSelectionOpen(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; email?: string } = {};
    if (name.trim().length < 2) nextErrors.name = 'Indiquez votre prénom ou nom.';
    if (phone.replace(/[^\d]/g, '').length < 8) {
      nextErrors.phone = 'Indiquez un numéro de téléphone ou WhatsApp valide.';
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Adresse e-mail invalide.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const req = submitSelectionRequest({ name, phone, email, city, notes });
    setConfirmedRequest(req);
    clearSelection();
    setStep('confirmed');
  };

  const whatsappDirectUrl = buildWhatsAppUrl(
    settings.whatsappPhone,
    buildSelectionWhatsAppMessage(cart, settings, {
      name: name.trim() || undefined,
      city: city.trim() || undefined,
      note: notes.trim() || undefined,
    })
  );

  const confirmedWaUrl = confirmedRequest
    ? buildWhatsAppUrl(
        settings.whatsappPhone,
        buildSelectionWhatsAppMessage(
          confirmedRequest.items.map((item, i) => ({
            key: `${item.productId}-${i}`,
            productId: item.productId,
            productName: item.productName,
            image: '',
            variantId: item.variantLabel,
            variantLabel: item.variantLabel,
            unitPrice: item.unitPrice,
            quantity: item.quantity,
          })),
          settings,
          {
            name: confirmedRequest.customerName,
            city: confirmedRequest.city,
            note: confirmedRequest.notes,
            reference: confirmedRequest.reference,
          }
        )
      )
    : '#';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/40 animate-atelier-fade"
      role="dialog"
      aria-modal="true"
      aria-labelledby="selection-drawer-title"
      onClick={handleClose}
    >
      <aside
        className="relative w-full max-w-md h-full bg-parchment border-l border-taupe flex flex-col shadow-2xl animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-taupe/70 flex items-center justify-between gap-4">
          <div>
            <h2 id="selection-drawer-title" className="font-display text-2xl font-semibold text-ink leading-none">
              {step === 'confirmed'
                ? 'Demande enregistrée'
                : step === 'form'
                  ? 'Finaliser la demande'
                  : 'Votre sélection'}
            </h2>
            {step !== 'confirmed' && (
              <p className="mt-1 text-xs text-earth">
                Estimation indicative sans paiement en ligne
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Fermer la sélection"
            className="w-10 h-10 inline-flex items-center justify-center rounded-[4px] text-earth hover:text-ink hover:bg-oat transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {step === 'confirmed' && confirmedRequest ? (
            <div className="space-y-5">
              <div className="flex items-start gap-3 p-4 rounded-[6px] bg-sage-bg border border-sage/25">
                <CheckCircle2 className="w-5 h-5 text-sage shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-sage">
                    Référence : {confirmedRequest.reference}
                  </p>
                  <p className="mt-1 text-sm text-ink-soft leading-relaxed">
                    Votre sélection a bien été enregistrée localement (mode démonstration) et apparaît
                    maintenant dans l’espace Atelier.
                  </p>
                </div>
              </div>

              <div className="border-t border-b border-taupe/60 py-4 space-y-2 text-sm">
                <p className="font-medium text-ink">Récapitulatif transmis :</p>
                {confirmedRequest.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between gap-3 text-ink-soft">
                    <span>
                      {item.productName} ({item.variantLabel}) × {item.quantity}
                    </span>
                    <span className="tabular-nums shrink-0">
                      {formatPrice(item.unitPrice * item.quantity, settings.currencyLabel)}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-xs leading-relaxed text-earth">
                Pour poursuivre directement l’échange avec {settings.artisanName}, vous pouvez ouvrir
                WhatsApp avec ce récapitulatif prérempli. Aucune commande n’est débitée automatiquement.
              </p>

              <a
                href={confirmedWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-hover transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Ouvrir WhatsApp avec ce résumé</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="w-full px-4 py-2.5 text-sm font-medium text-ink border border-taupe rounded-[4px] hover:bg-oat transition-colors"
              >
                Continuer la découverte
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
              <p className="font-display text-2xl text-ink">Votre sélection est vide</p>
              <p className="mt-2 text-sm text-ink-soft max-w-xs leading-relaxed">
                Explorez nos créations au crochet et ajoutez celles qui vous inspirent pour préparer
                une demande groupée.
              </p>
              <button
                type="button"
                onClick={() => {
                  handleClose();
                  navigate({ page: 'catalog' });
                }}
                className="mt-6 px-5 py-2.5 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-hover transition-colors"
              >
                Parcourir le catalogue
              </button>
            </div>
          ) : step === 'form' ? (
            <form id="selection-request-form" onSubmit={handleSubmit} noValidate className="space-y-4">
              <p className="text-xs leading-relaxed text-earth bg-oat/70 p-3 rounded-[4px] border border-taupe/50">
                Ce formulaire enregistre votre demande localement (mode démonstration) sans débit en
                ligne, afin de préparer l’échange sur les délais et le tarif final.
              </p>

              <div>
                <label htmlFor="sel-name" className="block text-sm font-medium text-ink mb-1">
                  Nom complet *
                </label>
                <input
                  id="sel-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex. Aïcha Mensah"
                  className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
                />
                {errors.name && <p className="mt-1 text-xs text-rust">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="sel-phone" className="block text-sm font-medium text-ink mb-1">
                  Téléphone / WhatsApp *
                </label>
                <input
                  id="sel-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+229 01 ..."
                  className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
                />
                {errors.phone && <p className="mt-1 text-xs text-rust">{errors.phone}</p>}
              </div>

              <div>
                <label htmlFor="sel-city" className="block text-sm font-medium text-ink mb-1">
                  Ville / quartier
                </label>
                <input
                  id="sel-city"
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex. Porto-Novo, Sèmè-Podji..."
                  className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
                />
              </div>

              <div>
                <label htmlFor="sel-email" className="block text-sm font-medium text-ink mb-1">
                  E-mail (optionnel)
                </label>
                <input
                  id="sel-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="vous@exemple.bj"
                  className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum"
                />
                {errors.email && <p className="mt-1 text-xs text-rust">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor="sel-notes" className="block text-sm font-medium text-ink mb-1">
                  Précisions ou date souhaitée
                </label>
                <textarea
                  id="sel-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Couleur ajustée, emballage cadeau, événement prévu..."
                  className="w-full px-3 py-2.5 text-sm bg-linen border border-taupe rounded-[4px] text-ink focus:border-plum resize-none"
                />
              </div>
            </form>
          ) : (
            <ul className="divide-y divide-taupe/60">
              {cart.map((item) => (
                <li key={item.key} className="py-4 flex gap-3.5">
                  <div className="w-20 h-20 rounded-[4px] overflow-hidden bg-oat border border-taupe/50 shrink-0">
                    <SafeImage src={item.image} alt={item.productName} fallbackLabel={item.productName} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          handleClose();
                          navigate({ page: 'product', productId: item.productId });
                        }}
                        className="text-left font-display text-lg font-semibold text-ink leading-tight hover:text-plum truncate cursor-pointer"
                      >
                        {item.productName}
                      </button>
                      <button
                        type="button"
                        onClick={() => removeFromSelection(item.key)}
                        aria-label={`Retirer ${item.productName}`}
                        className="p-1 text-earth hover:text-rust transition-colors shrink-0"
                      >
                        <Trash2 className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs text-earth mt-0.5">{item.variantLabel}</p>
                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="inline-flex items-center border border-taupe rounded-[4px] bg-linen">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity - 1)}
                          aria-label={`Diminuer la quantité de ${item.productName}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-ink hover:bg-oat transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <span className="px-2.5 text-sm font-medium tabular-nums text-ink">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.key, item.quantity + 1)}
                          aria-label={`Augmenter la quantité de ${item.productName}`}
                          className="w-8 h-8 inline-flex items-center justify-center text-ink hover:bg-oat transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                      <span className="text-sm font-semibold text-plum tabular-nums">
                        {formatPrice(item.unitPrice * item.quantity, settings.currencyLabel)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer actions */}
        {cart.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-taupe/70 bg-linen px-5 py-4 space-y-3">
            <div className="flex items-baseline justify-between">
              <span className="text-sm text-ink-soft">Estimation indicative</span>
              <span className="font-display text-2xl font-semibold text-plum tabular-nums">
                {formatPrice(cartSubtotal, settings.currencyLabel)}
              </span>
            </div>
            <p className="text-[11px] text-earth">
              Hors livraison éventuelle. Confirmation finale directement avec l’atelier.
            </p>

            {step === 'list' ? (
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('form')}
                  className="w-full px-4 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-hover transition-colors cursor-pointer"
                >
                  Préparer ma demande groupée
                </button>
                <a
                  href={whatsappDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-plum border border-plum rounded-[4px] hover:bg-lavender-tint transition-colors"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Discuter via WhatsApp</span>
                </a>
              </div>
            ) : (
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setStep('list')}
                  className="px-4 py-3 text-sm font-medium text-ink border border-taupe rounded-[4px] hover:bg-oat transition-colors whitespace-nowrap"
                >
                  Retour
                </button>
                <button
                  type="submit"
                  form="selection-request-form"
                  className="flex-1 px-4 py-3 text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-hover transition-colors cursor-pointer"
                >
                  Enregistrer ma demande
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
};
