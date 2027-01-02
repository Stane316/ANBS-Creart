import type {
  AtelierRequest,
  AvailabilityStatus,
  CartItem,
  OrderStatus,
  PaymentStatus,
  Product,
  ProductFilterOptions,
  ShopSettings,
} from '../types';

export const AVAILABILITY_LABELS: Record<AvailabilityStatus, string> = {
  disponible: 'Disponible',
  sur_commande: 'Sur commande',
  limite: 'Pièce limitée',
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  nouvelle: 'Nouvelle demande',
  en_discussion: 'En discussion',
  confirmee: 'Confirmée',
  en_cours: 'En réalisation',
  terminee: 'Terminée',
  annulee: 'Annulée',
};

export const PAYMENT_STATUS_LABELS: Record<PaymentStatus, string> = {
  non_paye: 'Non payé',
  acompte_recu: 'Acompte reçu',
  solde: 'Soldé',
};

/** Libellé affiché lorsqu'aucun prix n'est fixé. Jamais « 0 FCFA ». */
export const PRICE_ON_REQUEST_LABEL = 'Prix sur demande';

/**
 * Formate un montant en francs CFA avec des espaces insécables.
 *
 * `null`, `undefined` ou une valeur non finie renvoient « Prix sur demande » :
 * afficher « 0 FCFA » pour une création sans prix serait faux.
 */
export function formatPrice(
  amount: number | null | undefined,
  currencyLabel = 'FCFA',
): string {
  if (amount === null || amount === undefined || !Number.isFinite(amount)) {
    return PRICE_ON_REQUEST_LABEL;
  }
  const safeAmount = Math.round(amount);
  const formatted = safeAmount.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '\u00A0');
  return `${formatted} ${currencyLabel}`;
}

export function calculateCartTotals(items: CartItem[]): {
  totalUnits: number;
  subtotal: number;
} {
  return items.reduce(
    (acc, item) => {
      const qty = Math.max(0, Math.floor(item.quantity));
      return {
        totalUnits: acc.totalUnits + qty,
        subtotal: acc.subtotal + Math.max(0, item.unitPrice) * qty,
      };
    },
    { totalUnits: 0, subtotal: 0 }
  );
}

export function calculateFinancialBalance(
  agreedPrice: number | null,
  depositReceived: number
): number | null {
  if (agreedPrice === null || !Number.isFinite(agreedPrice)) {
    return null;
  }
  const safeAgreed = Math.max(0, agreedPrice);
  const safeDeposit = Math.max(0, Number.isFinite(depositReceived) ? depositReceived : 0);
  return Math.max(0, safeAgreed - safeDeposit);
}

export function derivePaymentStatus(
  agreedPrice: number | null,
  depositReceived: number
): PaymentStatus {
  const safeDeposit = Math.max(0, Number.isFinite(depositReceived) ? depositReceived : 0);
  if (safeDeposit <= 0) return 'non_paye';
  if (agreedPrice !== null && agreedPrice > 0 && safeDeposit >= agreedPrice) return 'solde';
  return 'acompte_recu';
}

export function filterAndSortProducts(
  products: Product[],
  options: ProductFilterOptions = {}
): Product[] {
  const {
    query = '',
    categoryId = 'all',
    availability = 'all',
    sort = 'vedette',
    includeArchived = false,
  } = options;

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (!includeArchived && p.publicationStatus === 'archive') {
      return false;
    }
    if (categoryId !== 'all' && p.categoryId !== categoryId) {
      return false;
    }
    if (availability !== 'all' && p.availability !== availability) {
      return false;
    }
    if (normalizedQuery.length > 0) {
      const haystack = `${p.name} ${p.shortDescription} ${p.description} ${p.materials} ${p.categoryId}`.toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (sort === 'prix_asc' || sort === 'prix_desc') {
      // Une création sans prix se place toujours en dernier, dans les deux
      // sens de tri. `null - 5` vaudrait -5 : le tri serait faux.
      if (a.price === null && b.price === null) return 0;
      if (a.price === null) return 1;
      if (b.price === null) return -1;
      return sort === 'prix_asc' ? a.price - b.price : b.price - a.price;
    }
    if (sort === 'nom') return a.name.localeCompare(b.name, 'fr');
    if (a.featured !== b.featured) return a.featured ? -1 : 1;
    return b.updatedAt.localeCompare(a.updatedAt);
  });

  return sorted;
}

