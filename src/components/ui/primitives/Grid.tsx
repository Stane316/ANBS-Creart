import { createElement, type ElementType, type ReactNode } from 'react'

import { cn } from '../cn'

/** Nombre de colonnes. `auto` s'appuie sur `minItemWidth`. */
export type GridColumns = 1 | 2 | 3 | 4 | 5 | 6 | 12 | 'auto'

/** Espacement entre les cellules, sur l'échelle de tokens. */
export type GridGap = 'none' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'

/** Largeur minimale d'un élément en mode `auto` (remplissage fluide). */
export type GridMinItemWidth = 'sm' | 'md' | 'lg'

const COLUMN_CLASSES: Record<GridColumns, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  12: 'grid-cols-12',
  auto: 'grid-cols-[repeat(auto-fit,minmax(0,1fr))]',
}

const AUTO_FILL_CLASSES: Record<GridMinItemWidth, string> = {
  sm: 'grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]',
  md: 'grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]',
  lg: 'grid-cols-[repeat(auto-fit,minmax(20rem,1fr))]',
}

const GAP_CLASSES: Record<GridGap, string> = {
  none: 'gap-0',
  '2xs': 'gap-2xs',
  xs: 'gap-xs',
  sm: 'gap-sm',
  md: 'gap-md',
  lg: 'gap-lg',
  xl: 'gap-xl',
  '2xl': 'gap-2xl',
}

export interface GridProps {
  as?: ElementType
  /** Colonnes fixes, ou `auto` avec `minItemWidth`. */
  columns?: GridColumns
  /** Uniquement en mode `auto`. */
  minItemWidth?: GridMinItemWidth
  gap?: GridGap
  className?: string
  id?: string
  children?: ReactNode
}

/**
 * Grille à colonnes égales.
 *
 * En mode `auto`, la grille se recompose toute seule selon la largeur
 * disponible : c'est ce qui évite les ruptures de mise en page sur
 * mobile sans multiplier les points d'arrêt.
 */
export function Grid({
  as = 'div',
  columns = 2,
  minItemWidth = 'md',
  gap = 'md',
  className,
  id,
  children,
}: GridProps) {
  const columnClass =
    columns === 'auto' ? AUTO_FILL_CLASSES[minItemWidth] : COLUMN_CLASSES[columns]

  return createElement(
    as,
    {
      className: cn('grid', columnClass, GAP_CLASSES[gap], className),
      id,
    },
    children,
  )
}
