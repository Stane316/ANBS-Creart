/**
 * Corbel — composant tiers intégré.
 *
 * Source      : 21st.dev
 * Auteur      : @codeandchill
 * Licence     : NON IDENTIFIÉE
 *
 * Usage autorisé par le propriétaire le 26/12/2026 (décision D-18.1).
 * Le composant est conservé tel quel.
 *
 * CONTRAINTE DE PRÉSERVATION — l'effet visuel du composant est l'objet de la
 * recherche. Toute modification doit le préserver dans son intégralité.
 * Ne jamais le réduire, simplifier ou affaiblir pour une préférence
 * esthétique personnelle.
 *
 * Voir LICENSES.md §3 pour le détail.
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'motion/react';
import {
  Bell,
  Download,
  Eye,
  EyeOff,
  ExternalLink,
  LayoutGrid,
  List,
  LogOut,
  MessageCircle,
  Moon,
  Package,
  Pencil,
  Plus,
  RotateCcw,
  Search,
  Settings as SettingsIcon,
  ShieldAlert,
  ShoppingBag,
  Sparkles,
  Star,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { useStore } from '../../context/StoreContext';
import type {
  AtelierRequest,
  CategoryId,
  OrderStatus,
  Product,
  ShopSettings,
} from '../../types';
import {
  AVAILABILITY_LABELS,
  ORDER_STATUS_LABELS,
  PAYMENT_STATUS_LABELS,
  buildWhatsAppUrl,
  calculateFinancialBalance,
  computeDashboardMetrics,
  formatPrice,
  formatShortDate,
} from '../../utils/logic';
import { AdminProductModal } from './AdminProductModal';
import { ConfirmDialog } from '../ui/ConfirmDialog';
import {
  BACK,
  Count,
  DeltaBadge,
  Donut,
  EXPO,
  Equaliser,
  Gauge,
  Heatmap,
  MiniBars,
  MiniRing,
  Odometer,
  PillTabs,
  RevenueChart,
  RiseTitle,
  Segmented,
  Spark,
  formatFcfa,
  type RevenueBarDatum,
} from './CorbelPrimitives';
import './corbel.css';

type AdminView = 'dashboard' | 'orders' | 'products' | 'settings';
type AdminTheme = 'light' | 'dark';
type AdminPalette = 'violet' | 'pastel' | 'mono' | 'sage';
type ChannelScope = 'all' | 'selection' | 'personnalisee';
type SettingsTab = 'atelier' | 'apparence' | 'notifications' | 'securite';

const PREFS_KEY = 'anbs_admin_corbel_prefs_v1';

const STATUS_FLOW: OrderStatus[] = [
  'nouvelle',
  'en_discussion',
  'confirmee',
  'en_cours',
  'terminee',
];

const STATUS_COLOR: Record<OrderStatus, string> = {
  nouvelle: 'var(--cb-warn)',
  en_discussion: 'var(--cb-sea)',
  confirmee: 'var(--cb-primary)',
  en_cours: 'var(--cb-primary)',
  terminee: 'var(--cb-up)',
  annulee: 'var(--cb-down)',
};

const PALETTE_OPTIONS: { id: AdminPalette; label: string; swatches: [string, string, string] }[] = [
  { id: 'violet', label: 'Violet d’Atelier', swatches: ['#472952', '#cfc0e2', '#b9e2d2'] },
  { id: 'pastel', label: 'Pastel Ciel', swatches: ['#2a6f9a', '#a9d2f1', '#f6b4a3'] },
  { id: 'mono', label: 'Monochrome', swatches: ['#121212', '#8e8e89', '#e2e2de'] },
  { id: 'sage', label: 'Sauge', swatches: ['#2f6b4f', '#bfe0c4', '#ece2a8'] },
];

const MONTHS_FR = ['Juil.', 'Août', 'Sept.', 'Oct.', 'Nov.', 'Déc.'];

function readPrefs(): { theme: AdminTheme; palette: AdminPalette } {
  if (typeof window === 'undefined') return { theme: 'light', palette: 'violet' };
  try {
    const raw = window.localStorage.getItem(PREFS_KEY);
    if (!raw) return { theme: 'light', palette: 'violet' };
    const parsed = JSON.parse(raw) as Partial<{ theme: AdminTheme; palette: AdminPalette }>;
    const theme: AdminTheme = parsed.theme === 'dark' ? 'dark' : 'light';
    const palette: AdminPalette =
      parsed.palette && ['violet', 'pastel', 'mono', 'sage'].includes(parsed.palette)
        ? parsed.palette
        : 'violet';
    return { theme, palette };
  } catch {
    return { theme: 'light', palette: 'violet' };
  }
}

function csvEscape(value: string | number | null | undefined): string {
  const s = value === null || value === undefined ? '' : String(value);
  return `"${s.replace(/"/g, '""')}"`;
}

function AtelierMonogram({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path
        d="M5 18L12 5l7 13M8.2 13.4h7.6"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function initialsOf(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w.charAt(0).toUpperCase())
      .join('') || 'VA'
  );
}

function RequestDetailSheet({
  request,
  currencyLabel,
  onClose,
  onUpdateStatus,
  onUpdateFinancials,
  onUpdateNotes,
  onDeleteRequest,
}: {
  request: AtelierRequest | null;
  currencyLabel: string;
  onClose: () => void;
  onUpdateStatus: (id: string, status: OrderStatus) => void;
  onUpdateFinancials: (
    id: string,
    partial: { agreedPrice?: number | null; depositReceived?: number; notes?: string }
  ) => void;
  onUpdateNotes: (id: string, notes: string) => void;
  onDeleteRequest: (req: AtelierRequest) => void;
}) {
  const [agreedInput, setAgreedInput] = useState('');
  const [depositInput, setDepositInput] = useState('');
  const [finNotes, setFinNotes] = useState('');
  const [internalNotes, setInternalNotes] = useState('');

  useEffect(() => {
    if (!request) return;
    setAgreedInput(
      request.financial.agreedPrice !== null ? String(request.financial.agreedPrice) : ''
    );
    setDepositInput(String(request.financial.depositReceived ?? 0));
    setFinNotes(request.financial.notes ?? '');
    setInternalNotes(request.internalNotes ?? '');
  }, [request]);

  useEffect(() => {
    if (!request) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [request, onClose]);

  const activeIdx = request ? STATUS_FLOW.indexOf(request.status) : -1;
  const parsedAgreed = agreedInput.trim() === '' ? null : Math.max(0, Number(agreedInput));
  const parsedDeposit = Math.max(0, Number(depositInput) || 0);
  const liveBalance = calculateFinancialBalance(
    parsedAgreed !== null && Number.isFinite(parsedAgreed) ? parsedAgreed : null,
    parsedDeposit
  );

  const waUrl = request
    ? buildWhatsAppUrl(
        request.customerPhone || '2290162108953',
        `Bonjour ${request.customerName},\nConcernant votre demande ${request.reference} chez ANBS’ Créart :\nStatut actuel : ${ORDER_STATUS_LABELS[request.status]}.`
      )
    : '#';

  return (
    <AnimatePresence>
      {request && (
        <>
          <motion.div
            key="sheet-backdrop"
            className="fixed inset-0 z-50 bg-black/35"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.aside
            key="sheet-panel"
            role="dialog"
            aria-modal="true"
            aria-label={`Détail de la demande ${request.reference}`}
            className="cb-float cb-scroll fixed right-3 top-3 bottom-3 z-50 flex w-[min(460px,calc(100vw-24px))] flex-col overflow-y-auto rounded-[24px] p-5 sm:p-6 text-[var(--cb-text)]"
            initial={{ x: '106%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '106%', opacity: 0.8 }}
            transition={{ duration: 0.36, ease: EXPO }}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--cb-line)] pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.12em] cb-faint">
                  {request.type === 'personnalisee' ? 'Commande sur mesure' : 'Sélection catalogue'}
                </p>
                <h2 className="mt-0.5 text-xl font-bold tracking-[-0.02em]">
                  {request.reference}
                </h2>
                <p className="mt-0.5 text-xs cb-muted">
                  Reçue le {formatShortDate(request.createdAt)} · {request.city || 'Ville non précisée'}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le panneau"
                className="cb-btn cb-btn-sm !w-9 !px-0"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* 5-step progress stepper */}
            <div className="mt-4 rounded-2xl bg-[var(--cb-well)] p-3.5">
              <div className="flex items-center justify-between gap-1">
                {STATUS_FLOW.map((step, i) => {
                  const done = activeIdx >= i && request.status !== 'annulee';
                  return (
                    <div key={step} className="flex flex-1 items-center gap-1 last:flex-none">
                      <button
                        type="button"
                        onClick={() => onUpdateStatus(request.id, step)}
                        title={`Passer à : ${ORDER_STATUS_LABELS[step]}`}
                        className={`h-6 w-6 rounded-full text-[10px] font-bold transition-colors ${
                          done
                            ? 'bg-[var(--cb-primary)] text-[var(--cb-on-pill)]'
                            : 'bg-[var(--cb-glass-3)] cb-faint'
                        }`}
                      >
                        {i + 1}
                      </button>
                      {i < STATUS_FLOW.length - 1 && (
                        <span
                          className={`h-[2px] flex-1 rounded-full ${
                            activeIdx > i && request.status !== 'annulee'
                              ? 'bg-[var(--cb-primary)]'
                              : 'bg-[var(--cb-line-2)]'
                          }`}
                        />
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ background: STATUS_COLOR[request.status] }}
                  />
                  {ORDER_STATUS_LABELS[request.status]}
                </span>
                <select
                  aria-label="Changer le statut de la demande"
                  value={request.status}
                  onChange={(e) => onUpdateStatus(request.id, e.target.value as OrderStatus)}
                  className="cb-input !h-8 !w-auto !rounded-full !px-3 text-xs font-semibold"
                >
                  {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((st) => (
                    <option key={st} value={st}>
                      {ORDER_STATUS_LABELS[st]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Client contact */}
            <div className="mt-4 space-y-2 rounded-2xl border border-[var(--cb-line)] p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-bold">{request.customerName}</p>
                  <p className="text-xs cb-muted">{request.customerPhone || 'Sans téléphone'}</p>
                  {request.customerEmail && (
                    <p className="text-xs cb-faint">{request.customerEmail}</p>
                  )}
                </div>
                {request.customerPhone && (
                  <a
                    href={waUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="cb-btn cb-btn-sm cb-btn-ink"
                  >
                    <MessageCircle size={14} aria-hidden="true" />
                    WhatsApp
                  </a>
                )}
              </div>
              {request.notes && (
                <p className="pt-2 text-xs leading-relaxed cb-muted border-t border-[var(--cb-line)]">
                  « {request.notes} »
                </p>
              )}
            </div>

            {/* Items or Custom Details */}
            <div className="mt-4 rounded-2xl border border-[var(--cb-line)] p-4">
              <p className="text-xs font-bold uppercase tracking-[0.08em] cb-faint">
                Détail de la création
              </p>
              {request.type === 'personnalisee' && request.customDetails ? (
                <dl className="mt-2.5 grid grid-cols-2 gap-x-4 gap-y-2 text-xs">
                  <div>
                    <dt className="cb-faint">Type</dt>
                    <dd className="font-semibold">{request.customDetails.creationType}</dd>
                  </div>
                  <div>
                    <dt className="cb-faint">Quantité</dt>
                    <dd className="font-semibold">{request.customDetails.quantity}</dd>
                  </div>
                  <div>
                    <dt className="cb-faint">Mensurations</dt>
                    <dd className="font-semibold">
                      {request.customDetails.dimensions || 'À confirmer'}
                    </dd>
                  </div>
                  <div>
                    <dt className="cb-faint">Teintes</dt>
                    <dd className="font-semibold">
                      {request.customDetails.colorPreference || 'Libres'}
                    </dd>
                  </div>
                  {request.customDetails.indicativeBudget && (
                    <div className="col-span-2">
                      <dt className="cb-faint">Budget indicatif annoncé</dt>
                      <dd className="font-semibold">{request.customDetails.indicativeBudget}</dd>
                    </div>
                  )}
                  {request.customDetails.inspirationProductName && (
                    <div className="col-span-2">
                      <dt className="cb-faint">Modèle d’inspiration</dt>
                      <dd className="font-semibold">
                        {request.customDetails.inspirationProductName}
                      </dd>
                    </div>
                  )}
                </dl>
              ) : (
                <ul className="mt-2.5 space-y-2 text-xs">
                  {request.items.map((it, idx) => (
                    <li
                      key={`${it.productId}-${idx}`}
                      className="flex items-center justify-between gap-2 border-b border-[var(--cb-line)] pb-2 last:border-b-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <p className="truncate font-semibold">{it.productName}</p>
                        <p className="cb-faint">
                          {it.variantLabel} × {it.quantity}
                        </p>
                      </div>
                      <span className="shrink-0 font-semibold tabular-nums">
                        {formatPrice(it.unitPrice * it.quantity, currencyLabel)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Financials editor */}
            <div className="mt-4 rounded-2xl border border-[var(--cb-line)] p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase tracking-[0.08em] cb-faint">
                  Suivi financier ({currencyLabel})
                </p>
                <span className="rounded-full bg-[var(--cb-primary-soft)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--cb-primary-ink)]">
                  {PAYMENT_STATUS_LABELS[request.financial.paymentStatus]}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="sh-agreed" className="mb-1 block text-[11px] font-medium cb-muted">
                    Prix convenu
                  </label>
                  <input
                    id="sh-agreed"
                    type="number"
                    min={0}
                    value={agreedInput}
                    onChange={(e) => setAgreedInput(e.target.value)}
                    placeholder="Ex: 15000"
                    className="cb-input !h-9 text-xs tabular-nums"
                  />
                </div>
                <div>
                  <label htmlFor="sh-deposit" className="mb-1 block text-[11px] font-medium cb-muted">
                    Acompte reçu
                  </label>
                  <input
                    id="sh-deposit"
                    type="number"
                    min={0}
                    value={depositInput}
                    onChange={(e) => setDepositInput(e.target.value)}
                    className="cb-input !h-9 text-xs tabular-nums"
                  />
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-[var(--cb-well)] px-3 py-2 text-xs">
                <span className="cb-muted">Reste à percevoir</span>
                <b className="tabular-nums">
                  {liveBalance === null ? 'À définir' : formatPrice(liveBalance, currencyLabel)}
                </b>
              </div>
              <div>
                <label htmlFor="sh-fin-notes" className="mb-1 block text-[11px] font-medium cb-muted">
                  Remarque paiement
                </label>
                <input
                  id="sh-fin-notes"
                  type="text"
                  value={finNotes}
                  onChange={(e) => setFinNotes(e.target.value)}
                  placeholder="Ex: Acompte Mobile Money confirmé"
                  className="cb-input !h-9 text-xs"
                />
              </div>
              <button
                type="button"
                onClick={() =>
                  onUpdateFinancials(request.id, {
                    agreedPrice:
                      parsedAgreed !== null && Number.isFinite(parsedAgreed) ? parsedAgreed : null,
                    depositReceived: parsedDeposit,
                    notes: finNotes.trim(),
                  })
                }
                className="cb-btn cb-btn-sm cb-btn-ink w-full"
              >
                Enregistrer le suivi financier
              </button>
            </div>

            {/* Internal notes */}
            <div className="mt-4 rounded-2xl border border-[var(--cb-line)] p-4 space-y-2.5">
              <label htmlFor="sh-notes" className="block text-xs font-bold uppercase tracking-[0.08em] cb-faint">
                Notes d’atelier (internes)
              </label>
              <textarea
                id="sh-notes"
                rows={3}
                value={internalNotes}
                onChange={(e) => setInternalNotes(e.target.value)}
                placeholder="Fils réservés, date de remise prévue…"
                className="cb-textarea text-xs resize-y"
              />
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onDeleteRequest(request)}
                  className="cb-btn cb-btn-sm cb-btn-ghost !text-[var(--cb-down)]"
                >
                  <Trash2 size={14} aria-hidden="true" />
                  Supprimer
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateNotes(request.id, internalNotes)}
                  className="cb-btn cb-btn-sm"
                >
                  Sauvegarder la note
                </button>
              </div>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

export function CorbelAdminDashboard() {
  const {
    state,
    navigate,
    lockAdminDemo,
    upsertProduct,
    deleteProduct,
    toggleProductPublication,
    toggleProductFeatured,
    updateRequestStatus,
    updateRequestInternalNotes,
    updateRequestFinancials,
    deleteRequest,
    updateSettings,
    resetDemoData,
    pushToast,
  } = useStore();

  const reduce = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  const [prefs, setPrefs] = useState(readPrefs);
  const { theme, palette } = prefs;

  useEffect(() => {
    try {
      window.localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota issues
    }
  }, [prefs]);

  const setTheme = useCallback(
    (next: AdminTheme, trigger?: HTMLElement | null) => {
      if (next === theme) return;
      const flip = () => {
        if (rootRef.current) rootRef.current.dataset.theme = next;
        setPrefs((p) => ({ ...p, theme: next }));
      };
      const doc = document as Document & {
        startViewTransition?: (cb: () => void) => { ready: Promise<void> };
      };
      if (!doc.startViewTransition || reduce || !trigger) {
        flip();
        return;
      }
      const r = trigger.getBoundingClientRect();
      const x = r.left + r.width / 2;
      const y = r.top + r.height / 2;
      const end = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );
      doc
        .startViewTransition(flip)
        .ready.then(() => {
          document.documentElement.animate(
            { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${end}px at ${x}px ${y}px)`] },
            {
              duration: 560,
              easing: 'cubic-bezier(.65,0,.35,1)',
              pseudoElement: '::view-transition-new(root)',
            }
          );
        })
        .catch(() => {});
    },
    [theme, reduce]
  );

  const setPalette = useCallback((next: AdminPalette) => {
    setPrefs((p) => ({ ...p, palette: next }));
  }, []);

  const [view, setView] = useState<AdminView>('dashboard');
  const [scope, setScope] = useState<ChannelScope>('all');
  const [bellOpen, setBellOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(() => new Set());

  // Orders state
  const [orderStatusFilter, setOrderStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [orderTypeFilter, setOrderTypeFilter] = useState<ChannelScope>('all');
  const [orderQuery, setOrderQuery] = useState('');
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null);

  // Products state
  const [prodQuery, setProdQuery] = useState('');
  const [prodCategory, setProdCategory] = useState<CategoryId | 'all'>('all');
  const [prodLayout, setProdLayout] = useState<'grid' | 'table'>('grid');
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Confirm dialogs
  const [pendingDeleteProduct, setPendingDeleteProduct] = useState<Product | null>(null);
  const [pendingDeleteRequest, setPendingDeleteRequest] = useState<AtelierRequest | null>(null);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);

  // Settings form
  const [settingsTab, setSettingsTab] = useState<SettingsTab>('atelier');
  const [settingsDraft, setSettingsDraft] = useState<ShopSettings>(state.settings);
  const [notifNewOrder, setNotifNewOrder] = useState(true);
  const [notifCustomQuote, setNotifCustomQuote] = useState(true);
  const [notifWeeklySummary, setNotifWeeklySummary] = useState(false);

  useEffect(() => {
    setSettingsDraft(state.settings);
  }, [state.settings]);

  const settingsDirty = useMemo(
    () => JSON.stringify(settingsDraft) !== JSON.stringify(state.settings),
    [settingsDraft, state.settings]
  );

  // Notifications from real store requests
  const notifications = useMemo(
    () =>
      state.requests
        .filter((r) => r.status === 'nouvelle' || r.status === 'en_discussion')
        .slice(0, 6),
    [state.requests]
  );
  const unreadCount = useMemo(
    () => notifications.filter((n) => !readIds.has(n.id)).length,
    [notifications, readIds]
  );

  useEffect(() => {
    if (!bellOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setBellOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!(e.target as HTMLElement).closest('[data-cb-bell]')) setBellOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [bellOpen]);

  // Scoped requests for Dashboard analytics
  const scopedRequests = useMemo(() => {
    if (scope === 'all') return state.requests;
    return state.requests.filter((r) => r.type === scope);
  }, [state.requests, scope]);

  const metrics = useMemo(
    () => computeDashboardMetrics(state.products, scopedRequests),
    [state.products, scopedRequests]
  );

  const openRequestsCount = useMemo(
    () =>
      state.requests.filter(
        (r) => r.status === 'nouvelle' || r.status === 'en_discussion' || r.status === 'en_cours'
      ).length,
    [state.requests]
  );

  // Honest workshop health score (0-100) derived from store data
  const workshopScore = useMemo(() => {
    const pubRatio =
      metrics.totalProducts > 0 ? metrics.publishedProducts / metrics.totalProducts : 0;
    const payRatio =
      metrics.totalAgreedRevenue > 0
        ? Math.min(1, metrics.totalDepositsReceived / metrics.totalAgreedRevenue)
        : 0.5;
    const activeBase = Math.max(1, metrics.totalRequests);
    const fulfillmentRatio =
      (metrics.completedOrders + metrics.inProgressOrders * 0.65) / activeBase;
    return Math.round(Math.min(100, pubRatio * 35 + payRatio * 40 + fulfillmentRatio * 25));
  }, [metrics]);

  // Monthly revenue chart computed from real requests (last 6 months of 2026)
  const monthlyData: RevenueBarDatum[] = useMemo(() => {
    const buckets: RevenueBarDatum[] = MONTHS_FR.map((label) => ({
      label,
      agreed: 0,
      collected: 0,
      count: 0,
    }));
    for (const req of scopedRequests) {
      if (req.status === 'annulee') continue;
      const d = new Date(req.createdAt);
      const monthIdx = d.getMonth(); // 0-11; Jul=6 .. Dec=11
      const bucketIdx = Math.max(0, Math.min(5, monthIdx - 6));
      const b = buckets[bucketIdx];
      if (!b) continue;
      b.count += 1;
      b.agreed += req.financial.agreedPrice ?? 0;
      b.collected += req.financial.depositReceived ?? 0;
    }
    return buckets;
  }, [scopedRequests]);

  // Activity heatmap derived from real request timestamps (weekday × daypart)
  const heatMatrix = useMemo(() => {
    const mat: number[][] = [
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
      [0, 0, 0, 0, 0, 0, 0],
    ];
    for (const req of scopedRequests) {
      const dt = new Date(req.createdAt);
      const jsDay = dt.getDay(); // 0 Sun..6 Sat
      const col = jsDay === 0 ? 6 : jsDay - 1;
      const hr = dt.getHours();
      const row = hr < 11 ? 0 : hr < 14 ? 1 : hr < 18 ? 2 : 3;
      mat[row][col] += 1;
    }
    return mat;
  }, [scopedRequests]);

  // Category donut from real state.products
  const categoryDonut = useMemo(() => {
    const paletteColors = ['var(--cb-c1)', 'var(--cb-c2)', 'var(--cb-c3)', 'var(--cb-c4)'];
    return state.categories.map((cat, idx) => ({
      label: cat.name,
      value: state.products.filter((p) => p.categoryId === cat.id).length,
      color: paletteColors[idx % paletteColors.length] ?? 'var(--cb-c1)',
    }));
  }, [state.categories, state.products]);

  const paidRatio =
    metrics.totalAgreedRevenue > 0
      ? Math.min(1, metrics.totalDepositsReceived / metrics.totalAgreedRevenue)
      : 0;

  // Filtered Orders
  const filteredRequests = useMemo(() => {
    const q = orderQuery.trim().toLowerCase();
    return state.requests.filter((r) => {
      if (orderStatusFilter !== 'all' && r.status !== orderStatusFilter) return false;
      if (orderTypeFilter !== 'all' && r.type !== orderTypeFilter) return false;
      if (!q) return true;
      return `${r.reference} ${r.customerName} ${r.city} ${r.customerPhone}`
        .toLowerCase()
        .includes(q);
    });
  }, [state.requests, orderQuery, orderStatusFilter, orderTypeFilter]);

  const orderStatusCounts = useMemo(() => {
    const counts: Partial<Record<OrderStatus | 'all', number>> = {
      all: state.requests.length,
    };
    for (const r of state.requests) {
      counts[r.status] = (counts[r.status] ?? 0) + 1;
    }
    return counts;
  }, [state.requests]);

  // Filtered Products
  const filteredProducts = useMemo(() => {
    const q = prodQuery.trim().toLowerCase();
    return state.products.filter((p) => {
      if (prodCategory !== 'all' && p.categoryId !== prodCategory) return false;
      if (!q) return true;
      return `${p.name} ${p.shortDescription} ${p.materials}`.toLowerCase().includes(q);
    });
  }, [state.products, prodQuery, prodCategory]);

  const selectedRequest = useMemo(
    () => state.requests.find((r) => r.id === selectedRequestId) ?? null,
    [state.requests, selectedRequestId]
  );

  const exportCsv = () => {
    const header = [
      'Référence',
      'Date',
      'Client',
      'Téléphone',
      'Ville',
      'Type',
      'Statut',
      'Prix convenu (FCFA)',
      'Acompte reçu (FCFA)',
      'Reste à percevoir (FCFA)',
    ];
    const rows = scopedRequests.map((r) => {
      const bal = calculateFinancialBalance(r.financial.agreedPrice, r.financial.depositReceived);
      return [
        r.reference,
        formatShortDate(r.createdAt),
        r.customerName,
        r.customerPhone,
        r.city,
        r.type === 'personnalisee' ? 'Sur mesure' : 'Sélection',
        ORDER_STATUS_LABELS[r.status],
        r.financial.agreedPrice ?? '',
        r.financial.depositReceived,
        bal ?? '',
      ]
        .map(csvEscape)
        .join(';');
    });
    const csv = `\uFEFF${header.map(csvEscape).join(';')}\n${rows.join('\n')}`;
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `anbs-creart-demandes-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    pushToast('Export CSV généré (FCFA).', 'success');
  };

  const viewTitles: Record<AdminView, string> = {
    dashboard: 'Tableau de bord',
    orders: 'Demandes & commandes',
    products: 'Catalogue créations',
    settings: 'Paramètres atelier',
  };

  const go = (next: AdminView) => {
    setView(next);
    setBellOpen(false);
    mainRef.current?.scrollTo({ top: 0 });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        ref={rootRef}
        data-theme={theme}
        data-palette={palette}
        className="cb relative isolate min-h-screen w-full overflow-x-clip lg:h-[100dvh] lg:overflow-hidden"
      >
        <div
          className="cb-mesh pointer-events-none fixed inset-0 -z-10 overflow-hidden lg:absolute"
          aria-hidden="true"
        >
          <i />
          <i />
          <i />
        </div>

        <div className="relative mx-auto flex min-h-screen w-full max-w-[100rem] flex-col lg:h-full lg:min-h-0">
          {/* Floating Left Dock (lg+) / Bottom Dock (mobile) */}
          <div className="fixed inset-x-0 bottom-[max(12px,env(safe-area-inset-bottom))] z-40 flex justify-center lg:absolute lg:inset-x-auto lg:bottom-0 lg:left-5 lg:top-0 lg:items-center">
            <motion.nav
              aria-label="Outils d’administration"
              data-cb-bell=""
              className="cb-dock-shell relative flex items-center gap-1 rounded-full bg-[var(--cb-dock)] p-1.5 text-[var(--cb-on-dock)] shadow-[0_20px_40px_-18px_rgba(20,10,30,0.52)] lg:flex-col lg:p-2 [.cb[data-theme=dark]_&]:shadow-[inset_0_0_0_1px_var(--cb-line),0_20px_40px_-18px_rgba(0,0,0,0.62)]"
              initial={reduce ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, ease: EXPO }}
            >
              <button
                type="button"
                onClick={() => go('dashboard')}
                aria-current={view === 'dashboard' ? 'page' : undefined}
                aria-label="Tableau de bord"
                className="cb-dock-btn cb-mobile-only"
              >
                <AtelierMonogram className="h-[18px] w-[18px]" />
              </button>
              <button
                type="button"
                onClick={() => go('orders')}
                aria-current={view === 'orders' ? 'page' : undefined}
                aria-label={`Demandes, ${openRequestsCount} en cours`}
                className="cb-dock-btn cb-mobile-only"
              >
                <ShoppingBag size={18} aria-hidden="true" />
                {openRequestsCount > 0 && (
                  <span className="absolute right-0 top-0.5 h-[18px] min-w-[18px] rounded-full bg-[var(--cb-coral)] px-[5px] text-center text-[10.5px] font-bold leading-[18px] text-[#1f1524]">
                    {openRequestsCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => go('products')}
                aria-current={view === 'products' ? 'page' : undefined}
                aria-label="Catalogue"
                className="cb-dock-btn cb-mobile-only"
              >
                <Package size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => go('settings')}
                aria-current={view === 'settings' ? 'page' : undefined}
                aria-label="Paramètres"
                className="cb-dock-btn"
              >
                <SettingsIcon size={18} aria-hidden="true" />
                <span className="cb-tipr">Paramètres</span>
              </button>

              <span
                className="mx-1 h-5 w-px bg-white/15 lg:mx-2.5 lg:my-1 lg:h-px lg:w-auto"
                aria-hidden="true"
              />

              <button
                type="button"
                onClick={() => setBellOpen((o) => !o)}
                aria-label="Notifications"
                aria-expanded={bellOpen}
                aria-haspopup="dialog"
                className="cb-dock-btn"
              >
                <Bell size={18} aria-hidden="true" />
                {unreadCount > 0 && (
                  <span
                    className="absolute right-[10px] top-[9px] h-2 w-2 rounded-full bg-[var(--cb-down)] shadow-[0_0_0_2px_var(--cb-dock)]"
                    aria-hidden="true"
                  />
                )}
                <span className="cb-tipr">Notifications</span>
              </button>

              <button
                type="button"
                onClick={(e) => setTheme(theme === 'dark' ? 'light' : 'dark', e.currentTarget)}
                aria-label={theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'}
                className="cb-dock-btn"
              >
                <motion.span
                  key={theme}
                  className="inline-flex"
                  initial={reduce ? false : { opacity: 0, scale: 0.78 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: BACK }}
                >
                  {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
                </motion.span>
                <span className="cb-tipr">{theme === 'dark' ? 'Thème clair' : 'Thème sombre'}</span>
              </button>

              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                aria-label="Ouvrir la vitrine publique"
                className="cb-dock-btn cb-desktop-only"
              >
                <ExternalLink size={17} aria-hidden="true" />
                <span className="cb-tipr">Voir la vitrine</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  lockAdminDemo();
                  pushToast('Session atelier verrouillée.', 'neutral');
                }}
                aria-label="Verrouiller et se déconnecter"
                className="cb-dock-btn"
              >
                <LogOut size={17} aria-hidden="true" />
                <span className="cb-tipr">Déconnexion</span>
              </button>

              {/* Notifications popover */}
              <AnimatePresence>
                {bellOpen && (
                  <div className="absolute bottom-[calc(100%+12px)] left-1/2 w-[min(350px,calc(100vw-24px))] -translate-x-1/2 lg:bottom-auto lg:left-[calc(100%+14px)] lg:top-1/2 lg:translate-x-0 lg:-translate-y-1/2">
                    <motion.div
                      role="dialog"
                      aria-label="Notifications de l’atelier"
                      className="cb-float overflow-hidden rounded-[22px] text-[var(--cb-text)]"
                      initial={{ opacity: 0, scale: 0.95, y: 8 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97, y: 4, transition: { duration: 0.15 } }}
                      transition={{ duration: 0.28, ease: BACK }}
                    >
                      <div className="flex items-center justify-between border-b border-[var(--cb-line)] px-4 py-3">
                        <b className="text-sm font-bold">Notifications</b>
                        <button
                          type="button"
                          onClick={() => setReadIds(new Set(notifications.map((n) => n.id)))}
                          className="text-xs font-semibold text-[var(--cb-primary-ink)] hover:underline"
                        >
                          Tout marquer lu
                        </button>
                      </div>
                      {notifications.length === 0 ? (
                        <p className="px-4 py-6 text-center text-xs cb-muted">
                          Aucune nouvelle demande en attente.
                        </p>
                      ) : (
                        <ul className="m-0 list-none p-0 max-h-[300px] overflow-y-auto">
                          {notifications.map((n) => {
                            const isNew = !readIds.has(n.id);
                            return (
                              <li key={n.id}>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setReadIds((prev) => new Set(prev).add(n.id));
                                    setBellOpen(false);
                                    setView('orders');
                                    setSelectedRequestId(n.id);
                                  }}
                                  className={`flex w-full items-start gap-3 border-b border-[var(--cb-line)] px-4 py-3 text-left transition-colors last:border-b-0 hover:bg-[var(--cb-well)] ${
                                    isNew
                                      ? 'bg-[color-mix(in_srgb,var(--cb-primary-soft)_50%,transparent)]'
                                      : ''
                                  }`}
                                >
                                  <span className="cb-well grid h-8 w-8 shrink-0 place-items-center rounded-full text-[var(--cb-primary)]">
                                    <Sparkles size={14} aria-hidden="true" />
                                  </span>
                                  <span className="min-w-0 flex-1">
                                    <span className="block text-xs font-semibold truncate">
                                      {n.customerName} · {n.reference}
                                    </span>
                                    <span className="block text-[11px] cb-muted">
                                      {ORDER_STATUS_LABELS[n.status]} · {formatShortDate(n.createdAt)}
                                    </span>
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </motion.div>
                  </div>
                )}
              </AnimatePresence>
            </motion.nav>
          </div>

          {/* Top Bar */}
          <header className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 pb-3 pt-4 sm:px-6 lg:grid-cols-[auto_1fr_auto] lg:gap-5 lg:pb-4 lg:pl-[104px] lg:pr-7 lg:pt-[22px]">
            <button
              type="button"
              onClick={() => go('dashboard')}
              className="inline-flex min-w-0 items-center gap-2.5 rounded-[14px] text-left"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-[13px] bg-[var(--cb-pill)] text-[var(--cb-on-pill)]">
                <AtelierMonogram className="h-5 w-5" />
              </span>
              <span className="grid min-w-0 leading-[1.2]">
                <b className="truncate text-[16px] font-bold tracking-[-0.02em]">
                  {state.settings.brandName}
                </b>
                <small className="cb-muted whitespace-nowrap text-[11.5px] max-xl:hidden">
                  Espace Atelier · Démo locale
                </small>
              </span>
            </button>

            <div className="hidden min-w-0 justify-self-center lg:block">
              <PillTabs<AdminView>
                variant="ink"
                label="Navigation de l’administration"
                value={view}
                onSelect={go}
                items={[
                  { id: 'dashboard', label: 'Tableau de bord' },
                  { id: 'orders', label: 'Demandes', count: openRequestsCount },
                  { id: 'products', label: 'Produits', count: state.products.length },
                  { id: 'settings', label: 'Paramètres' },
                ]}
              />
            </div>

            <div className="flex items-center gap-2.5 justify-self-end">
              <button
                type="button"
                onClick={() => navigate({ page: 'home' })}
                className="cb-btn cb-btn-sm max-sm:hidden"
              >
                <ExternalLink size={14} aria-hidden="true" />
                <span>Vitrine</span>
              </button>
              <span
                className="grid h-10 w-10 place-items-center rounded-full bg-[var(--cb-pill)] text-xs font-bold text-[var(--cb-on-pill)] shadow-[0_0_0_2px_var(--cb-glass-2)]"
                title={state.settings.artisanName}
              >
                {initialsOf(state.settings.artisanName)}
              </span>
            </div>
          </header>

          {/* Main scrollable content */}
          <main
            ref={mainRef}
            className="cb-scroll min-w-0 flex-1 px-4 pb-[118px] sm:px-6 lg:overflow-y-auto lg:pb-10 lg:pl-[104px] lg:pr-7"
          >
            {/* View header */}
            <div className="mb-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <RiseTitle key={view} text={viewTitles[view]} />

              {view === 'dashboard' && (
                <Segmented<ChannelScope>
                  label="Filtrer par canal"
                  value={scope}
                  onChange={setScope}
                  items={[
                    { id: 'all', label: 'Vue d’ensemble' },
                    { id: 'selection', label: 'Sélection' },
                    { id: 'personnalisee', label: 'Sur-mesure' },
                  ]}
                />
              )}

              <div
                className="ml-auto inline-flex h-[34px] items-center gap-2 rounded-full bg-[var(--cb-mint)] pl-3 pr-3.5 text-[12.5px] font-semibold text-[#1f1524] [.cb[data-palette=mono][data-theme=dark]_&]:bg-[var(--cb-glass-2)] [.cb[data-palette=mono][data-theme=dark]_&]:text-[var(--cb-text)]"
                title="Demandes actives actuellement dans l’atelier"
              >
                <span className="cb-ping relative h-[7px] w-[7px] rounded-full bg-current" aria-hidden="true" />
                <Odometer value={openRequestsCount} />
                <span className="font-medium max-sm:hidden">
                  demande{openRequestsCount > 1 ? 's' : ''} active{openRequestsCount > 1 ? 's' : ''}
                </span>
              </div>
            </div>

            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={view}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.24, ease: EXPO }}
              >
                {/* ─── DASHBOARD VIEW ───────────────────────────── */}
                {view === 'dashboard' && (
                  <div className="space-y-4">
                    {/* Sub-toolbar */}
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs cb-muted">
                        Chiffres calculés en direct à partir des {scopedRequests.length} demande
                        {scopedRequests.length > 1 ? 's' : ''} et {state.products.length} créations
                        enregistrées en local.
                      </p>
                      <button type="button" onClick={exportCsv} className="cb-btn cb-btn-sm">
                        <Download size={14} aria-hidden="true" />
                        Exporter CSV (FCFA)
                      </button>
                    </div>

                    {/* 4 Tonal KPI Tiles */}
                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-4">
                      <div className="cb-tile cb-sky p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold cb-muted">Revenu convenu</span>
                          <DeltaBadge label={`${scopedRequests.length} dos.`} />
                        </div>
                        <div className="text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                          <Count
                            value={metrics.totalAgreedRevenue}
                            format={(n) => formatFcfa(n)}
                          />
                        </div>
                        <MiniBars values={monthlyData.map((m) => m.agreed)} />
                      </div>

                      <div className="cb-tile cb-mint p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold cb-muted">Acomptes encaissés</span>
                          <DeltaBadge label={`${Math.round(paidRatio * 100)}%`} />
                        </div>
                        <div className="text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                          <Count
                            value={metrics.totalDepositsReceived}
                            format={(n) => formatFcfa(n)}
                          />
                        </div>
                        <Spark values={monthlyData.map((m) => m.collected)} />
                      </div>

                      <div className="cb-tile cb-lemon p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold cb-muted">Reste à percevoir</span>
                          <DeltaBadge
                            label={metrics.totalOutstandingBalance > 0 ? 'À suivre' : 'Soldé'}
                            down={metrics.totalOutstandingBalance > 0}
                          />
                        </div>
                        <div className="text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                          <Count
                            value={metrics.totalOutstandingBalance}
                            format={(n) => formatFcfa(n)}
                          />
                        </div>
                        <MiniRing ratio={paidRatio} />
                      </div>

                      <div className="cb-tile cb-coral p-5 flex flex-col justify-between gap-4">
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-xs font-semibold cb-muted">Modèles publiés</span>
                          <DeltaBadge label={`${metrics.publishedProducts}/${metrics.totalProducts}`} />
                        </div>
                        <div className="text-[26px] font-bold leading-none tracking-[-0.03em] tabular-nums">
                          <Count
                            value={metrics.publishedProducts}
                            format={(n) => `${Math.round(n)} pièces`}
                          />
                        </div>
                        <Equaliser
                          bars={state.categories.map((c) => {
                            const count = state.products.filter((p) => p.categoryId === c.id).length;
                            return Math.max(0.25, count / Math.max(1, state.products.length / 2));
                          })}
                        />
                      </div>
                    </div>

                    {/* Main Analytics Grid: Ocean Gauge + RevenueChart */}
                    <div className="grid grid-cols-1 gap-4 xl:grid-cols-[310px_minmax(0,1fr)]">
                      <div className="cb-ocean p-5 flex flex-col justify-between gap-5">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.1em] cb-faint">
                            Score d’atelier
                          </p>
                          <h2 className="mt-1 text-lg font-bold tracking-[-0.02em]">
                            Dynamique globale
                          </h2>
                        </div>
                        <Gauge score={workshopScore} />
                        <p className="text-xs leading-relaxed cb-muted">
                          Calculé à partir du taux de publication ({metrics.publishedProducts}/
                          {metrics.totalProducts}), des encaissements ({Math.round(paidRatio * 100)}
                          %) et de l’avancement des commandes.
                        </p>
                        <button
                          type="button"
                          onClick={() => go('orders')}
                          className="inline-flex h-10 items-center justify-center rounded-full bg-white/14 px-4 text-xs font-semibold text-white transition-colors hover:bg-white/22"
                        >
                          Ouvrir la file des demandes
                        </button>
                      </div>

                      <div className="cb-pane p-5 sm:p-6">
                        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                          <div>
                            <h2 className="text-base font-bold tracking-[-0.015em]">
                              Activité financière mensuelle (FCFA)
                            </h2>
                            <p className="mt-0.5 text-xs cb-muted">
                              Revenus convenus vs acomptes encaissés sur le second semestre 2026
                              (sur la base des demandes enregistrées).
                            </p>
                          </div>
                          <span className="rounded-full bg-[var(--cb-primary-soft)] px-2.5 py-1 text-[11px] font-bold text-[var(--cb-primary-ink)]">
                            Données locales
                          </span>
                        </div>
                        <RevenueChart data={monthlyData} />
                      </div>
                    </div>

                    {/* Bottom Grid: Heatmap + Donut */}
                    <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                      <div className="cb-pane p-5 sm:p-6">
                        <div className="mb-4">
                          <h2 className="text-base font-bold tracking-[-0.015em]">
                            Répartition horaire des demandes
                          </h2>
                          <p className="mt-0.5 text-xs cb-muted">
                            Jours et créneaux de réception issus des horodatages réels.
                          </p>
                        </div>
                        <Heatmap matrix={heatMatrix} />
                      </div>

                      <div className="cb-pane p-5 sm:p-6">
                        <div className="mb-4 flex items-center justify-between gap-2">
                          <div>
                            <h2 className="text-base font-bold tracking-[-0.015em]">
                              Répartition du catalogue
                            </h2>
                            <p className="mt-0.5 text-xs cb-muted">
                              Nombre réel de créations par catégorie ANBS’ Créart.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => go('products')}
                            className="cb-btn cb-btn-sm"
                          >
                            Gérer
                          </button>
                        </div>
                        <Donut
                          parts={categoryDonut}
                          totalValue={state.products.length}
                          totalLabel="créations"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* ─── ORDERS VIEW ──────────────────────────────── */}
                {view === 'orders' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <Segmented<ChannelScope>
                          small
                          label="Filtrer par type de demande"
                          value={orderTypeFilter}
                          onChange={setOrderTypeFilter}
                          items={[
                            { id: 'all', label: 'Toutes' },
                            { id: 'selection', label: 'Sélection' },
                            { id: 'personnalisee', label: 'Sur-mesure' },
                          ]}
                        />
                      </div>

                      <div className="flex items-center gap-2 w-full sm:w-auto">
                        <div className="relative flex-1 sm:w-64">
                          <Search
                            size={14}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 cb-faint"
                            aria-hidden="true"
                          />
                          <input
                            type="search"
                            value={orderQuery}
                            onChange={(e) => setOrderQuery(e.target.value)}
                            placeholder="Rechercher client, réf., ville…"
                            className="cb-input cb-input-pl h-9 text-xs"
                          />
                        </div>
                        <button type="button" onClick={exportCsv} className="cb-btn cb-btn-sm">
                          <Download size={14} aria-hidden="true" />
                          <span className="max-sm:hidden">CSV</span>
                        </button>
                      </div>
                    </div>

                    {/* Status filter strip */}
                    <div className="cb-noscroll flex items-center gap-1.5 overflow-x-auto pb-1">
                      {(
                        [
                          'all',
                          'nouvelle',
                          'en_discussion',
                          'confirmee',
                          'en_cours',
                          'terminee',
                          'annulee',
                        ] as const
                      ).map((st) => {
                        const active = orderStatusFilter === st;
                        const label = st === 'all' ? 'Tous les statuts' : ORDER_STATUS_LABELS[st];
                        const cnt = orderStatusCounts[st] ?? 0;
                        return (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setOrderStatusFilter(st)}
                            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                              active
                                ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
                                : 'bg-[var(--cb-glass-2)] cb-muted hover:text-[var(--cb-text)]'
                            }`}
                          >
                            {label}
                            <span
                              className={`min-w-4 rounded-full px-1 text-[10.5px] ${
                                active ? 'bg-white/20' : 'cb-well cb-faint'
                              }`}
                            >
                              {cnt}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Requests Table */}
                    <div className="cb-pane overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full border-collapse text-left text-xs">
                          <thead>
                            <tr className="border-b border-[var(--cb-line)] text-[11px] font-bold uppercase tracking-[0.06em] cb-faint">
                              <th className="px-4 py-3.5">Référence</th>
                              <th className="px-4 py-3.5">Cliente</th>
                              <th className="px-4 py-3.5 max-md:hidden">Type</th>
                              <th className="px-4 py-3.5">Statut</th>
                              <th className="px-4 py-3.5 text-right max-sm:hidden">Montant convenu</th>
                              <th className="px-4 py-3.5 text-right max-lg:hidden">Acompte</th>
                              <th className="px-4 py-3.5 text-right">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredRequests.length === 0 ? (
                              <tr>
                                <td colSpan={7} className="px-4 py-10 text-center cb-muted">
                                  Aucune demande ne correspond à vos filtres.
                                </td>
                              </tr>
                            ) : (
                              filteredRequests.map((req) => (
                                <tr
                                  key={req.id}
                                  onClick={() => setSelectedRequestId(req.id)}
                                  className="cb-row cursor-pointer border-b border-[var(--cb-line)] last:border-b-0"
                                >
                                  <td className="px-4 py-3.5 font-bold whitespace-nowrap">
                                    {req.reference}
                                    <span className="block text-[10.5px] font-normal cb-faint">
                                      {formatShortDate(req.createdAt)}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3.5">
                                    <span className="block font-semibold">{req.customerName}</span>
                                    <span className="block text-[11px] cb-faint">
                                      {req.city || 'Non précisé'}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3.5 max-md:hidden">
                                    <span className="rounded-full bg-[var(--cb-well)] px-2.5 py-1 text-[11px] font-semibold">
                                      {req.type === 'personnalisee' ? 'Sur-mesure' : 'Sélection'}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3.5 whitespace-nowrap">
                                    <span className="inline-flex items-center gap-1.5 font-semibold">
                                      <span
                                        className="h-2 w-2 rounded-full"
                                        style={{ background: STATUS_COLOR[req.status] }}
                                      />
                                      {ORDER_STATUS_LABELS[req.status]}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3.5 text-right font-semibold tabular-nums max-sm:hidden">
                                    {req.financial.agreedPrice !== null
                                      ? formatPrice(
                                          req.financial.agreedPrice,
                                          state.settings.currencyLabel
                                        )
                                      : 'À confirmer'}
                                  </td>
                                  <td className="px-4 py-3.5 text-right tabular-nums cb-muted max-lg:hidden">
                                    {formatPrice(
                                      req.financial.depositReceived,
                                      state.settings.currencyLabel
                                    )}
                                  </td>
                                  <td className="px-4 py-3.5 text-right">
                                    <button
                                      type="button"
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        setSelectedRequestId(req.id);
                                      }}
                                      className="cb-btn cb-btn-sm"
                                    >
                                      Ouvrir
                                    </button>
                                  </td>
                                </tr>
                              ))
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}

                {/* ─── PRODUCTS VIEW ────────────────────────────── */}
                {view === 'products' && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <div className="relative w-full sm:w-64">
                          <Search
                            size={14}
                            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 cb-faint"
                            aria-hidden="true"
                          />
                          <input
                            type="search"
                            value={prodQuery}
                            onChange={(e) => setProdQuery(e.target.value)}
                            placeholder="Rechercher une création…"
                            className="cb-input cb-input-pl h-9 text-xs"
                          />
                        </div>
                        <div className="cb-well inline-flex rounded-full p-1">
                          <button
                            type="button"
                            onClick={() => setProdLayout('grid')}
                            aria-label="Vue grille"
                            className={`grid h-7 w-8 place-items-center rounded-full ${
                              prodLayout === 'grid' ? 'bg-[var(--cb-glass-3)] shadow-xs' : 'cb-faint'
                            }`}
                          >
                            <LayoutGrid size={14} aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setProdLayout('table')}
                            aria-label="Vue tableau"
                            className={`grid h-7 w-8 place-items-center rounded-full ${
                              prodLayout === 'table' ? 'bg-[var(--cb-glass-3)] shadow-xs' : 'cb-faint'
                            }`}
                          >
                            <List size={14} aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setEditingProduct(null);
                          setProductModalOpen(true);
                        }}
                        className="cb-btn cb-btn-ink cb-btn-sm"
                      >
                        <Plus size={15} aria-hidden="true" />
                        Nouvelle création
                      </button>
                    </div>

                    {/* Category chips */}
                    <div className="cb-noscroll flex items-center gap-1.5 overflow-x-auto pb-1">
                      <button
                        type="button"
                        onClick={() => setProdCategory('all')}
                        className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                          prodCategory === 'all'
                            ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
                            : 'bg-[var(--cb-glass-2)] cb-muted'
                        }`}
                      >
                        Toutes ({state.products.length})
                      </button>
                      {state.categories.map((cat) => {
                        const cnt = state.products.filter((p) => p.categoryId === cat.id).length;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setProdCategory(cat.id)}
                            className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-semibold ${
                              prodCategory === cat.id
                                ? 'bg-[var(--cb-pill)] text-[var(--cb-on-pill)]'
                                : 'bg-[var(--cb-glass-2)] cb-muted'
                            }`}
                          >
                            {cat.name} ({cnt})
                          </button>
                        );
                      })}
                    </div>

                    {prodLayout === 'grid' ? (
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filteredProducts.map((p) => (
                          <article
                            key={p.id}
                            className="cb-pane overflow-hidden flex flex-col"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-[var(--cb-well)]">
                              <img
                                src={p.images[0]}
                                alt={p.name}
                                className="h-full w-full object-cover object-[50%_28%]"
                              />
                              <span className="absolute left-2.5 top-2.5 rounded-full bg-black/62 px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                                {p.publicationStatus === 'publie' ? 'Publié' : 'Archivé'}
                              </span>
                              {p.featured && (
                                <span
                                  className="absolute right-2.5 top-2.5 grid h-7 w-7 place-items-center rounded-full bg-[var(--cb-lemon)] text-[#1f1524]"
                                  title="En vedette sur l’accueil"
                                >
                                  <Star size={13} fill="currentColor" aria-hidden="true" />
                                </span>
                              )}
                            </div>
                            <div className="flex flex-1 flex-col p-4">
                              <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] cb-faint">
                                {state.categories.find((c) => c.id === p.categoryId)?.name}
                              </p>
                              <h3 className="mt-1 text-sm font-bold leading-snug line-clamp-2">
                                {p.name}
                              </h3>
                              <p className="mt-1 text-xs font-semibold tabular-nums text-[var(--cb-primary-ink)]">
                                {formatPrice(p.price, state.settings.currencyLabel)}
                              </p>
                              <div className="mt-auto flex items-center justify-between gap-1.5 border-t border-[var(--cb-line)] pt-3 mt-3">
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => toggleProductPublication(p.id)}
                                    title={p.publicationStatus === 'publie' ? 'Archiver' : 'Publier'}
                                    aria-label={
                                      p.publicationStatus === 'publie'
                                        ? `Archiver ${p.name}`
                                        : `Publier ${p.name}`
                                    }
                                    className="grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--cb-well)]"
                                  >
                                    {p.publicationStatus === 'publie' ? (
                                      <Eye size={14} aria-hidden="true" />
                                    ) : (
                                      <EyeOff size={14} aria-hidden="true" />
                                    )}
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => toggleProductFeatured(p.id)}
                                    title={p.featured ? 'Retirer de la vedette' : 'Mettre en vedette'}
                                    aria-label={`Basculer vedette pour ${p.name}`}
                                    className="grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--cb-well)]"
                                  >
                                    <Star
                                      size={14}
                                      fill={p.featured ? 'currentColor' : 'none'}
                                      aria-hidden="true"
                                    />
                                  </button>
                                </div>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingProduct(p);
                                      setProductModalOpen(true);
                                    }}
                                    aria-label={`Modifier ${p.name}`}
                                    className="grid h-8 w-8 place-items-center rounded-full hover:bg-[var(--cb-well)]"
                                  >
                                    <Pencil size={14} aria-hidden="true" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setPendingDeleteProduct(p)}
                                    aria-label={`Supprimer ${p.name}`}
                                    className="grid h-8 w-8 place-items-center rounded-full text-[var(--cb-down)] hover:bg-[var(--cb-down-soft)]"
                                  >
                                    <Trash2 size={14} aria-hidden="true" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </article>
                        ))}
                      </div>
                    ) : (
                      <div className="cb-pane overflow-hidden">
                        <div className="overflow-x-auto">
                          <table className="w-full border-collapse text-left text-xs">
                            <thead>
                              <tr className="border-b border-[var(--cb-line)] text-[11px] font-bold uppercase tracking-[0.06em] cb-faint">
                                <th className="px-4 py-3">Création</th>
                                <th className="px-4 py-3 max-md:hidden">Disponibilité</th>
                                <th className="px-4 py-3">Statut</th>
                                <th className="px-4 py-3 text-right">Prix indicatif</th>
                                <th className="px-4 py-3 text-right">Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {filteredProducts.map((p) => (
                                <tr
                                  key={p.id}
                                  className="cb-row border-b border-[var(--cb-line)] last:border-b-0"
                                >
                                  <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                      <img
                                        src={p.images[0]}
                                        alt=""
                                        className="h-10 w-10 rounded-xl object-cover object-[50%_28%] shrink-0"
                                      />
                                      <div className="min-w-0">
                                        <p className="font-semibold truncate max-w-[260px]">
                                          {p.name}
                                        </p>
                                        <p className="text-[11px] cb-faint">
                                          {state.categories.find((c) => c.id === p.categoryId)?.name}
                                        </p>
                                      </div>
                                    </div>
                                  </td>
                                  <td className="px-4 py-3 max-md:hidden cb-muted">
                                    {AVAILABILITY_LABELS[p.availability]}
                                  </td>
                                  <td className="px-4 py-3">
                                    <span className="rounded-full bg-[var(--cb-well)] px-2.5 py-0.5 text-[11px] font-semibold">
                                      {p.publicationStatus === 'publie' ? 'Publié' : 'Archivé'}
                                    </span>
                                  </td>
                                  <td className="px-4 py-3 text-right font-semibold tabular-nums">
                                    {formatPrice(p.price, state.settings.currencyLabel)}
                                  </td>
                                  <td className="px-4 py-3 text-right whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setEditingProduct(p);
                                        setProductModalOpen(true);
                                      }}
                                      className="cb-btn cb-btn-sm mr-1.5"
                                    >
                                      Modifier
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setPendingDeleteProduct(p)}
                                      className="cb-btn cb-btn-sm cb-btn-ghost !text-[var(--cb-down)]"
                                    >
                                      Supprimer
                                    </button>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* ─── SETTINGS VIEW ────────────────────────────── */}
                {view === 'settings' && (
                  <div className="space-y-4 pb-20">
                    <Segmented<SettingsTab>
                      label="Sections des paramètres"
                      value={settingsTab}
                      onChange={setSettingsTab}
                      items={[
                        { id: 'atelier', label: 'Atelier' },
                        { id: 'apparence', label: 'Apparence' },
                        { id: 'notifications', label: 'Alertes' },
                        { id: 'securite', label: 'Sécurité & Données' },
                      ]}
                    />

                    {settingsTab === 'atelier' && (
                      <div className="cb-pane p-5 sm:p-6 space-y-4 max-w-3xl">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                          <div>
                            <label htmlFor="st-brand" className="mb-1 block text-xs font-semibold cb-muted">
                              Nom de l’atelier
                            </label>
                            <input
                              id="st-brand"
                              type="text"
                              value={settingsDraft.brandName}
                              onChange={(e) =>
                                setSettingsDraft((d) => ({ ...d, brandName: e.target.value }))
                              }
                              className="cb-input text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="st-artisan" className="mb-1 block text-xs font-semibold cb-muted">
                              Artisane / Responsable
                            </label>
                            <input
                              id="st-artisan"
                              type="text"
                              value={settingsDraft.artisanName}
                              onChange={(e) =>
                                setSettingsDraft((d) => ({ ...d, artisanName: e.target.value }))
                              }
                              className="cb-input text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="st-wa" className="mb-1 block text-xs font-semibold cb-muted">
                              Numéro WhatsApp (format international)
                            </label>
                            <input
                              id="st-wa"
                              type="text"
                              value={settingsDraft.whatsappPhone}
                              onChange={(e) =>
                                setSettingsDraft((d) => ({ ...d, whatsappPhone: e.target.value }))
                              }
                              className="cb-input text-sm tabular-nums"
                            />
                          </div>
                          <div>
                            <label htmlFor="st-wa-d" className="mb-1 block text-xs font-semibold cb-muted">
                              Affichage public WhatsApp
                            </label>
                            <input
                              id="st-wa-d"
                              type="text"
                              value={settingsDraft.whatsappDisplay}
                              onChange={(e) =>
                                setSettingsDraft((d) => ({ ...d, whatsappDisplay: e.target.value }))
                              }
                              className="cb-input text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="st-ig" className="mb-1 block text-xs font-semibold cb-muted">
                              Instagram
                            </label>
                            <input
                              id="st-ig"
                              type="text"
                              value={settingsDraft.instagramHandle}
                              onChange={(e) =>
                                setSettingsDraft((d) => ({ ...d, instagramHandle: e.target.value }))
                              }
                              className="cb-input text-sm"
                            />
                          </div>
                          <div>
                            <label htmlFor="st-loc" className="mb-1 block text-xs font-semibold cb-muted">
                              Localisation
                            </label>
                            <input
                              id="st-loc"
                              type="text"
                              value={settingsDraft.locationLabel}
                              onChange={(e) =>
                                setSettingsDraft((d) => ({ ...d, locationLabel: e.target.value }))
                              }
                              className="cb-input text-sm"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor="st-zones" className="mb-1 block text-xs font-semibold cb-muted">
                            Zones de livraison & retrait
                          </label>
                          <textarea
                            id="st-zones"
                            rows={2}
                            value={settingsDraft.deliveryZones}
                            onChange={(e) =>
                              setSettingsDraft((d) => ({ ...d, deliveryZones: e.target.value }))
                            }
                            className="cb-textarea text-sm resize-y"
                          />
                        </div>
                        <div>
                          <label htmlFor="st-deposit" className="mb-1 block text-xs font-semibold cb-muted">
                            Mention d’acompte et de tarif
                          </label>
                          <textarea
                            id="st-deposit"
                            rows={2}
                            value={settingsDraft.depositNotice}
                            onChange={(e) =>
                              setSettingsDraft((d) => ({ ...d, depositNotice: e.target.value }))
                            }
                            className="cb-textarea text-sm resize-y"
                          />
                        </div>
                      </div>
                    )}

                    {settingsTab === 'apparence' && (
                      <div className="cb-pane p-5 sm:p-6 space-y-6 max-w-3xl">
                        <div>
                          <h2 className="text-sm font-bold">Mode d’affichage</h2>
                          <p className="mt-0.5 text-xs cb-muted">
                            S’applique uniquement à cet espace d’administration.
                          </p>
                          <div className="mt-3 flex flex-wrap gap-2.5">
                            <button
                              type="button"
                              onClick={(e) => setTheme('light', e.currentTarget)}
                              className={`cb-btn ${theme === 'light' ? 'cb-btn-ink' : ''}`}
                            >
                              <Sun size={15} aria-hidden="true" />
                              Clair
                            </button>
                            <button
                              type="button"
                              onClick={(e) => setTheme('dark', e.currentTarget)}
                              className={`cb-btn ${theme === 'dark' ? 'cb-btn-ink' : ''}`}
                            >
                              <Moon size={15} aria-hidden="true" />
                              Sombre
                            </button>
                          </div>
                        </div>

                        <div>
                          <h2 className="text-sm font-bold">Palette chromatique</h2>
                          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                            {PALETTE_OPTIONS.map((opt) => {
                              const active = palette === opt.id;
                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => setPalette(opt.id)}
                                  className={`flex items-center justify-between rounded-2xl p-4 text-left transition-all ${
                                    active
                                      ? 'bg-[var(--cb-glass-3)] ring-2 ring-[var(--cb-primary)]'
                                      : 'bg-[var(--cb-well)] hover:bg-[var(--cb-glass-2)]'
                                  }`}
                                >
                                  <span className="text-sm font-semibold">{opt.label}</span>
                                  <span className="flex items-center gap-1.5" aria-hidden="true">
                                    {opt.swatches.map((hex) => (
                                      <span
                                        key={hex}
                                        className="h-4 w-4 rounded-full border border-black/10"
                                        style={{ background: hex }}
                                      />
                                    ))}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}

                    {settingsTab === 'notifications' && (
                      <div className="cb-pane p-5 sm:p-6 space-y-4 max-w-2xl">
                        {[
                          {
                            id: 'n-order',
                            label: 'Nouvelles demandes de sélection',
                            desc: 'Afficher un badge dans la cloche du dock à chaque demande reçue.',
                            checked: notifNewOrder,
                            toggle: () => setNotifNewOrder((v) => !v),
                          },
                          {
                            id: 'n-custom',
                            label: 'Demandes sur-mesure',
                            desc: 'Prioriser les devis personnalisés avec mensurations.',
                            checked: notifCustomQuote,
                            toggle: () => setNotifCustomQuote((v) => !v),
                          },
                          {
                            id: 'n-weekly',
                            label: 'Rappel de suivi hebdomadaire',
                            desc: 'Préférence locale enregistrée pour la future connexion serveur.',
                            checked: notifWeeklySummary,
                            toggle: () => setNotifWeeklySummary((v) => !v),
                          },
                        ].map((row) => (
                          <label
                            key={row.id}
                            htmlFor={row.id}
                            className="flex items-center justify-between gap-4 border-b border-[var(--cb-line)] pb-4 last:border-b-0 last:pb-0 cursor-pointer"
                          >
                            <div>
                              <span className="block text-sm font-semibold">{row.label}</span>
                              <span className="block text-xs cb-muted">{row.desc}</span>
                            </div>
                            <input
                              id={row.id}
                              type="checkbox"
                              checked={row.checked}
                              onChange={row.toggle}
                              className="h-4 w-4 accent-[var(--cb-primary)]"
                            />
                          </label>
                        ))}
                      </div>
                    )}

                    {settingsTab === 'securite' && (
                      <div className="cb-pane p-5 sm:p-6 space-y-5 max-w-2xl">
                        <div className="flex items-start gap-3 rounded-2xl bg-[var(--cb-warn-soft)] p-4 text-[var(--cb-warn)]">
                          <ShieldAlert size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                          <div className="text-xs leading-relaxed">
                            <b className="block font-bold">Mode démonstration locale (CKBase prêt)</b>
                            L’accès à <code>/admin</code> repose actuellement sur une vérification
                            locale côté navigateur pour prévisualiser l’interface sans serveur. Pour
                            la mise en production, branchez l’authentification serveur et la base
                            de données sur <b>CKBase</b>.
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cb-line)] pt-4">
                          <div>
                            <p className="text-sm font-semibold">Réinitialiser les données de démo</p>
                            <p className="text-xs cb-muted">
                              Restaure les créations et demandes d’exemple initiales.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setConfirmResetOpen(true)}
                            className="cb-btn cb-btn-sm"
                          >
                            <RotateCcw size={14} aria-hidden="true" />
                            Réinitialiser
                          </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--cb-line)] pt-4">
                          <div>
                            <p className="text-sm font-semibold">Verrouiller la session</p>
                            <p className="text-xs cb-muted">
                              Revient immédiatement sur l’écran de connexion de <code>/admin</code>.
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              lockAdminDemo();
                              pushToast('Session atelier verrouillée.', 'neutral');
                            }}
                            className="cb-btn cb-btn-ink cb-btn-sm"
                          >
                            <LogOut size={14} aria-hidden="true" />
                            Déconnexion
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Sticky Save / Discard bar for Atelier settings */}
                    <AnimatePresence>
                      {settingsDirty && settingsTab === 'atelier' && (
                        <motion.div
                          initial={{ opacity: 0, y: 18 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 14 }}
                          transition={{ duration: 0.25, ease: EXPO }}
                          className="cb-float fixed bottom-[86px] left-1/2 z-30 flex -translate-x-1/2 items-center gap-3 rounded-full px-4 py-2.5 lg:bottom-6"
                        >
                          <span className="text-xs font-semibold">Modifications non enregistrées</span>
                          <button
                            type="button"
                            onClick={() => setSettingsDraft(state.settings)}
                            className="cb-btn cb-btn-sm cb-btn-ghost"
                          >
                            Annuler
                          </button>
                          <button
                            type="button"
                            onClick={() => updateSettings(settingsDraft)}
                            className="cb-btn cb-btn-sm cb-btn-ink"
                          >
                            Enregistrer
                          </button>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </main>
        </div>

        {/* Floating Request Detail Sheet */}
        <RequestDetailSheet
          request={selectedRequest}
          currencyLabel={state.settings.currencyLabel}
          onClose={() => setSelectedRequestId(null)}
          onUpdateStatus={updateRequestStatus}
          onUpdateFinancials={updateRequestFinancials}
          onUpdateNotes={updateRequestInternalNotes}
          onDeleteRequest={(req) => setPendingDeleteRequest(req)}
        />

        {/* Real Product Create/Edit Modal */}
        <AdminProductModal
          open={productModalOpen}
          product={editingProduct}
          categories={state.categories}
          currencyLabel={state.settings.currencyLabel}
          onSave={upsertProduct}
          onClose={() => {
            setProductModalOpen(false);
            setEditingProduct(null);
          }}
        />

        {/* Confirmations */}
        <ConfirmDialog
          open={Boolean(pendingDeleteProduct)}
          title="Supprimer cette création ?"
          description={
            pendingDeleteProduct
              ? `« ${pendingDeleteProduct.name} » sera définitivement retirée du catalogue local.`
              : ''
          }
          confirmLabel="Supprimer"
          destructive
          onCancel={() => setPendingDeleteProduct(null)}
          onConfirm={() => {
            if (pendingDeleteProduct) deleteProduct(pendingDeleteProduct.id);
            setPendingDeleteProduct(null);
          }}
        />

        <ConfirmDialog
          open={Boolean(pendingDeleteRequest)}
          title="Supprimer cette demande ?"
          description={
            pendingDeleteRequest
              ? `La demande ${pendingDeleteRequest.reference} (${pendingDeleteRequest.customerName}) sera supprimée.`
              : ''
          }
          confirmLabel="Supprimer"
          destructive
          onCancel={() => setPendingDeleteRequest(null)}
          onConfirm={() => {
            if (pendingDeleteRequest) {
              deleteRequest(pendingDeleteRequest.id);
              if (selectedRequestId === pendingDeleteRequest.id) setSelectedRequestId(null);
            }
            setPendingDeleteRequest(null);
          }}
        />

        <ConfirmDialog
          open={confirmResetOpen}
          title="Réinitialiser les données ?"
          description="Toutes vos modifications locales sur les produits, demandes et paramètres seront remplacées par le jeu de démonstration initial."
          confirmLabel="Réinitialiser"
          destructive
          onCancel={() => setConfirmResetOpen(false)}
          onConfirm={() => {
            resetDemoData();
            setConfirmResetOpen(false);
          }}
        />
      </div>
    </MotionConfig>
  );
}
