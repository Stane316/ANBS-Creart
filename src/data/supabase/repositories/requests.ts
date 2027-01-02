import { getSupabaseClient } from '../client';
import { toDataAccessError } from '../errors';
import {
  mapRequestItemRowToLineItem,
  mapRequestRowToAtelierRequest,
  type RequestItemRow,
  type RequestRow,
} from '../mappers';
import type { AtelierRequest } from '../../../types';

/**
 * Repository des demandes.
 *
 * Deux tables : `requests` (l'en-tête) et `request_items` (les lignes).
 * L'écriture d'une demande est donc **deux opérations** — l'en-tête d'abord,
 * puis les lignes qui en dépendent par clé étrangère.
 */

const REQUEST_SELECT = `
  *,
  request_items ( * )
`;

interface RequestWithItems extends RequestRow {
  request_items: RequestItemRow[] | null;
}

/** Récupère les demandes, les plus récentes en premier. */
export async function fetchRequests(): Promise<AtelierRequest[]> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('requests')
    .select(REQUEST_SELECT)
    .order('created_at', { ascending: false });

  if (error) {
    throw toDataAccessError(error, 'Lecture des demandes');
  }

  const rows = (data ?? []) as unknown as RequestWithItems[];

  return rows.map((row) =>
    mapRequestRowToAtelierRequest(row, row.request_items ?? []),
  );
}

/** Forme d'une ligne `requests` à insérer. */
interface RequestInsert {
  kind: AtelierRequest['type'];
  status: AtelierRequest['status'];
  customer_name: string;
  customer_phone: string;
  customer_email: string;
  city: string;
  contact_note: string;
  personalization: Record<string, unknown>;
  financial: Record<string, unknown>;
  is_illustrative: boolean;
}

/** Forme d'une ligne `request_items` à insérer. */
interface RequestItemInsert {
  request_id: string;
  creation_id: string | null;
  quantity: number;
  creation_name_snapshot: string;
  variant_label_snapshot: string | null;
  price_cfa_snapshot: number | null;
}

/**
 * Enregistre une demande et ses lignes.
 *
 * ⚠️  **Limite connue — à trancher avant la mise en service.**
 *
 * La politique `requests_insert_own` (migration 0002) exige
 * `owner_id = auth.uid()`. Un visiteur **non authentifié** ne peut donc pas
 * créer de demande, alors que le formulaire « sur mesure » est justement
 * conçu pour les visiteurs.
 *
 * Trois issues possibles :
 *
 * | Option | Effet |
 * |---|---|
 * | A — Politique autorisant `owner_id is null` | Le plus simple ; ouvre le formulaire au spam |
 * | B — Authentification obligatoire avant envoi | Ferme le spam ; ajoute une friction |
 * | C — Edge Function avec `service_role` | Le plus sûr ; demande un déploiement serveur |
 *
 * Ce repository insère **sans** `owner_id` : il fonctionnera dès que l'option
 * A ou C sera retenue. Avec l'état actuel de la RLS, l'insertion est refusée
 * et l'erreur est remontée comme `DataAccessError` de motif `rejected`.
 *
 * @returns l'identifiant et la référence publique de la demande créée.
 */
export async function insertRequest(
  request: AtelierRequest,
): Promise<{ id: string; reference: string }> {
  const supabase = getSupabaseClient();

  const header: RequestInsert = {
    kind: request.type,
    status: request.status,
    customer_name: request.customerName,
    customer_phone: request.customerPhone,
    customer_email: request.customerEmail,
    city: request.city,
    contact_note: request.notes,
    personalization: request.customDetails ?? {},
    financial: {
      agreedPrice: request.financial.agreedPrice,
      depositReceived: request.financial.depositReceived,
      paymentStatus: request.financial.paymentStatus,
      notes: request.financial.notes,
    },
    is_illustrative: request.isDemoSeed ?? false,
  };

  const { data: created, error: headerError } = await supabase
    .from('requests')
    .insert(header)
    .select('id, public_token')
    .single();

  if (headerError) {
    throw toDataAccessError(headerError, 'Création de la demande');
  }

  const requestId = created.id as string;
  const reference = created.public_token as string;

  if (request.items.length === 0) {
    return { id: requestId, reference };
  }

  const items: RequestItemInsert[] = request.items.map((line) => ({
    request_id: requestId,
    creation_id: line.productId || null,
    quantity: line.quantity,
    creation_name_snapshot: line.productName,
    variant_label_snapshot: line.variantLabel || null,
    price_cfa_snapshot: line.unitPrice,
  }));

  const { error: itemsError } = await supabase.from('request_items').insert(items);

  if (itemsError) {
    // L'en-tête existe mais ses lignes non : la demande est incomplète.
    // On ne tente pas de la supprimer — la RLS n'autorise pas le DELETE sur
    // `requests`, et une demande orpheline est préférable à une perte de
    // trace. L'erreur est remontée pour que l'interface puisse alerter.
    throw toDataAccessError(itemsError, 'Création des lignes de la demande');
  }

  return { id: requestId, reference };
}

/** Met à jour le statut d'une demande. Réservé au rôle `manager`. */
export async function updateRequestStatus(
  id: string,
  status: AtelierRequest['status'],
): Promise<void> {
  const supabase = getSupabaseClient();

  const { error } = await supabase
    .from('requests')
    .update({ status })
    .eq('id', id);

  if (error) {
    throw toDataAccessError(error, 'Mise à jour du statut');
  }
}

export { mapRequestItemRowToLineItem };
