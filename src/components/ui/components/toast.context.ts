import { createContext, useContext } from 'react'

/**
 * Contexte des notifications.
 *
 * Isolé du composant `ToastProvider` pour deux raisons :
 * - le hook `useToast` n'est pas un composant, et un fichier qui mélange
 *   les deux casse le rechargement à chaud ;
 * - les consommateurs n'importent que ce dont ils ont besoin.
 */

/** Teinte du message. */
export type ToastVariant = 'info' | 'success' | 'warning' | 'error'

export interface ToastInput {
  /** Titre court, facultatif. */
  title?: string
  /** Message principal. */
  message: string
  variant?: ToastVariant
  /**
   * Durée d'affichage en millisecondes.
   * `null` : la notification ne se ferme jamais toute seule — à utiliser
   * pour une information que la personne doit lire à son rythme.
   */
  duration?: number | null
}

export interface ToastContextValue {
  /** Ajoute une notification et retourne son identifiant. */
  push: (input: ToastInput) => string
  /** Retire une notification. */
  dismiss: (id: string) => void
  /** Retire toutes les notifications. */
  dismissAll: () => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)

/** Accès à la file de notifications. Doit être utilisé dans un `ToastProvider`. */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast doit être utilisé à l’intérieur d’un ToastProvider.')
  }

  return context
}