export function sanitizePhoneForWhatsApp(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const digits = sanitizePhoneForWhatsApp(phone);
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${digits}?text=${encoded}`;
}

export function buildSelectionWhatsAppMessage(
  items: CartItem[],
  settings: Pick<ShopSettings, 'brandName' | 'currencyLabel'>,
  customer?: { name?: string; city?: string; note?: string; reference?: string }
): string {
  const lines: string[] = [];
  lines.push(`Bonjour ${settings.brandName},`);
  if (customer?.reference) {
    lines.push(`Je fais suite à ma demande n° ${customer.reference}.`);
  } else {
    lines.push(`Je souhaite échanger autour de cette sélection :`);
  }
  lines.push('');

  if (items.length === 0) {
    lines.push('— (Aucune création sélectionnée pour le moment)');
  } else {
    for (const item of items) {
      const lineTotal = item.unitPrice * item.quantity;
      lines.push(
        `• ${item.productName} (${item.variantLabel}) × ${item.quantity} — ${formatPrice(
          lineTotal,
          settings.currencyLabel
        )}`
      );
    }
    const { subtotal } = calculateCartTotals(items);
    lines.push('');
    lines.push(`Estimation indicative : ${formatPrice(subtotal, settings.currencyLabel)} (hors livraison)`);
  }

  if (customer?.name) lines.push(`Nom : ${customer.name}`);
  if (customer?.city) lines.push(`Ville / quartier : ${customer.city}`);
  if (customer?.note) lines.push(`Précisions : ${customer.note}`);
  lines.push('');
  lines.push('Pouvez-vous me confirmer la disponibilité et le délai ? Merci !');

  return lines.join('\n');
}

export function buildCustomRequestWhatsAppMessage(
  request: {
    reference?: string;
    customerName: string;
    city: string;
    creationType: string;
    dimensions: string;
    colorPreference: string;
    quantity: number;
    indicativeBudget?: string;
    inspirationProductName?: string;
    referenceImageName?: string;
    notes: string;
  },
  settings: Pick<ShopSettings, 'brandName'>
): string {
  const lines: string[] = [];
  lines.push(`Bonjour ${settings.brandName},`);
  lines.push(
    request.reference
      ? `Je viens d'enregistrer une demande sur mesure (${request.reference}) :`
      : `Je souhaite demander une création au crochet sur mesure :`
  );
  lines.push('');
  lines.push(`• Type : ${request.creationType}`);
  lines.push(`• Quantité : ${request.quantity}`);
  if (request.dimensions) lines.push(`• Dimensions / taille : ${request.dimensions}`);
  if (request.colorPreference) lines.push(`• Couleurs souhaitées : ${request.colorPreference}`);
  if (request.indicativeBudget) lines.push(`• Budget indicatif : ${request.indicativeBudget}`);
  if (request.inspirationProductName) {
    lines.push(`• Modèle d'inspiration : ${request.inspirationProductName}`);
  }
  if (request.notes) lines.push(`• Détails : ${request.notes}`);
  if (request.referenceImageName) {
    lines.push(
      `• Image de référence choisie : ${request.referenceImageName} (je pourrai vous l'envoyer directement dans cette conversation)`
    );
  }
  lines.push('');
  lines.push(`Nom : ${request.customerName}`);
  if (request.city) lines.push(`Ville : ${request.city}`);
  lines.push('Merci pour votre retour !');
  return lines.join('\n');
}

export interface CustomRequestInput {
  creationType: string;
  dimensions: string;
  colorPreference: string;
  quantity: number;
  indicativeBudget: string;
  notes: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  city: string;
}

export type ValidationErrors<T extends string> = Partial<Record<T, string>>;

