import type {
  AtelierRequest,
  AvailabilityStatus,
  CategoryId,
  FinancialRecord,
  OrderStatus,
  PaymentStatus,
  Product,
  ProductPublicationStatus,
  ProductVariant,
  RequestLineItem,
  RequestType,
} from '../../types';

/**
 * Conversion entre les lignes SQL et les types frontend.
 *
 * Les deux modèles ne se ressemblent pas par hasard : ils divergent sur les
 * noms (`price_cfa` / `price`), la forme (`media` en table / `images` en
 * tableau) et les identifiants (`category_id` uuid / `categoryId` code métier).
 * Ce fichier est le **seul endroit** où cette divergence est résolue.
 *
 * Les conversions sont **purement locales** : aucune requête, aucun effet de
 * bord. Elles sont donc testables sans base.
 */

// ---------------------------------------------------------------------------
// Formes des lignes SQL
// ---------------------------------------------------------------------------

/** Ligne de `creations` telle que renvoyée par PostgREST. */
export interface CreationRow {
  id: string;
  category_id: string;
  slug: string;
  name: string;
  description: string | null;
  short_description: string | null;
  price_cfa: number | null;
  price_note: string | null;
  availability: AvailabilityStatus;
  publication_status: ProductPublicationStatus;
  featured: boolean;
  dimensions: string | null;
  materials: string | null;
  care_instructions: string | null;
  lead_time: string | null;
  customizable: boolean;
  is_illustrative: boolean;
  created_at: string;
  updated_at: string;
}

export interface VariantRow {
  id: string;
  creation_id: string;
  label: string;
  color_hex: string | null;
  price_delta_cfa: number | null;
  is_available: boolean;
  position: number;
}

export interface MediaRow {
  id: string;
  creation_id: string | null;
  storage_path: string;
  rights_status: string;
  alt_text: string | null;
  is_primary: boolean;
  position: number;
}

export interface RequestRow {
  id: string;
  public_token: string;
  kind: RequestType;
  status: OrderStatus;
  customer_name: string | null;
  customer_phone: string | null;
  customer_email: string | null;
  city: string | null;
  contact_note: string | null;
  personalization: Record<string, unknown>;
  internal_notes: string | null;
  financial: Record<string, unknown>;
  is_illustrative: boolean;
  created_at: string;
  updated_at: string;
}

export interface RequestItemRow {
  id: string;
  request_id: string;
  creation_id: string | null;
  variant_id: string | null;
  quantity: number;
  creation_name_snapshot: string;
  variant_label_snapshot: string | null;
  price_cfa_snapshot: number | null;
}

// ---------------------------------------------------------------------------
// Créations
// ---------------------------------------------------------------------------

/** Identifiants de catégorie connus du frontend, dans l'ordre de secours. */
const FALLBACK_CATEGORY: CategoryId = 'accessoires';

function toCategoryId(code: string | null | undefined): CategoryId {
  switch (code) {
    case 'tops':
    case 'chapeaux':
    case 'sacs':
    case 'accessoires':
      return code;
    default:
      // Une catégorie sans code métier (démonstration, ou taxonomie Q-101
      // non résolue) est rattachée à « accessoires » plutôt que rejetée.
      return FALLBACK_CATEGORY;
  }
}

/** `media` → `images: string[]`, triées et dédupliquées. */
export function mapMediaToImagePaths(media: readonly MediaRow[]): string[] {
  return [...media]
    .sort((a, b) => {
      if (a.is_primary !== b.is_primary) return a.is_primary ? -1 : 1;
      return a.position - b.position;
    })
    .map((m) => m.storage_path)
    .filter((path, index, all) => all.indexOf(path) === index);
}

export function mapVariantRowToProductVariant(row: VariantRow): ProductVariant {
  return {
    id: row.id,
    label: row.label,
    colorHex: row.color_hex ?? '',
    priceDelta: row.price_delta_cfa ?? 0,
  };
}

