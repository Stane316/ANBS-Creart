import type { ButtonHTMLAttributes } from 'react'

import { cn } from '../cn'
import { Icon } from './Icon'
import { buttonStyles, type ButtonSize, type ButtonVariant } from './button.styles'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Hiérarchie visuelle. Une section ne doit en proposer qu'un seul `primary`. */
  variant?: ButtonVariant
  size?: ButtonSize
  /** `true` : le bouton est occupé, il ne peut plus être activé. */
  loading?: boolean
  /** Texte annoncé pendant le chargement. */
  loadingLabel?: string
  fullWidth?: boolean
}

/**
 * Bouton d'action.
 *
 * États couverts : repos, survol, focus visible, actif, désactivé,
 * chargement. Le chargement passe le bouton en `disabled` **et**
 * `aria-busy` : un clic ne doit pas déclencher deux envois.
 */
export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  loadingLabel = 'Chargement en cours',
  fullWidth = false,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: ButtonProps) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      className={cn(buttonStyles({ variant, size, fullWidth }), className)}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <Icon name="spinner" size="sm" /> : null}
      <span>{children}</span>
      {loading ? <span className="visually-hidden">{loadingLabel}</span> : null}
    </button>
  )
}
