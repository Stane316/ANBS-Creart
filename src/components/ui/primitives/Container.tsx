import { createElement, type ElementType, type ReactNode } from 'react'

import { cn } from '../cn'

/** Largeur maximale du conteneur. */
export type ContainerSize = 'sm' | 'md' | 'lg' | 'xl' | 'full'

const SIZE_CLASSES: Record<ContainerSize, string> = {
  sm: 'max-w-page-sm',
  md: 'max-w-page-md',
  lg: 'max-w-page-lg',
  xl: 'max-w-page-xl',
  full: 'max-w-none',
}

export interface ContainerProps {
  /** Élément rendu. `div` par défaut. */
  as?: ElementType
  /** Largeur maximale. `lg` (64 rem) par défaut. */
  size?: ContainerSize
  /** Classes complémentaires. */
  className?: string
  /** Identifiant, utile pour `aria-labelledby`. */
  id?: string
  children?: ReactNode
}

/**
 * Conteneur centré avec gouttière fluide.
 *
 * La gouttière est un token (`--creart-gutter`) : elle grandit avec la
 * largeur de l'écran au lieu de sauter par paliers.
 */
export function Container({
  as = 'div',
  size = 'lg',
  className,
  id,
  children,
}: ContainerProps) {
  return createElement(
    as,
    {
      className: cn('mx-auto w-full px-gutter', SIZE_CLASSES[size], className),
      id,
    },
    children,
  )
}
