import type { ReactNode } from 'react'

import { cn } from '../cn'
import { Icon, type IconName } from '../primitives/Icon'

/** Teinte sémantique. `brand` ne doit pas servir à porter un statut. */
export type BadgeVariant =
  | 'neutral'
  | 'success'
  | 'warning'
  | 'error'
  | 'info'
  | 'brand'

export type BadgeSize = 'sm' | 'md'

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  neutral: 'bg-surface-muted text-ink-muted',
  success: 'bg-success-surface text-success',
  warning: 'bg-warning-surface text-warning',
  error: 'bg-error-surface text-error',
  info: 'bg-info-surface text-info',
  brand: 'bg-thread-soft text-thread-strong',
}

const SIZE_CLASSES: Record<BadgeSize, string> = {
  sm: 'px-xs py-2xs text-micro',
  md: 'px-sm py-2xs text-caption',
}

export interface BadgeProps {
  variant?: BadgeVariant
  size?: BadgeSize
  /** Icône facultative, décorative : le texte porte le sens. */
  icon?: IconName
  children: ReactNode
  className?: string
}

/**
 * Étiquette courte : statut, catégorie, mention.
 *
 * Le texte reste l'information principale. La couleur ne porte jamais
 * le sens seule — un badge sans texte n'a pas de sens.
 */
export function Badge({
  variant = 'neutral',
  size = 'sm',
  icon,
  children,
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2xs rounded-pill font-medium',
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
    >
      {icon ? <Icon name={icon} size="sm" /> : null}
      {children}
    </span>
  )
}
