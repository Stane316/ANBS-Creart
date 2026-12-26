import type { TextareaHTMLAttributes } from 'react'

import { cn } from '../cn'
import { Field } from './Field'
import { fieldControlStyles } from './field.styles'
import { fieldDescribedBy } from './field.ids'

export interface TextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id' | 'required'> {
  id: string
  label: string
  hint?: string
  error?: string
  required?: boolean
  optionalLabel?: string
  /** Nombre de lignes visibles. `3` par défaut. */
  rows?: number
}

/**
 * Zone de texte.
 *
 * Le redimensionnement vertical est autorisé : une personne qui écrit
 * une demande longue doit pouvoir voir ce qu'elle écrit.
 */
export function Textarea({
  id,
  label,
  hint,
  error,
  required = false,
  optionalLabel,
  rows = 3,
  className,
  ...rest
}: TextareaProps) {
  const describedBy = fieldDescribedBy(id, {
    hasHint: Boolean(hint),
    hasError: Boolean(error),
  })

  return (
    <Field
      id={id}
      label={label}
      required={required}
      hint={hint}
      error={error}
      optionalLabel={optionalLabel}
    >
      <textarea
        id={id}
        rows={rows}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          fieldControlStyles({ invalid: Boolean(error) }),
          'min-h-control-md resize-y',
          className,
        )}
        {...rest}
      />
    </Field>
  )
}
