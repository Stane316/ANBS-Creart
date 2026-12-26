/**
 * Configuration d'environnement — P2-B17.
 *
 * Centralise la lecture des variables d'environnement et leur validation.
 * Aucune valeur n'est inventée : une variable absente est signalée, jamais
 * remplacée par une valeur par défaut silencieuse.
 */

export type AppEnv = 'development' | 'test' | 'production'

interface EnvShape {
  readonly VITE_SUPABASE_URL?: string
  readonly VITE_SUPABASE_ANON_KEY?: string
  readonly VITE_WHATSAPP_DESTINATION?: string
  readonly VITE_APP_ENV?: string
  readonly VITE_DEMO_MODE?: string
}

// `import.meta.env` est injecté par Vite au build. Sous Node (tests),
// il est absent : on retombe sur un objet vide pour garder des valeurs sûres.
const env: EnvShape =
  (import.meta as unknown as { env?: EnvShape }).env ?? {}

/** Environnement courant, avec repli explicite sur `development`. */
export const APP_ENV: AppEnv = (() => {
  const raw = env.VITE_APP_ENV
  if (raw === 'test' || raw === 'production') return raw
  return 'development'
})()

/** Mode démonstration : vrai par défaut tant que le contenu réel n'est pas validé. */
export const DEMO_MODE: boolean = env.VITE_DEMO_MODE !== 'false'

/** URL du projet Supabase, ou `null` si non configurée. */
export const SUPABASE_URL: string | null = env.VITE_SUPABASE_URL?.trim() || null

/** Clé publique « anon » Supabase, ou `null` si non configurée. */
export const SUPABASE_ANON_KEY: string | null = env.VITE_SUPABASE_ANON_KEY?.trim() || null

/** Destinataire WhatsApp, ou `null` si non configuré (Q-607). */
export const WHATSAPP_DESTINATION: string | null = env.VITE_WHATSAPP_DESTINATION?.trim() || null

/** Supabase est-il configuré ? */
export function isSupabaseConfigured(): boolean {
  return SUPABASE_URL !== null && SUPABASE_ANON_KEY !== null
}

/**
 * Variables requises manquantes.
 *
 * Retourne la liste des noms de variables absentes, pour permettre à
 * l'interface d'afficher un message explicite plutôt qu'une erreur cryptique.
 */
export function missingRequiredEnv(): readonly string[] {
  const missing: string[] = []

  if (!SUPABASE_URL) missing.push('VITE_SUPABASE_URL')
  if (!SUPABASE_ANON_KEY) missing.push('VITE_SUPABASE_ANON_KEY')

  return missing
}