/**
 * Ligne `creations` → `Product`.
 *
 * @param categoryCode code métier de la catégorie, résolu par l'appelant
 *                     à partir de `categories.code`. Une valeur absente
 *                     retombe sur « accessoires ».
 */
export function mapCreationRowToProduct(
  row: CreationRow,
  categoryCode: string | null,
  variants: readonly VariantRow[] = [],
  media: readonly MediaRow[] = [],
): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    categoryId: toCategoryId(categoryCode),
    shortDescription: row.short_description ?? '',
    description: row.description ?? '',
    price: row.price_cfa,
    priceNote: row.price_note ?? undefined,
    availability: row.availability,
    publicationStatus: row.publication_status,
    featured: row.featured,
    images: mapMediaToImagePaths(media),
    isDemoMedia: row.is_illustrative,
    variants: variants
      .filter((v) => v.creation_id === row.id)
      .sort((a, b) => a.position - b.position)
      .map(mapVariantRowToProductVariant),
    dimensions: row.dimensions ?? '',
    materials: row.materials ?? '',
    careInstructions: row.care_instructions ?? '',
    leadTime: row.lead_time ?? '',
    customizable: row.customizable,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ---------------------------------------------------------------------------
// Demandes
// ---------------------------------------------------------------------------

const PAYMENT_STATUSES: readonly PaymentStatus[] = [
  'non_paye',
  'acompte_recu',
  'solde',
];

/**
 * jsonb `financial` → `FinancialRecord`.
 *
 * Le jsonb peut être vide (`{}`), ce qui est l'état initial valide. Les
 * valeurs absentes ou de mauvais type retombent sur un défaut sûr plutôt que
 * de faire planter l'interface.
 */
export function mapFinancialJsonToRecord(
  json: Record<string, unknown> | null | undefined,
): FinancialRecord {
  const source = json ?? {};

  const agreedPrice = source.agreedPrice;
  const depositReceived = source.depositReceived;
  const paymentStatus = source.paymentStatus;
  const notes = source.notes;

  return {
    agreedPrice:
      typeof agreedPrice === 'number' && Number.isFinite(agreedPrice)
        ? agreedPrice
        : null,
    depositReceived:
      typeof depositReceived === 'number' && Number.isFinite(depositReceived)
        ? depositReceived
        : 0,
    paymentStatus: PAYMENT_STATUSES.includes(paymentStatus as PaymentStatus)
      ? (paymentStatus as PaymentStatus)
      : 'non_paye',
    notes: typeof notes === 'string' ? notes : '',
  };
}

export function mapRequestItemRowToLineItem(
  row: RequestItemRow,
): RequestLineItem {
  return {
    productId: row.creation_id ?? '',
    productName: row.creation_name_snapshot,
    variantLabel: row.variant_label_snapshot ?? '',
    quantity: row.quantity,
    unitPrice: row.price_cfa_snapshot ?? 0,
  };
}

/**
 * Ligne `requests` → `AtelierRequest`.
 *
 * `personalization` est un jsonb libre : il est recopié tel quel dans
 * `customDetails`, sans validation de structure. La contrainte
 * `requests_financial_structure` (migration 0007) porte sur `financial`,
 * pas sur `personalization`.
 */
export function mapRequestRowToAtelierRequest(
  row: RequestRow,
  items: readonly RequestItemRow[] = [],
): AtelierRequest {
  const personalization = row.personalization ?? {};

  return {
    id: row.id,
    reference: row.public_token,
    type: row.kind,
    status: row.status,
    customerName: row.customer_name ?? '',
    customerPhone: row.customer_phone ?? '',
    customerEmail: row.customer_email ?? '',
    city: row.city ?? '',
    notes: row.contact_note ?? '',
    items: items
      .filter((i) => i.request_id === row.id)
      .map(mapRequestItemRowToLineItem),
    customDetails:
      Object.keys(personalization).length > 0
        ? (personalization as AtelierRequest['customDetails'])
        : undefined,
    internalNotes: row.internal_notes ?? '',
    financial: mapFinancialJsonToRecord(row.financial),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    isDemoSeed: row.is_illustrative,
  };
}
