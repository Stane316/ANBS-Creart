/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL du projet Supabase (publique). */
  readonly VITE_SUPABASE_URL?: string
  /** Clé publique « anon » Supabase (publique, jamais service_role). */
  readonly VITE_SUPABASE_ANON_KEY?: string
  /** Destinataire de la demande de personnalisation (Q-607). */
  readonly VITE_WHATSAPP_DESTINATION?: string
  /** Environnement courant : development | test | production. */
  readonly VITE_APP_ENV?: string
  /** Mode démonstration : true tant que le contenu réel n'est pas validé. */
  readonly VITE_DEMO_MODE?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.css' {}
