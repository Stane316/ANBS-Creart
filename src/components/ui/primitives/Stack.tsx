import { createElement, type ElementType, type ReactNode } from 'react'

import { cn } from '../cn'

/** Espacement entre les éléments, sur l'échelle de tokens. */
export type StackGap =
  | 'none'
  | '2xs'
  | 'xs'
  | 'sm'
  | 'md'
  | 'lg'
  | 'xl'
  | '2xl'
  | '3xl'

const GAP_CLASSES: Record<StackGap, string> = {
  none: 'gap-0',
  '2xs': 'gap-2xs',
  xs: 'gap-xs',
  sm: 'gap-sm',
  md: 'gap-md',
  lg: 'gap-lg',
  xl: 'gap-xl',
  '2xl': 'gap-2xl',
  '3xl': 'gap-3xl',
}

export type StackDirection = 'vertical' | 'horizontal'
export type StackAlign = 'start' | 'center' | 'end' | 'stretch'
export type StackJustify = 'start' | 'center' | 'end' | 'between'

const ALIGN_CLASSES: Record<StackAlign, string> = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  stretch: 'items-stretch',
}

const JUSTIFY_CLASSES: Record<StackJustify, string> = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
}

export interface StackProps {
  as?: ElementType
  direction?: StackDirection
  gap?: StackGap
  align?: StackAlign
  justify?: StackJustify
  wrap?: boolean
  className?: string
  id?: string
  children?: ReactNode
}

/**
 * Empilement à espacement régulier.
 *
 * L'espacement est sémantique (`md`, `lg`…) et non numérique : le rythme
 * vertical reste cohérent d'une page à l'autre.
 */
export function Stack({
  as = 'div',
  direction = 'vertical',
  gap = 'md',
  align = 'stretch',
  justify = 'start',
  wrap = false,
  className,
  id,
  children,
}: StackProps) {
  return createElement(
    as,
    {
      className: cn(
        'flex',
        direction === 'vertical' ? 'flex-col' : 'flex-row',
        wrap && 'flex-wrap',
        GAP_CLASSES[gap],
        ALIGN_CLASSES[align],
        JUSTIFY_CLASSES[justify],
        className,
      ),
      id,
    },
    children,
  )
}
