import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { hasSupabaseConfig, readSupabaseConfig } from './config';

/**
 * Client Supabase **unique** de l'application.
 *
 * Critère d'acceptation 1 : « Un seul client Supabase ». Toute l'application
 * passe par `getSupabaseClient()`. Aucun autre fichier ne doit appeler
 * `createClient`.
 *
 * ## Sécurité
 *
 * Seule la clé publique `anon` est utilisée. La clé `service_role` n'apparaît
 * nulle part dans `src/` — elle contournerait la Row Level Security et
 * exposerait la base entière si elle finissait dans le bundle.
 *
 * ## Cycle de vie
 *
 * Le client est créé à la première demande puis conservé. Créer plusieurs
 * instances dupliquerait les abonnements temps réel et les sessions
 * d'authentification.
 */

let client: SupabaseClient | null = null;

/** Le client a-t-il déjà été créé ? Utile aux tests et au diagnostic. */
export function isSupabaseClientReady(): boolean {
  return client !== null;
}

/**
 * Renvoie le client Supabase, en le créant au premier appel.
 *
 * @throws si la configuration publique est absente. En mode démo, ce
 *         client ne doit jamais être sollicité : l'appelant vérifie le mode
 *         avant.
 */
export function getSupabaseClient(): SupabaseClient {
  if (client) {
    return client;
  }

  if (!hasSupabaseConfig()) {
    throw new Error(
      'Impossible de créer le client Supabase : VITE_SUPABASE_URL et ' +
        'VITE_SUPABASE_ANON_KEY sont absentes. L’application doit rester ' +
        'en mode démo dans ce cas.',
    );
  }

  const { url, anonKey } = readSupabaseConfig();

  client = createClient(url, anonKey, {
    auth: {
      // Pas de session persistante côté navigateur pour l'instant : le site
      // est consultable sans compte. À revoir si l'espace cliente arrive.
      persistSession: false,
      autoRefreshToken: false,
    },
    global: {
      headers: {
        // Identifie l'application dans les journaux Supabase.
        'x-client-info': 'anbs-creart-web',
      },
    },
  });

  return client;
}

/**
 * Réinitialise le client. **Réservé aux tests.**
 *
 * En production, le client vit aussi longtemps que l'application.
 */
export function resetSupabaseClientForTests(): void {
  client = null;
}
