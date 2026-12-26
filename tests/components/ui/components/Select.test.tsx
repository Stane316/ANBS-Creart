import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Select } from '../../../../src/components/ui'

const OPTIONS = [
  { value: 'bleu', label: 'Bleu' },
  { value: 'rouge', label: 'Rouge' },
  { value: 'indisponible', label: 'Indisponible', disabled: true },
]

describe('Select', () => {
  it('associe le libellé au contrôle', () => {
    render(<Select id="couleur" label="Couleur" options={OPTIONS} />)
    expect(screen.getByLabelText(/Couleur/)).toHaveAttribute('id', 'couleur')
  })

  it('rend toutes les options', () => {
    render(<Select id="couleur" label="Couleur" options={OPTIONS} />)

    expect(screen.getByRole('option', { name: 'Bleu' })).toBeInTheDocument()
    expect(screen.getByRole('option', { name: 'Rouge' })).toBeInTheDocument()
  })

  it('marque les options indisponibles', () => {
    render(<Select id="couleur" label="Couleur" options={OPTIONS} />)
    expect(screen.getByRole('option', { name: 'Indisponible' })).toBeDisabled()
  })

  it('propose une option vide quand un libellé d’attente est fourni', () => {
    render(<Select id="couleur" label="Couleur" options={OPTIONS} placeholder="Choisir…" />)
    expect(screen.getByRole('option', { name: 'Choisir…' })).toBeInTheDocument()
  })

  it('ne propose pas d’option vide sans libellé d’attente', () => {
    render(<Select id="couleur" label="Couleur" options={OPTIONS} />)
    expect(screen.getAllByRole('option')).toHaveLength(3)
  })

  it('signale l’état invalide', () => {
    render(
      <Select id="couleur" label="Couleur" options={OPTIONS} error="Choisissez une couleur." />,
    )

    expect(screen.getByLabelText(/Couleur/)).toHaveAttribute('aria-invalid', 'true')
  })

  it('référence l’aide et l’erreur dans aria-describedby', () => {
    render(
      <Select
        id="couleur"
        label="Couleur"
        options={OPTIONS}
        hint="Une teinte par demande."
        error="Choisissez une couleur."
      />,
    )

    expect(screen.getByLabelText(/Couleur/)).toHaveAttribute(
      'aria-describedby',
      'couleur-aide couleur-erreur',
    )
  })

  it('n’expose pas d’aria-describedby vide', () => {
    render(<Select id="couleur" label="Couleur" options={OPTIONS} />)
    expect(screen.getByLabelText(/Couleur/)).not.toHaveAttribute('aria-describedby')
  })

  it('transmet le caractère obligatoire au contrôle', () => {
    render(<Select id="couleur" label="Couleur" options={OPTIONS} required />)
    expect(screen.getByLabelText(/Couleur/)).toBeRequired()
  })

  it('appelle onChange avec la valeur choisie', async () => {
    const onChange = vi.fn()
    render(<Select id="couleur" label="Couleur" options={OPTIONS} onChange={onChange} />)

    await userEvent.selectOptions(screen.getByLabelText(/Couleur/), 'rouge')

    expect(onChange).toHaveBeenCalledTimes(1)
    expect(screen.getByLabelText<HTMLSelectElement>(/Couleur/).value).toBe('rouge')
  })
})
