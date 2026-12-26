import { createElement, type AriaRole, type ElementType, type ReactNode } from 'react'

import { cn } from '../cn'

/** Teinte du texte. `subtle` est réservé aux éléments désactivés. */
export type TextTone =
  | 'default'
  | 'muted'
  | 'subtle'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'inherit'

/** Taille du texte, sur l'échelle typographique. */
export type TextSize =
  | 'micro'
  | 'caption'
  | 'body-s'
  | 'body-m'
  | 'body-l'

export type TextWeight = 'regular' | 'medium' | 'semibold'

const TONE_CLASSES: Record<TextTone, string> = {
  default: 'text-ink',
  muted: 'text-ink-muted',
  subtle: 'text-ink-subtle',
  success: 'text-success',
  warning: 'text-warning',
  error: 'text-error',
  info: 'text-info',
  inherit: 'text-inherit',
}

const SIZE_CLASSES: Record<TextSize, string> = {
  micro: 'text-micro',
  caption: 'text-caption',
  'body-s': 'text-body-s',
  'body-m': 'text-body-m',
  'body-l': 'text-body-l',
}

const WEIGHT_CLASSES: Record<TextWeight, string> = {
  regular: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
}

export interface TextProps {
  /** Élément rendu. `p` par défaut. */
  as?: ElementType
  tone?: TextTone
  size?: TextSize
  weight?: TextWeight
  /** Très rarement nécessaire : un texte long ne doit pas s'étirer. */
  align?: 'start' | 'center' | 'end'
  /** Rôle ARIA, par exemple `alert` pour un message d'erreur. */
  role?: AriaRole
  className?: string
  id?: string
  lang?: string
  title?: string
  children?: ReactNode
}

const ALIGN_CLASSES = {
  start: 'text-start',
  center: 'text-center',
  end: 'text-end',
} as const

/**
 * Texte courant.
 *
 * Toutes les tailles et teintes passent par les tokens : aucune valeur
 * arbitraire ne peut être introduite par une page.
 */
export function Text({
  as = 'p',
  tone = 'default',
  size = 'body-m',
  weight,
  align,
  role,
  className,
  id,
  lang,
  title,
  children,
}: TextProps) {
  return createElement(
    as,
    {
      className: cn(
        'm-0',
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        weight && WEIGHT_CLASSES[weight],
        align && ALIGN_CLASSES[align],
        className,
      ),
      id,
      lang,
      title,
      role,
    },
    children,
  )
}
