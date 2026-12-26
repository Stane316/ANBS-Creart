/**
 * API du catalogue — P2-B16.
 *
 * Lecture publique des catégories, créations, variantes et médias.
 * Aucune écriture côté client : la gestion relève de l'administration.
 */

import { getSupabase } from '../supabase.ts'
import type { Category, Creation, Media, Variant } from './types.ts'
import { network, notConfigured, notFound } from './errors.ts'

/** Catégories publiées, dans l'ordre de position. */
export async function listCategories(): Promise<readonly Category[]> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('categories')
    .select('id, slug, name, description, position, is_published, is_illustrative')
    .eq('is_published', true)
    .is('deleted_at', null)
    .order('position', { ascending: true })

  if (error) throw network(error.message)

  return (data ?? []).map((row) => ({
    id: row.id as string,
    slug: row.slug as string,
    name: row.name as string,
    description: (row.description as string | null) ?? null,
    position: row.position as number,
    isPublished: row.is_published as boolean,
    isIllustrative: row.is_illustrative as boolean,
  }))
}

/** Créations publiées et disponibles, éventuellement filtrées par catégorie. */
export async function listCreations(categoryId?: string): Promise<readonly Creation[]> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  let query = supabase
    .from('creations')
    .select(
      'id, category_id, slug, name, description, kind, price_cfa, price_is_visible, quantity_available, is_published, is_available, is_illustrative',
    )
    .eq('is_published', true)
    .eq('is_available', true)
    .is('deleted_at', null)

  if (categoryId) query = query.eq('category_id', categoryId)

  const { data, error } = await query.order('created_at', { ascending: false })

  if (error) throw network(error.message)

  return (data ?? []).map(mapCreation)
}

/** Une création par son slug. */
export async function getCreationBySlug(slug: string): Promise<Creation> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('creations')
    .select(
      'id, category_id, slug, name, description, kind, price_cfa, price_is_visible, quantity_available, is_published, is_available, is_illustrative',
    )
    .eq('slug', slug)
    .eq('is_published', true)
    .is('deleted_at', null)
    .maybeSingle()

  if (error) throw network(error.message)
  if (!data) throw notFound('Création introuvable.')

  return mapCreation(data)
}

/** Variantes d'une création. */
export async function listVariants(creationId: string): Promise<readonly Variant[]> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('variants')
    .select('id, creation_id, label, price_delta_cfa, is_available, position')
    .eq('creation_id', creationId)
    .order('position', { ascending: true })

  if (error) throw network(error.message)

  return (data ?? []).map((row) => ({
    id: row.id as string,
    creationId: row.creation_id as string,
    label: row.label as string,
    priceDeltaCfa: (row.price_delta_cfa as number | null) ?? null,
    isAvailable: row.is_available as boolean,
    position: row.position as number,
  }))
}

/** Médias d'une création. */
export async function listMedia(creationId: string): Promise<readonly Media[]> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { data, error } = await supabase
    .from('media')
    .select('id, creation_id, storage_path, rights_status, rights_note, alt_text, is_primary, position')
    .eq('creation_id', creationId)
    .order('position', { ascending: true })

  if (error) throw network(error.message)

  return (data ?? []).map((row) => ({
    id: row.id as string,
    creationId: (row.creation_id as string | null) ?? null,
    storagePath: row.storage_path as string,
    rightsStatus: row.rights_status as Media['rightsStatus'],
    rightsNote: (row.rights_note as string | null) ?? null,
    altText: (row.alt_text as string | null) ?? null,
    isPrimary: row.is_primary as boolean,
    position: row.position as number,
  }))
}

function mapCreation(row: Record<string, unknown>): Creation {
  return {
    id: row.id as string,
    categoryId: row.category_id as string,
    slug: row.slug as string,
    name: row.name as string,
    description: (row.description as string | null) ?? null,
    kind: row.kind as Creation['kind'],
    priceCfa: (row.price_cfa as number | null) ?? null,
    priceIsVisible: row.price_is_visible as boolean,
    quantityAvailable: (row.quantity_available as number | null) ?? null,
    isPublished: row.is_published as boolean,
    isAvailable: row.is_available as boolean,
    isIllustrative: row.is_illustrative as boolean,
  }
}
