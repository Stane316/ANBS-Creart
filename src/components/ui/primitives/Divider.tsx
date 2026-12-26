import { useId, type ReactNode } from 'react'

import { cn } from '../cn'

export type DividerOrientation = 'horizontal' | 'vertical'
export type DividerTone = 'default' | 'strong'

export interface DividerProps {
  orientation?: DividerOrientation
  /** Libellé facultatif, centré sur le trait. */
  label?: ReactNode
  tone?: DividerTone
  className?: string
}

const TONE_CLASSES: Record<DividerTone, string> = {
  default: 'bg-line',
  strong: 'bg-line-strong',
}

/**
 * Séparateur.
 *
 * Sans libellé, c'est un `<hr>` : le séparateur est porté par le
 * langage, pas par une div décorative. Avec libellé, il devient un
 * séparateur nommé, utile pour annoncer une rupture de section.
 */
export function Divider({
  orientation = 'horizontal',
  label,
  tone = 'default',
  className,
}: DividerProps) {
  const toneClass = TONE_CLASSES[tone]
  // Un séparateur n'est pas un rôle « nommé par son contenu » : le libellé
  // visible doit être référencé explicitement pour devenir un nom accessible.
  const labelId = useId()

  if (orientation === 'vertical') {
    return (
      <div
        role="separator"
        aria-orientation="vertical"
        className={cn('h-full w-px shrink-0', toneClass, className)}
      />
    )
  }

  if (!label) {
    return <hr className={cn('h-px w-full border-0', toneClass, className)} />
  }

  return (
    <div
      role="separator"
      aria-orientation="horizontal"
      aria-labelledby={labelId}
      className={cn('flex items-center gap-md', className)}
    >
      <span aria-hidden="true" className={cn('h-px flex-1', toneClass)} />
      <span id={labelId} className="text-caption text-ink-muted">
        {label}
      </span>
      <span aria-hidden="true" className={cn('h-px flex-1', toneClass)} />
    </div>
  )
}
