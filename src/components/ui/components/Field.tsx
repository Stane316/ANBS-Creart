import type { ReactNode } from 'react'

import { cn } from '../cn'
import { Text } from '../primitives/Text'
import { fieldErrorId, fieldHintId } from './field.ids'

export interface FieldProps {
  /** Identifiant du contrôle associé : le `<label>` pointe dessus. */
  id: string
  label: ReactNode
  /**
   * `true` : le champ est obligatoire. Le contrôle doit aussi porter
   * l'attribut `required` pour que l'information soit transmise
   * nativement aux technologies d'assistance.
   */
  required?: boolean
  /** Texte d'aide, affiché sous le libellé. */
  hint?: ReactNode
  /** Message d'erreur. Sa présence annonce le problème. */
  error?: ReactNode
  requiredLabel?: string
  optionalLabel?: string
  className?: string
  children: ReactNode
}

/**
 * Enveloppe de champ : libellé, aide, erreur.
 *
 * Le libellé n'est jamais remplacé par un `placeholder` : un placeholder
 * disparaît à la première lettre saisie et n'est pas un libellé
 * accessible. La mention « obligatoire » ou « facultatif » est écrite,
 * jamais déduite d'un astérisque seul.
 */
export function Field({
  id,
  label,
  required = false,
  hint,
  error,
  requiredLabel = 'obligatoire',
  optionalLabel = 'facultatif',
  className,
  children,
}: FieldProps) {
  return (
    <div className={cn('flex flex-col gap-xs', className)}>
      <label
        htmlFor={id}
        className="flex flex-wrap items-baseline gap-xs text-label font-medium text-ink"
      >
        <span>{label}</span>
        {/* Espace explicite : sans lui, le nom accessible serait « Couleur obligatoire » collé. */}
        {' '}
        <Text as="span" size="micro" tone="muted" weight="regular">
          {required ? requiredLabel : optionalLabel}
        </Text>
      </label>

      {hint ? (
        <Text as="p" id={fieldHintId(id)} size="body-s" tone="muted" className="m-0">
          {hint}
        </Text>
      ) : null}

      {children}

      {error ? (
        <Text as="p" id={fieldErrorId(id)} size="body-s" tone="error" role="alert" className="m-0">
          {error}
        </Text>
      ) : null}
    </div>
  )
}
