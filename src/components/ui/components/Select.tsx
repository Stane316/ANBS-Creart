import type { SelectHTMLAttributes } from 'react'

import { cn } from '../cn'
import { Icon } from '../primitives/Icon'
import { Field } from './Field'
import { fieldControlStyles } from './field.styles'
import { fieldDescribedBy } from './field.ids'

export interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

export interface SelectProps
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'id' | 'required'> {
  id: string
  label: string
  options: readonly SelectOption[]
  /** Option vide proposée avant tout choix. `undefined` : aucune option vide. */
  placeholder?: string
  hint?: string
  error?: string
  required?: boolean
  optionalLabel?: string
}

/**
 * Liste de choix native.
 *
 * Le `<select>` natif est conservé volontairement : il est utilisable au
 * clavier, par lecteur d'écran et par les fonctions de recherche de
 * l'outil, sans réimplémentation d'une liste déroulable personnalisée.
 */
export function Select({
  id,
  label,
  options,
  placeholder,
  hint,
  error,
  required = false,
  optionalLabel,
  className,
  ...rest
}: SelectProps) {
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
      <div className="relative">
        <select
          id={id}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            fieldControlStyles({ invalid: Boolean(error) }),
            'h-control-md appearance-none pe-2xl',
            className,
          )}
          {...rest}
        >
          {placeholder !== undefined ? (
            <option value="">{placeholder}</option>
          ) : null}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>

        <Icon
          name="chevron-down"
          size="sm"
          className="pointer-events-none absolute end-md top-1/2 -translate-y-1/2 text-ink-muted"
        />
      </div>
    </Field>
  )
}
