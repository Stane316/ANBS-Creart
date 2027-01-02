export type CategoryId = 'tops' | 'chapeaux' | 'sacs' | 'accessoires';

export interface Category {
  id: CategoryId;
  name: string;
  description: string;
}

export type AvailabilityStatus = 'disponible' | 'sur_commande' | 'limite';

export type ProductPublicationStatus = 'publie' | 'archive';

export interface ProductVariant {
  id: string;
  label: string;
  colorHex: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: CategoryId;
  shortDescription: string;
  description: string;
  /**
   * Indicative price in configured currency (FCFA by default).
   *
   * `null` lorsque le prix n'est pas encore fixé — Q-102 reste ouverte et
   * la colonne SQL `creations.price_cfa` est nullable. Exception n°2 de
   * l'ADR-001.
   *
   * Affichage : voir `formatPrice`. Une création sans prix s'affiche
   * « Prix sur demande », jamais « 0 FCFA ».
   */
  price: number | null;
  priceNote?: string;
  availability: AvailabilityStatus;
  publicationStatus: ProductPublicationStatus;
  featured: boolean;
  images: string[];
  isDemoMedia: boolean;
  variants: ProductVariant[];
  dimensions: string;
  materials: string;
  careInstructions: string;
  leadTime: string;
  customizable: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  key: string;
  productId: string;
  productName: string;
  image: string;
  variantId: string;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
}

export type RequestType = 'selection' | 'personnalisee';

export type OrderStatus =
  | 'nouvelle'
  | 'en_discussion'
  | 'confirmee'
  | 'en_cours'
  | 'terminee'
  | 'annulee';

export type PaymentStatus = 'non_paye' | 'acompte_recu' | 'solde';

export interface FinancialRecord {
  agreedPrice: number | null;
  depositReceived: number;
  paymentStatus: PaymentStatus;
  notes: string;
}

export interface RequestLineItem {
  productId: string;
  productName: string;
  variantLabel: string;
  quantity: number;
  unitPrice: number;
}

export interface AtelierRequest {
  id: string;
  reference: string;
  type: RequestType;
  status: OrderStatus;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  city: string;
  notes: string;
  items: RequestLineItem[];
  customDetails?: {
    creationType: string;
    dimensions: string;
    colorPreference: string;
    quantity: number;
    indicativeBudget: string;
    inspirationProductId?: string;
    inspirationProductName?: string;
    referenceImageName?: string;
    referenceImageDataUrl?: string;
  };
  internalNotes: string;
  financial: FinancialRecord;
  createdAt: string;
  updatedAt: string;
  isDemoSeed?: boolean;
}

export interface ShopSettings {
  brandName: string;
  artisanName: string;
  currencyCode: string;
  currencyLabel: string;
  whatsappPhone: string;
  whatsappDisplay: string;
  instagramHandle: string;
  locationLabel: string;
  deliveryZones: string;
  depositNotice: string;
  leadTimeNotice: string;
  isConfiguredForProduction: boolean;
}

export interface StoreState {
  products: Product[];
  requests: AtelierRequest[];
  settings: ShopSettings;
  categories: Category[];
  /**
   * Origine des données.
   *
   * `'demo'` : contenu fictif servi depuis le seed local.
   * `'connected'` : contenu réel servi depuis Supabase.
   *
   * La distinction doit rester visible dans l'interface : un visiteur ne
   * doit jamais confondre des données de démonstration avec du contenu réel.
   */
  mode: 'demo' | 'connected';
  lastSavedAt: string;
}

export type AppRoute =
  | { page: 'home' }
  | { page: 'catalog'; category?: CategoryId }
  | { page: 'product'; productId: string }
  | { page: 'custom'; inspirationId?: string }
  | { page: 'atelier' }
  | { page: 'admin' };

export type ProductSort = 'vedette' | 'prix_asc' | 'prix_desc' | 'nom';

export interface ProductFilterOptions {
  query?: string;
  categoryId?: CategoryId | 'all';
  availability?: AvailabilityStatus | 'all';
  sort?: ProductSort;
  includeArchived?: boolean;
}
