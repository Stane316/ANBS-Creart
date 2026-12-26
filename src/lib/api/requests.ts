/**
 * API des demandes — P2-B16 / D-05 / D-26 / D-42.
 *
 * La demande est distincte du panier et de la commande confirmée.
 * Aucun statut de réception n'est déduit d'un clic : seul Vina peut
 * passer une demande à `received` ou `confirmed`.
 */

import { getSupabase } from '../supabase.ts'
import type { Request, RequestItem } from './types.ts'
import { conflict, network, notConfigured, notFound, validation } from './errors.ts'

interface CreateRequestInput {
  readonly ownerId: string
  readonly kind: 'order' | 'personalization'
  readonly cartId?: string | null
  readonly contactName?: string | null
  readonly contactNote?: string | null
  readonly personalization?: Record<string, unknown>
  readonly photoConsent?: boolean
  readonly idempotencyKey?: string
}

/**
 * Crée une demande côté serveur.
 *
 * La demande est créée en statut `draft` : elle n'est transmise qu'après
 * action explicite du client (D-42).
 */
export async function createRequest(input: CreateRequestInput): Promise<Request> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('requests')
    .insert({
      owner_id: input.ownerId,
      kind: input.kind,
      cart_id: input.cartId ?? null,
      status: 'draft',
      contact_name: input.contactName ?? null,
      contact_note: input.contactNote ?? null,
      personalization: input.personalization ?? {},
      photo_consent: input.photoConsent ?? false,
      idempotency_key: input.idempotencyKey ?? null,
    })
    .select('id, public_token, cart_id, owner_id, kind, status, contact_name, contact_note, personalization, photo_consent')
    .single()

  if (error || !data) {
    if (error?.code === '23505') throw conflict('Une demande identique existe déjà.')
    throw network(error?.message ?? 'Création de la demande impossible.')
  }

  return mapRequest(data, [])
}

/** Récupère une demande par son identifiant opaque (récapitulatif stable). */
export async function getRequestByToken(token: string): Promise<Request> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('requests')
    .select('id, public_token, cart_id, owner_id, kind, status, contact_name, contact_note, personalization, photo_consent')
    .eq('public_token', token)
    .maybeSingle()

  if (error) throw network(error.message)
  if (!data) throw notFound('Demande introuvable.')

  const items = await listRequestItems(data.id as string)
  return mapRequest(data, items)
}

/** Demandes de l'utilisateur courant. */
export async function listMyRequests(): Promise<readonly Request[]> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('requests')
    .select('id, public_token, cart_id, owner_id, kind, status, contact_name, contact_note, personalization, photo_consent')
    .order('created_at', { ascending: false })

  if (error) throw network(error.message)

  return (data ?? []).map((row) => mapRequest(row, []))
}

/**
 * Passe une demande à `submitted`.
 *
 * Appelé après action explicite du client. Ne prouve pas la réception.
 */
export async function submitRequest(requestId: string): Promise<Request> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('requests')
    .update({ status: 'submitted' })
    .eq('id', requestId)
    .eq('status', 'draft')
    .select('id, public_token, cart_id, owner_id, kind, status, contact_name, contact_note, personalization, photo_consent')
    .single()

  if (error || !data) throw conflict('La demande n’est plus en brouillon.')
  return mapRequest(data, [])
}

/** Annule une demande (client ou manager). */
export async function cancelRequest(requestId: string): Promise<Request> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('requests')
    .update({ status: 'cancelled' })
    .eq('id', requestId)
    .in('status', ['draft', 'submitted'])
    .select('id, public_token, cart_id, owner_id, kind, status, contact_name, contact_note, personalization, photo_consent')
    .single()

  if (error || !data) throw conflict('La demande ne peut plus être annulée.')
  return mapRequest(data, [])
}

/** Lignes d'une demande. */
export async function listRequestItems(requestId: string): Promise<readonly RequestItem[]> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('request_items')
    .select('id, request_id, creation_id, variant_id, quantity, creation_name_snapshot, variant_label_snapshot, price_cfa_snapshot')
    .eq('request_id', requestId)
    .order('created_at', { ascending: true })

  if (error) throw network(error.message)

  return (data ?? []).map((row) => ({
    id: row.id as string,
    requestId: row.request_id as string,
    creationId: (row.creation_id as string | null) ?? null,
    variantId: (row.variant_id as string | null) ?? null,
    quantity: row.quantity as number,
    creationNameSnapshot: row.creation_name_snapshot as string,
    variantLabelSnapshot: (row.variant_label_snapshot as string | null) ?? null,
    priceCfaSnapshot: (row.price_cfa_snapshot as number | null) ?? null,
  }))
}

/** Valide qu'une demande est complète avant soumission. */
export function validateForSubmission(request: Request): void {
  if (request.kind === 'personalization') {
    const color = request.personalization['color']
    const type = request.personalization['type']
    if (!color || !type) {
      throw validation('La couleur et le type de personnalisation sont obligatoires.')
    }
  }
  if (request.items.length === 0 && request.kind === 'order') {
    throw validation('Le panier est vide.')
  }
}

function mapRequest(row: Record<string, unknown>, items: readonly RequestItem[]): Request {
  return {
    id: row.id as string,
    publicToken: row.public_token as string,
    cartId: (row.cart_id as string | null) ?? null,
    ownerId: (row.owner_id as string | null) ?? null,
    kind: row.kind as Request['kind'],
    status: row.status as Request['status'],
    contactName: (row.contact_name as string | null) ?? null,
    contactNote: (row.contact_note as string | null) ?? null,
    personalization: (row.personalization as Record<string, unknown>) ?? {},
    photoConsent: row.photo_consent as boolean,
    items,
  }
}
