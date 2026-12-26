import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Textarea } from '../../../../src/components/ui'

describe('Textarea', () => {
  it('associe le libellé au contrôle', () => {
    render(<Textarea id="remarques" label="Remarques" />)
    expect(screen.getByLabelText(/Remarques/)).toHaveAttribute('id', 'remarques')
  })

  it('applique le nombre de lignes demandé', () => {
    render(<Textarea id="remarques" label="Remarques" rows={5} />)
    expect(screen.getByLabelText(/Remarques/)).toHaveAttribute('rows', '5')
  })

  it('utilise trois lignes par défaut', () => {
    render(<Textarea id="remarques" label="Remarques" />)
    expect(screen.getByLabelText(/Remarques/)).toHaveAttribute('rows', '3')
  })

  it('signale l’état invalide et référence l’erreur', () => {
    render(<Textarea id="remarques" label="Remarques" error="Précisez votre demande." />)

    const textarea = screen.getByLabelText(/Remarques/)
    expect(textarea).toHaveAttribute('aria-invalid', 'true')
    expect(textarea).toHaveAttribute('aria-describedby', 'remarques-erreur')
  })

  it('transmet le caractère obligatoire', () => {
    render(<Textarea id="remarques" label="Remarques" required />)
    expect(screen.getByLabelText(/Remarques/)).toBeRequired()
  })

  it('appelle onChange avec la saisie', async () => {
    const onChange = vi.fn()
    render(<Textarea id="remarques" label="Remarques" onChange={onChange} />)

    await userEvent.type(screen.getByLabelText(/Remarques/), 'Un sac')

    expect(onChange).toHaveBeenCalled()
    expect(screen.getByLabelText<HTMLTextAreaElement>(/Remarques/).value).toBe('Un sac')
  })

  it('autorise le redimensionnement vertical', () => {
    render(<Textarea id="remarques" label="Remarques" />)
    expect(screen.getByLabelText(/Remarques/)).toHaveClass('resize-y')
  })
})
