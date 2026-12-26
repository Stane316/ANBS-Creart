/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Destinataire de la demande de personnalisation (Q-607). */
  readonly VITE_WHATSAPP_DESTINATION?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

declare module '*.css' {}
