/// <reference types="vite/client" />

/**
 * Variables d'environnement exposées au navigateur.
 *
 * ⚠️  Tout ce qui est préfixé `VITE_` est **embarqué dans le bundle JavaScript**
 * et donc lisible par n'importe quel visiteur. Seules les clés publiques ont
 * leur place ici.
 *
 * La clé `service_role` de Supabase **ne doit jamais** apparaître dans ce
 * fichier ni dans aucune variable `VITE_*`. Elle contourne la Row Level
 * Security : sa fuite exposerait l'intégralité de la base.
 */
interface ImportMetaEnv {
  /** URL du projet Supabase. Absente en mode démo. */
  readonly VITE_SUPABASE_URL?: string;

  /**
   * Clé publique `anon`. Absente en mode démo.
   *
   * C'est la SEULE clé Supabase autorisée côté client.
   */
  readonly VITE_SUPABASE_ANON_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
