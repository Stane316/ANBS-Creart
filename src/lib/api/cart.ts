/**
 * API du panier — P2-B16 / D-34.
 *
 * Persistance serveur, identifiant opaque, autorisations par propriétaire.
 * Aucun calcul de prix tant que Q-102 n'est pas résolu : les instantanés
 * de prix sont stockés mais jamais additionnés pour produire un total.
 */

import { getSupabase } from '../supabase.ts'
import type { Cart, CartItem } from './types.ts'
import { conflict, network, notConfigured, notFound, validation } from './errors.ts'

/** Crée un panier vide pour l'utilisateur courant. */
export async function createCart(ownerId: string): Promise<Cart> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('carts')
    .insert({ owner_id: ownerId })
    .select('id, public_token, owner_id, status')
    .single()

  if (error || !data) throw network(error?.message ?? 'Création du panier impossible.')

  return {
    id: data.id as string,
    publicToken: data.public_token as string,
    ownerId: (data.owner_id as string | null) ?? null,
    status: data.status as Cart['status'],
    items: [],
  }
}

/** Récupère un panier par son identifiant opaque. */
export async function getCartByToken(token: string): Promise<Cart> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('carts')
    .select('id, public_token, owner_id, status')
    .eq('public_token', token)
    .maybeSingle()

  if (error) throw network(error.message)
  if (!data) throw notFound('Panier introuvable.')

  const items = await listCartItems(data.id as string)

  return {
    id: data.id as string,
    publicToken: data.public_token as string,
    ownerId: (data.owner_id as string | null) ?? null,
    status: data.status as Cart['status'],
    items,
  }
}

/** Lignes d'un panier. */
export async function listCartItems(cartId: string): Promise<readonly CartItem[]> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('cart_items')
    .select('id, cart_id, creation_id, variant_id, quantity, price_cfa_snapshot')
    .eq('cart_id', cartId)
    .order('created_at', { ascending: true })

  if (error) throw network(error.message)

  return (data ?? []).map(mapCartItem)
}

/**
 * Ajoute une création au panier.
 *
 * Si la même création + variante existe déjà, la quantité est incrémentée
 * (règle de fusion documentée dans SPRINT_02).
 */
export async function addCartItem(
  cartId: string,
  creationId: string,
  variantId: string | null,
  quantity: number,
): Promise<CartItem> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  if (quantity < 1) throw validation('La quantité doit être au moins égale à 1.')

  // Recherche d'une ligne existante (fusion)
  let query = supabase
    .from('cart_items')
    .select('id, quantity')
    .eq('cart_id', cartId)
    .eq('creation_id', creationId)

  query = variantId ? query.eq('variant_id', variantId) : query.is('variant_id', null)

  const { data: existing } = await query.maybeSingle()

  if (existing) {
    const newQuantity = (existing.quantity as number) + quantity
    const { data, error } = await supabase
      .from('cart_items')
      .update({ quantity: newQuantity })
      .eq('id', existing.id as string)
      .select('id, cart_id, creation_id, variant_id, quantity, price_cfa_snapshot')
      .single()

    if (error || !data) throw network(error?.message ?? 'Mise à jour impossible.')
    return mapCartItem(data)
  }

  const { data, error } = await supabase
    .from('cart_items')
    .insert({ cart_id: cartId, creation_id: creationId, variant_id: variantId, quantity })
    .select('id, cart_id, creation_id, variant_id, quantity, price_cfa_snapshot')
    .single()

  if (error || !data) throw network(error?.message ?? 'Ajout impossible.')
  return mapCartItem(data)
}

/** Met à jour la quantité d'une ligne. */
export async function updateCartItemQuantity(
  itemId: string,
  quantity: number,
): Promise<CartItem> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  if (quantity < 1) throw validation('La quantité doit être au moins égale à 1.')

  const { data, error } = await supabase
    .from('cart_items')
    .update({ quantity })
    .eq('id', itemId)
    .select('id, cart_id, creation_id, variant_id, quantity, price_cfa_snapshot')
    .single()

  if (error || !data) throw network(error?.message ?? 'Mise à jour impossible.')
  return mapCartItem(data)
}

/** Retire une ligne du panier. */
export async function removeCartItem(itemId: string): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { error } = await supabase.from('cart_items').delete().eq('id', itemId)
  if (error) throw network(error.message)
}

/** Vide un panier. */
export async function clearCart(cartId: string): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { error } = await supabase.from('cart_items').delete().eq('cart_id', cartId)
  if (error) throw network(error.message)
}

/** Marque un panier comme converti (après création de la demande). */
export async function convertCart(cartId: string): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { error } = await supabase
    .from('carts')
    .update({ status: 'converted' })
    .eq('id', cartId)
    .eq('status', 'active')

  if (error) throw conflict('Le panier a déjà été converti.')
}

function mapCartItem(row: Record<string, unknown>): CartItem {
  return {
    id: row.id as string,
    cartId: row.cart_id as string,
    creationId: row.creation_id as string,
    variantId: (row.variant_id as string | null) ?? null,
    quantity: row.quantity as number,
    priceCfaSnapshot: (row.price_cfa_snapshot as number | null) ?? null,
  }
}
