/**
 * Types du domaine — P2-B16.
 *
 * Ces types reflètent le schéma SQL (`supabase/migrations/0001_init.sql`).
 * Ils sont la source de vérité pour la couche API et l'interface.
 */

/** Type de création (D-24). */
export type CreationKind = 'unique' | 'reproducible' | 'adapted'

/** Rôle métier (D-26, D-39). */
export type Role = 'visitor' | 'client' | 'manager' | 'admin'

/** Statut de demande (D-26). */
export type RequestStatus =
  | 'draft'
  | 'submitted'
  | 'received'
  | 'confirmed'
  | 'cancelled'

/** Type de demande. */
export type RequestKind = 'order' | 'personalization'

export interface Category {
  id: string
  slug: string
  name: string
  description: string | null
  position: number
  isPublished: boolean
  isIllustrative: boolean
}

export interface Creation {
  id: string
  categoryId: string
  slug: string
  name: string
  description: string | null
  kind: CreationKind
  /** Null tant que Q-102 n'est pas résolu. */
  priceCfa: number | null
  priceIsVisible: boolean
  /** Null tant que Q-104 n'est pas résolu. */
  quantityAvailable: number | null
  isPublished: boolean
  isAvailable: boolean
  isIllustrative: boolean
}

export interface Variant {
  id: string
  creationId: string
  label: string
  priceDeltaCfa: number | null
  isAvailable: boolean
  position: number
}

export interface Media {
  id: string
  creationId: string | null
  storagePath: string
  rightsStatus: 'owned' | 'licensed' | 'consented' | 'unknown'
  rightsNote: string | null
  altText: string | null
  isPrimary: boolean
  position: number
}

export interface CartItem {
  id: string
  cartId: string
  creationId: string
  variantId: string | null
  quantity: number
  priceCfaSnapshot: number | null
}

export interface Cart {
  id: string
  publicToken: string
  ownerId: string | null
  status: 'active' | 'converted' | 'abandoned'
  items: readonly CartItem[]
}

export interface RequestItem {
  id: string
  requestId: string
  creationId: string | null
  variantId: string | null
  quantity: number
  creationNameSnapshot: string
  variantLabelSnapshot: string | null
  priceCfaSnapshot: number | null
}

export interface Request {
  id: string
  publicToken: string
  cartId: string | null
  ownerId: string | null
  kind: RequestKind
  status: RequestStatus
  contactName: string | null
  contactNote: string | null
  personalization: Record<string, unknown>
  photoConsent: boolean
  items: readonly RequestItem[]
}

/** Profil utilisateur. */
export interface Profile {
  id: string
  displayName: string | null
  role: Role
}
