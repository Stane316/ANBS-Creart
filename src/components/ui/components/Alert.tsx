import type { ReactNode } from 'react'

import { cn } from '../cn'
import { Icon, type IconName } from '../primitives/Icon'

export type AlertVariant = 'info' | 'success' | 'warning' | 'error'

interface AlertStyle {
  container: string
  icon: string
  iconName: IconName
  /** `alert` interrompt ; `status` informe sans interrompre. */
  role: 'alert' | 'status'
}

const VARIANTS: Record<AlertVariant, AlertStyle> = {
  info: {
    container: 'border-info/30 bg-info-surface text-info',
    icon: 'text-info',
    iconName: 'info',
    role: 'status',
  },
  success: {
    container: 'border-success/30 bg-success-surface text-success',
    icon: 'text-success',
    iconName: 'check',
    role: 'status',
  },
  warning: {
    container: 'border-warning/30 bg-warning-surface text-warning',
    icon: 'text-warning',
    iconName: 'warning',
    role: 'alert',
  },
  error: {
    container: 'border-error/30 bg-error-surface text-error',
    icon: 'text-error',
    iconName: 'warning',
    role: 'alert',
  },
}

export interface AlertProps {
  variant?: AlertVariant
  title?: ReactNode
  children?: ReactNode
  /** Affiche un bouton de fermeture. */
  dismissible?: boolean
  onDismiss?: () => void
  className?: string
}

/**
 * Message contextuel.
 *
 * Le rôle est choisi selon la gravité : une erreur ou un avertissement
 * interrompt la lecture (`alert`), une information ou une confirmation
 * ne l'interrompt pas (`status`). Un message non culpabilisant, localisé
 * et actionnable est préférable à un message technique.
 */
export function Alert({
  variant = 'info',
  title,
  children,
  dismissible = false,
  onDismiss,
  className,
}: AlertProps) {
  const style = VARIANTS[variant]

  return (
    <div
      role={style.role}
      className={cn('flex items-start gap-sm rounded-card border p-md', style.container, className)}
    >
      <Icon name={style.iconName} size="md" className={cn('mt-2xs', style.icon)} />

      <div className="flex min-w-0 flex-1 flex-col gap-2xs">
        {title ? <p className="m-0 text-label font-semibold">{title}</p> : null}
        {children ? <div className="text-body-s">{children}</div> : null}
      </div>

      {dismissible ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fermer ce message"
          className="rounded-control p-2xs text-current transition-colors duration-[var(--creart-duration-fast)] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        >
          <Icon name="close" size="sm" />
        </button>
      ) : null}
    </div>
  )
}