export function validateCustomRequestForm(
  input: CustomRequestInput
): ValidationErrors<keyof CustomRequestInput> {
  const errors: ValidationErrors<keyof CustomRequestInput> = {};
  if (!input.creationType.trim()) {
    errors.creationType = 'Précisez le type de création souhaité.';
  }
  if (!Number.isFinite(input.quantity) || input.quantity < 1 || input.quantity > 100) {
    errors.quantity = 'Indiquez une quantité comprise entre 1 et 100.';
  }
  if (input.notes.trim().length < 10) {
    errors.notes = 'Décrivez votre besoin en quelques mots (10 caractères minimum).';
  }
  if (input.customerName.trim().length < 2) {
    errors.customerName = 'Indiquez votre prénom ou nom.';
  }
  const phoneDigits = input.customerPhone.replace(/[^\d]/g, '');
  if (phoneDigits.length < 8) {
    errors.customerPhone = 'Indiquez un numéro de téléphone ou WhatsApp valide (8 chiffres minimum).';
  }
  if (input.customerEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.customerEmail.trim())) {
    errors.customerEmail = 'Le format de l’adresse e-mail semble invalide.';
  }
  return errors;
}

export interface ProductFormInput {
  name: string;
  price: number;
  shortDescription: string;
  description: string;
  categoryId: string;
  leadTime: string;
}

export function validateProductForm(
  input: ProductFormInput
): ValidationErrors<keyof ProductFormInput> {
  const errors: ValidationErrors<keyof ProductFormInput> = {};
  if (input.name.trim().length < 3) {
    errors.name = 'Le nom doit contenir au moins 3 caractères.';
  }
  if (!Number.isFinite(input.price) || input.price <= 0) {
    errors.price = 'Indiquez un prix indicatif supérieur à 0.';
  }
  if (input.shortDescription.trim().length < 8) {
    errors.shortDescription = 'Ajoutez une courte description de présentation.';
  }
  if (input.description.trim().length < 15) {
    errors.description = 'Complétez la description détaillée du produit.';
  }
  if (!input.categoryId.trim()) {
    errors.categoryId = 'Choisissez une catégorie.';
  }
  return errors;
}

export function generateReferenceCode(prefix: 'ANB' | 'SUR'): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const rand = Math.floor(100 + Math.random() * 900);
  return `${prefix}-${y}${m}${d}-${rand}`;
}

export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export interface DashboardMetrics {
  totalProducts: number;
  publishedProducts: number;
  totalRequests: number;
  pendingRequests: number;
  inProgressOrders: number;
  completedOrders: number;
  totalAgreedRevenue: number;
  totalDepositsReceived: number;
  totalOutstandingBalance: number;
}

export function computeDashboardMetrics(
  products: Product[],
  requests: AtelierRequest[]
): DashboardMetrics {
  const publishedProducts = products.filter((p) => p.publicationStatus === 'publie').length;
  const pendingRequests = requests.filter(
    (r) => r.status === 'nouvelle' || r.status === 'en_discussion'
  ).length;
  const inProgressOrders = requests.filter(
    (r) => r.status === 'confirmee' || r.status === 'en_cours'
  ).length;
  const completedOrders = requests.filter((r) => r.status === 'terminee').length;

  let totalAgreedRevenue = 0;
  let totalDepositsReceived = 0;
  let totalOutstandingBalance = 0;

  for (const req of requests) {
    if (req.status === 'annulee') continue;
    const agreed = req.financial.agreedPrice ?? 0;
    const deposit = req.financial.depositReceived ?? 0;
    totalAgreedRevenue += agreed;
    totalDepositsReceived += deposit;
    const bal = calculateFinancialBalance(req.financial.agreedPrice, deposit);
    if (bal !== null) {
      totalOutstandingBalance += bal;
    }
  }

  return {
    totalProducts: products.length,
    publishedProducts,
    totalRequests: requests.length,
    pendingRequests,
    inProgressOrders,
    completedOrders,
    totalAgreedRevenue,
    totalDepositsReceived,
    totalOutstandingBalance,
  };
}

export function formatShortDate(iso: string): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('fr-FR', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return iso;
  }
}
