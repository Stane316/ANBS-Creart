import { cn } from '../cn'

/**
 * Styles partagés des contrôles de formulaire.
 *
 * Sélection et zone de texte partagent exactement la même apparence :
 * un champ ne doit pas changer de hauteur ou de bordure selon son type.
 */

export interface FieldControlStyleOptions {
  /** `true` : le champ est en erreur, la bordure le signale. */
  invalid?: boolean
  className?: string
}

const BASE_CLASSES = [
  'w-full',
  'rounded-control',
  'border',
  'bg-surface',
  'px-md',
  'py-sm',
  'text-body-m',
  'text-ink',
  'transition-colors',
  'duration-[var(--creart-duration-fast)]',
  'ease-standard',
  'placeholder:text-ink-subtle',
  'focus-visible:outline-2',
  'focus-visible:outline-offset-2',
  'focus-visible:outline-focus',
  'disabled:cursor-not-allowed',
  'disabled:bg-surface-muted',
  'disabled:text-ink-muted',
].join(' ')

/** Retourne les classes d'un contrôle de formulaire. */
export function fieldControlStyles({ invalid = false, className }: FieldControlStyleOptions = {}) {
  return cn(BASE_CLASSES, invalid ? 'border-error' : 'border-line-strong', className)
}
