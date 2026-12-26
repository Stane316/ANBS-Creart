import { createElement, type ReactNode } from 'react'

import { cn } from '../cn'

/** Niveau sémantique : il doit refléter la structure du document. */
export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6

/** Taille visuelle, indépendante du niveau. */
export type HeadingSize = 'display' | 'heading-xl' | 'heading-l' | 'heading-m' | 'heading-s'

export type HeadingTone = 'default' | 'muted' | 'inherit'
export type HeadingFont = 'display' | 'body'

const SIZE_CLASSES: Record<HeadingSize, string> = {
  display: 'text-display',
  'heading-xl': 'text-heading-xl',
  'heading-l': 'text-heading-l',
  'heading-m': 'text-heading-m',
  'heading-s': 'text-heading-s',
}

const TONE_CLASSES: Record<HeadingTone, string> = {
  default: 'text-ink',
  muted: 'text-ink-muted',
  inherit: 'text-inherit',
}

const FONT_CLASSES: Record<HeadingFont, string> = {
  display: 'font-display',
  body: 'font-body',
}

export interface HeadingProps {
  /** Niveau de titre réellement rendu. `2` par défaut. */
  level?: HeadingLevel
  /** Taille visuelle. `heading-l` par défaut. */
  size?: HeadingSize
  tone?: HeadingTone
  font?: HeadingFont
  className?: string
  /** Identifiant, pour `aria-labelledby`. */
  id?: string
  children?: ReactNode
}

/**
 * Titre.
 *
 * Le niveau sémantique et la taille visuelle sont découplés : un `h2`
 * peut être petit sans devenir un `h3`, ce qui préserve le plan du
 * document pour les technologies d'assistance.
 */
export function Heading({
  level = 2,
  size = 'heading-l',
  tone = 'default',
  font = 'display',
  className,
  id,
  children,
}: HeadingProps) {
  return createElement(
    `h${level}`,
    {
      className: cn(
        'm-0 leading-[1.15]',
        FONT_CLASSES[font],
        SIZE_CLASSES[size],
        TONE_CLASSES[tone],
        className,
      ),
      id,
    },
    children,
  )
}
