import { getSupabaseClient } from '../client';
import { toDataAccessError } from '../errors';
import {
  mapCreationRowToProduct,
  type CreationRow,
  type MediaRow,
  type VariantRow,
} from '../mappers';
import type { Product } from '../../../types';

/**
 * Repository du catalogue.
 *
 * Une seule requête récupère les créations avec leurs variantes, leurs
 * médias et le code métier de leur catégorie — grâce aux liaisons PostgREST.
 * Cela évite le problème N+1 sur un catalogue qui peut comporter des centaines
 * de pièces.
 */

/** Colonnes et liaisons demandées à PostgREST. */
const CATALOG_SELECT = `
  *,
  variants ( * ),
  media ( * ),
  categories ( code )
`;

/** Ligne `creations` enrichie des liaisons. */
interface CreationWithRelations extends CreationRow {
  variants: VariantRow[] | null;
  media: MediaRow[] | null;
  categories: { code: string | null } | null;
}

export interface FetchCatalogOptions {
  /**
   * Inclure les créations archivées.
   *
   * `false` par défaut : un visiteur ne doit jamais voir une pièce retirée.
   * Le rôle `manager` peut passer `true` pour l'administration.
   */
  includeArchived?: boolean;
}

/**
 * Récupère le catalogue.
 *
 * @throws {DataAccessError} si la requête est refusée ou si le réseau tombe.
 */
export async function fetchCatalog(
  options: FetchCatalogOptions = {},
): Promise<Product[]> {
  const supabase = getSupabaseClient();

  let query = supabase
    .from('creations')
    .select(CATALOG_SELECT)
    .order('created_at', { ascending: false });

  if (!options.includeArchived) {
    query = query.eq('publication_status', 'publie');
  }

  const { data, error } = await query;

  if (error) {
    throw toDataAccessError(error, 'Lecture du catalogue');
  }

  const rows = (data ?? []) as unknown as CreationWithRelations[];

  return rows.map((row) =>
    mapCreationRowToProduct(
      row,
      row.categories?.code ?? null,
      row.variants ?? [],
      row.media ?? [],
    ),
  );
}

/** Récupère une création par son identifiant. `null` si introuvable. */
export async function fetchProductById(id: string): Promise<Product | null> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('creations')
    .select(CATALOG_SELECT)
    .eq('id', id)
    .maybeSingle();

  if (error) {
    throw toDataAccessError(error, 'Lecture d’une création');
  }

  if (!data) {
    return null;
  }

  const row = data as unknown as CreationWithRelations;

  return mapCreationRowToProduct(
    row,
    row.categories?.code ?? null,
    row.variants ?? [],
    row.media ?? [],
  );
}
