/**
 * Client Supabase — P2-B16 / D-27.
 *
 * Le client n'est créé que si Supabase est configuré. Sinon, toutes les
 * opérations retournent une erreur explicite plutôt que de planter.
 *
 * ⚠️  Seule la clé publique « anon » est utilisée côté client.
 *     La clé « service_role » n'est jamais importée ici.
 */

import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { SUPABASE_ANON_KEY, SUPABASE_URL, isSupabaseConfigured } from './config.ts'

let client: SupabaseClient | null = null

/**
 * Retourne le client Supabase, ou `null` s'il n'est pas configuré.
 *
 * L'interface doit vérifier `isSupabaseConfigured()` avant d'appeler
 * cette fonction, et afficher un message explicite sinon.
 */
export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured()) return null

  if (client === null) {
    // Les deux valeurs sont non null grâce à isSupabaseConfigured().
    client = createClient(SUPABASE_URL!, SUPABASE_ANON_KEY!, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  }

  return client
}

/** Erreur typée quand Supabase n'est pas configuré. */
export class SupabaseNotConfiguredError extends Error {
  constructor() {
    super('Supabase n’est pas configuré. Renseignez VITE_SUPABASE_URL et VITE_SUPABASE_ANON_KEY.')
    this.name = 'SupabaseNotConfiguredError'
  }
}

/** Retourne le client ou lève une erreur explicite. */
export function requireSupabase(): SupabaseClient {
  const instance = getSupabase()
  if (instance === null) throw new SupabaseNotConfiguredError()
  return instance
}
