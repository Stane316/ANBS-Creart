import type { ReactNode } from 'react'

import { cn } from '../cn'

/** Jeu d'icônes cohérent : trait 1,5, boîte 24 × 24, aucune famille mélangée. */
export type IconName =
  | 'check'
  | 'close'
  | 'info'
  | 'warning'
  | 'chevron-down'
  | 'arrow-right'
  | 'plus'
  | 'minus'
  | 'trash'
  | 'copy'
  | 'spinner'
  | 'search'
  | 'menu'

export type IconSize = 'sm' | 'md' | 'lg'

const SIZE_CLASSES: Record<IconSize, string> = {
  sm: 'size-4',
  md: 'size-5',
  lg: 'size-6',
}

const ICONS: Record<IconName, ReactNode> = {
  check: <path d="m4 12.5 5 5L20 6.5" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8h.01" />
    </>
  ),
  warning: (
    <>
      <path d="M12 4 2.8 20h18.4L12 4Z" />
      <path d="M12 10v4M12 17h.01" />
    </>
  ),
  'chevron-down': <path d="m6 9 6 6 6-6" />,
  'arrow-right': <path d="M4 12h16M14 6l6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  minus: <path d="M5 12h14" />,
  trash: (
    <>
      <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M15 5H6a1 1 0 0 0-1 1v9" />
    </>
  ),
  spinner: <path d="M12 3a9 9 0 1 0 9 9" />,
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
}

export interface IconProps {
  name: IconName
  size?: IconSize
  /**
   * Libellé accessible. Sans libellé, l'icône est décorative
   * (`aria-hidden`) : une icône purement visuelle ne doit pas être
   * annoncée deux fois.
   */
  title?: string
  className?: string
}

/**
 * Icône vectorielle en ligne.
 *
 * Aucune police d'icônes, aucun fichier externe : le rendu ne dépend
 * d'aucun réseau. Le trait et la boîte sont identiques pour toutes les
 * icônes, ce qui garantit la cohérence demandée par le Design System.
 */
export function Icon({ name, size = 'md', title, className }: IconProps) {
  const isMeaningful = Boolean(title)

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden={isMeaningful ? undefined : true}
      focusable="false"
      role={isMeaningful ? 'img' : undefined}
      aria-label={title}
      className={cn(
        'shrink-0',
        SIZE_CLASSES[size],
        name === 'spinner' && 'animate-spin',
        className,
      )}
    >
      {ICONS[name]}
    </svg>
  )
}
