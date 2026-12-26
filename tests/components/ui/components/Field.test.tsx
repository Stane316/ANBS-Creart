import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Field } from '../../../../src/components/ui'

describe('Field', () => {
  it('associe le libellé au contrôle', () => {
    render(
      <Field id="couleur" label="Couleur">
        <input id="couleur" />
      </Field>,
    )

    expect(screen.getByLabelText(/Couleur/)).toHaveAttribute('id', 'couleur')
  })

  it('annonce qu’un champ est obligatoire', () => {
    render(
      <Field id="couleur" label="Couleur" required>
        <input id="couleur" />
      </Field>,
    )

    expect(screen.getByText('obligatoire')).toBeInTheDocument()
  })

  it('annonce qu’un champ est facultatif', () => {
    render(
      <Field id="remarques" label="Remarques">
        <input id="remarques" />
      </Field>,
    )

    expect(screen.getByText('facultatif')).toBeInTheDocument()
  })

  it('expose l’aide sous un identifiant stable', () => {
    render(
      <Field id="couleur" label="Couleur" hint="Choisissez une teinte">
        <input id="couleur" />
      </Field>,
    )

    expect(document.getElementById('couleur-aide')).toHaveTextContent('Choisissez une teinte')
  })

  it('expose l’erreur comme une alerte', () => {
    render(
      <Field id="couleur" label="Couleur" error="La couleur est obligatoire.">
        <input id="couleur" />
      </Field>,
    )

    const error = screen.getByRole('alert')
    expect(error).toHaveAttribute('id', 'couleur-erreur')
    expect(error).toHaveTextContent('La couleur est obligatoire.')
  })

  it('ne rend ni aide ni erreur quand elles sont absentes', () => {
    render(
      <Field id="couleur" label="Couleur">
        <input id="couleur" />
      </Field>,
    )

    expect(document.getElementById('couleur-aide')).toBeNull()
    expect(document.getElementById('couleur-erreur')).toBeNull()
    expect(screen.queryByRole('alert')).toBeNull()
  })
})
