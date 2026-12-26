import { createElement, type ElementType, type ReactNode } from 'react'

import { cn } from '../cn'
import { Heading, type HeadingLevel } from '../primitives/Heading'
import { Text } from '../primitives/Text'

/** `interactive` ajoute un survol : à réserver aux cartes réellement cliquables. */
export type CardVariant = 'default' | 'outline' | 'elevated' | 'interactive'

const VARIANT_CLASSES: Record<CardVariant, string> = {
  default: 'border border-line bg-surface',
  outline: 'border border-line-strong bg-transparent',
  elevated: 'border border-line bg-surface shadow-card',
  interactive:
    'border border-line bg-surface transition-colors duration-[var(--creart-duration-fast)] ease-standard hover:border-line-strong hover:shadow-card',
}

export interface CardProps {
  as?: ElementType
  variant?: CardVariant
  /** Titre de la carte. Son niveau doit suivre la structure de la page. */
  title?: ReactNode
  titleLevel?: HeadingLevel
  /** Texte de présentation, sous le titre. */
  description?: ReactNode
  /** Métadonnée (catégorie, prix, date) affichée au-dessus du titre. */
  meta?: ReactNode
  /** Média placé au-dessus du contenu. */
  media?: ReactNode
  /** Zone d'actions, en pied de carte. */
  actions?: ReactNode
  className?: string
  id?: string
  children?: ReactNode
}

/**
 * Carte de contenu.
 *
 * Hiérarchie imposée par le Design System : média → métadonnée → titre →
 * description → action. Une carte n'est pas une surface flottante
 * gratuite : la variante `elevated` reste l'exception.
 */
export function Card({
  as = 'article',
  variant = 'default',
  title,
  titleLevel = 3,
  description,
  meta,
  media,
  actions,
  className,
  id,
  children,
}: CardProps) {
  return createElement(
    as,
    { className: cn('overflow-hidden rounded-card', VARIANT_CLASSES[variant], className), id },
    <>
      {media ? <div>{media}</div> : null}

      <div className="flex flex-col gap-sm p-lg">
        {meta ? (
          <Text as="p" size="caption" tone="muted" weight="medium" className="m-0">
            {meta}
          </Text>
        ) : null}

        {title ? (
          <Heading level={titleLevel} size="heading-s" className="leading-snug">
            {title}
          </Heading>
        ) : null}

        {description ? (
          <Text as="p" size="body-s" tone="muted" className="m-0">
            {description}
          </Text>
        ) : null}

        {children}

        {actions ? (
          <div className="flex flex-wrap items-center gap-sm pt-xs">{actions}</div>
        ) : null}
      </div>
    </>,
  )
}
