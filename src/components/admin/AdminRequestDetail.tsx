import React, { useEffect, useState } from 'react';
import { MessageCircle, Trash2 } from 'lucide-react';
import type { AtelierRequest, FinancialRecord, OrderStatus, ShopSettings } from '../../types';
import {
  buildWhatsAppUrl,
  calculateFinancialBalance,
  formatPrice,
  formatShortDate,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
} from '../../utils/logic';

interface AdminRequestDetailProps {
  request: AtelierRequest;
  settings: ShopSettings;
  onStatusChange: (id: string, status: OrderStatus) => void;
  onSaveInternalNotes: (id: string, notes: string) => void;
  onSaveFinancials: (id: string, financials: Partial<FinancialRecord>) => void;
  onRequestDelete: (id: string) => void;
}

const ALL_STATUSES: OrderStatus[] = [
  'nouvelle',
  'en_discussion',
  'confirmee',
  'en_cours',
  'terminee',
  'annulee',
];

export const AdminRequestDetail: React.FC<AdminRequestDetailProps> = ({
  request,
  settings,
  onStatusChange,
  onSaveInternalNotes,
  onSaveFinancials,
  onRequestDelete,
}) => {
  const [internalNotes, setInternalNotes] = useState(request.internalNotes);
  const [agreedPriceInput, setAgreedPriceInput] = useState(
    request.financial.agreedPrice !== null ? String(request.financial.agreedPrice) : ''
  );
  const [depositInput, setDepositInput] = useState(String(request.financial.depositReceived));
  const [finNotes, setFinNotes] = useState(request.financial.notes);

  useEffect(() => {
    setInternalNotes(request.internalNotes);
    setAgreedPriceInput(
      request.financial.agreedPrice !== null ? String(request.financial.agreedPrice) : ''
    );
    setDepositInput(String(request.financial.depositReceived));
    setFinNotes(request.financial.notes);
  }, [request]);

  const parsedAgreed = agreedPriceInput.trim() === '' ? null : Math.max(0, Number(agreedPriceInput));
  const parsedDeposit = Math.max(0, Number(depositInput) || 0);
  const liveBalance = calculateFinancialBalance(parsedAgreed, parsedDeposit);

  const handleSaveFinance = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveFinancials(request.id, {
      agreedPrice: parsedAgreed !== null && Number.isFinite(parsedAgreed) ? parsedAgreed : null,
      depositReceived: parsedDeposit,
      notes: finNotes,
    });
  };

  const replyWaUrl = buildWhatsAppUrl(
    request.customerPhone,
    `Bonjour ${request.customerName}, c’est ${settings.artisanName} de ${settings.brandName} au sujet de votre demande ${request.reference}.`
  );

  return (
    <div className="bg-parchment border border-taupe/70 rounded-[6px] p-5 sm:p-6 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-taupe/60">
        <div>
          <p className="text-xs text-earth">
            {request.type === 'personnalisee' ? 'Demande sur mesure' : 'Sélection groupée'} ·{' '}
            {formatShortDate(request.createdAt)}
            {request.isDemoSeed ? ' · Exemple démo' : ''}
          </p>
          <h3 className="mt-1 font-display text-2xl font-semibold text-ink">
            {request.reference} — {request.customerName}
          </h3>
          <p className="mt-1 text-sm text-ink-soft">
            {request.customerPhone}
            {request.city ? ` · ${request.city}` : ''}
            {request.customerEmail ? ` · ${request.customerEmail}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={replyWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-hover transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Répondre sur WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => onRequestDelete(request.id)}
            aria-label={`Supprimer la demande ${request.reference}`}
            className="p-2 text-earth border border-taupe rounded-[4px] hover:text-rust hover:border-rust transition-colors"
          >
            <Trash2 className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Status update */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <label htmlFor="req-status" className="text-sm font-medium text-ink shrink-0">
          Statut de la demande :
        </label>
        <select
          id="req-status"
          value={request.status}
          onChange={(e) => onStatusChange(request.id, e.target.value as OrderStatus)}
          className="px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink max-w-xs"
        >
          {ALL_STATUSES.map((s) => (
            <option key={s} value={s}>
              {ORDER_STATUS_LABELS[s]}
            </option>
          ))}
        </select>
      </div>

      {/* Content details */}
      <div className="space-y-3 text-sm border-t border-taupe/50 pt-4">
        <p className="font-semibold text-ink">Détail transmis par la cliente</p>
        {request.items.length > 0 && (
          <ul className="space-y-1.5 bg-linen p-3.5 rounded-[4px] border border-taupe/50">
            {request.items.map((item, idx) => (
              <li key={idx} className="flex justify-between gap-3">
                <span className="text-ink">
                  {item.productName} ({item.variantLabel}) × {item.quantity}
                </span>
                <span className="tabular-nums text-plum font-medium shrink-0">
                  {formatPrice(item.unitPrice * item.quantity, settings.currencyLabel)}
                </span>
              </li>
            ))}
          </ul>
        )}
        {request.customDetails && (
          <div className="bg-linen p-3.5 rounded-[4px] border border-taupe/50 space-y-1.5">
            <p>
              <span className="text-earth">Type :</span> {request.customDetails.creationType} (×{' '}
              {request.customDetails.quantity})
            </p>
            {request.customDetails.dimensions && (
              <p>
                <span className="text-earth">Dimensions :</span> {request.customDetails.dimensions}
              </p>
            )}
            {request.customDetails.colorPreference && (
              <p>
                <span className="text-earth">Couleurs :</span>{' '}
                {request.customDetails.colorPreference}
              </p>
            )}
            {request.customDetails.indicativeBudget && (
              <p>
                <span className="text-earth">Budget indicatif :</span>{' '}
                {request.customDetails.indicativeBudget}
              </p>
            )}
            {request.customDetails.inspirationProductName && (
              <p>
                <span className="text-earth">Modèle d’inspiration :</span>{' '}
                {request.customDetails.inspirationProductName}
              </p>
            )}
            {request.customDetails.referenceImageDataUrl && (
              <div className="pt-2">
                <p className="text-xs text-earth mb-1.5">
                  Image de référence locale ({request.customDetails.referenceImageName})
                </p>
                <img
                  src={request.customDetails.referenceImageDataUrl}
                  alt="Référence client"
                  className="w-36 h-28 object-cover rounded-[4px] border border-taupe"
                />
              </div>
            )}
          </div>
        )}
        {request.notes && (
          <p className="text-ink-soft leading-relaxed whitespace-pre-line">{request.notes}</p>
        )}
      </div>

      {/* Manual financial tracking */}
      <form
        onSubmit={handleSaveFinance}
        className="border-t border-taupe/60 pt-5 space-y-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h4 className="font-display text-xl font-semibold text-ink">
            Suivi financier manuel
          </h4>
          <span className="text-xs font-medium text-plum">
            État : {PAYMENT_STATUS_LABELS[request.financial.paymentStatus]}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label htmlFor="fin-agreed" className="block text-xs font-medium text-earth mb-1">
              Prix convenu ({settings.currencyLabel})
            </label>
            <input
              id="fin-agreed"
              type="number"
              min={0}
              value={agreedPriceInput}
              onChange={(e) => setAgreedPriceInput(e.target.value)}
              placeholder="Non défini"
              className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink tabular-nums"
            />
          </div>
          <div>
            <label htmlFor="fin-deposit" className="block text-xs font-medium text-earth mb-1">
              Acompte reçu ({settings.currencyLabel})
            </label>
            <input
              id="fin-deposit"
              type="number"
              min={0}
              value={depositInput}
              onChange={(e) => setDepositInput(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink tabular-nums"
            />
          </div>
          <div className="flex flex-col justify-end">
            <span className="text-xs font-medium text-earth mb-1">Solde restant (calculé)</span>
            <p className="px-3 py-2 text-sm font-semibold bg-oat/80 border border-taupe/60 rounded-[4px] text-plum tabular-nums">
              {liveBalance === null ? '—' : formatPrice(liveBalance, settings.currencyLabel)}
            </p>
          </div>
        </div>

        <div>
          <label htmlFor="fin-notes" className="block text-xs font-medium text-earth mb-1">
            Notes financières (mode de règlement, date d’acompte...)
          </label>
          <input
            id="fin-notes"
            type="text"
            value={finNotes}
            onChange={(e) => setFinNotes(e.target.value)}
            placeholder="Ex. Acompte reçu en espèces ou Mobile Money (saisie manuelle)"
            className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink"
          />
        </div>

        <button
          type="submit"
          className="px-4 py-2 text-xs sm:text-sm font-medium bg-plum text-parchment rounded-[4px] hover:bg-plum-hover transition-colors cursor-pointer"
        >
          Enregistrer le suivi financier
        </button>
      </form>

      {/* Internal notes */}
      <div className="border-t border-taupe/60 pt-5 space-y-2.5">
        <label htmlFor="req-internal-notes" className="block text-sm font-medium text-ink">
          Notes internes d’atelier
        </label>
        <textarea
          id="req-internal-notes"
          rows={3}
          value={internalNotes}
          onChange={(e) => setInternalNotes(e.target.value)}
          placeholder="Stock de fils, pelotes à acheter, remarques de réalisation..."
          className="w-full px-3 py-2 text-sm bg-linen border border-taupe rounded-[4px] text-ink resize-y"
        />
        <button
          type="button"
          onClick={() => onSaveInternalNotes(request.id, internalNotes)}
          className="px-4 py-2 text-xs sm:text-sm font-medium border border-taupe text-ink rounded-[4px] hover:bg-oat transition-colors cursor-pointer"
        >
          Sauvegarder la note
        </button>
      </div>
    </div>
  );
};
