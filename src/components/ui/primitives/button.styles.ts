import { cn } from '../cn'

/**
 * Styles du bouton, isolés du composant.
 *
 * Les liens habillés en bouton (`<a>`) réutilisent ces mêmes classes :
 * un même style ne doit jamais être réécrit deux fois.
 *
 * Toutes les valeurs viennent des tokens. Aucune couleur, aucune taille
 * et aucun rayon n'est écrit en dur.
 */

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonSize = 'sm' | 'md' | 'lg'

const BASE_CLASSES = [
  'inline-flex',
  'items-center',
  'justify-center',
  'gap-xs',
  'rounded-control',
  'font-medium',
  'select-none',
  'transition-colors',
  'duration-[var(--creart-duration-fast)]',
  'ease-standard',
  'focus-visible:outline-2',
  'focus-visible:outline-offset-2',
  'focus-visible:outline-focus',
  'disabled:cursor-not-allowed',
  'disabled:opacity-60',
].join(' ')

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary: 'bg-ink text-paper hover:bg-ink-hover active:bg-ink-active',
  secondary:
    'border border-line-strong bg-surface text-ink hover:bg-surface-hover active:bg-surface-active',
  ghost: 'bg-transparent text-ink hover:bg-surface-hover active:bg-surface-active',
  danger: 'bg-error text-paper hover:bg-error-hover active:bg-error-active',
}

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: 'h-control-sm px-sm text-body-s',
  md: 'h-control-md px-lg text-body-m',
  lg: 'h-control-lg px-xl text-body-l',
}

export interface ButtonStyleOptions {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  className?: string
}

/** Retourne les classes d'un bouton pour une variante et une taille. */
export function buttonStyles({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    fullWidth && 'w-full',
    className,
  )
}
