import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Alert } from '../../../../src/components/ui'

describe('Alert', () => {
  it('informe sans interrompre pour une information', () => {
    render(<Alert variant="info">Contenu en préparation.</Alert>)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('confirme sans interrompre pour un succès', () => {
    render(<Alert variant="success">Demande enregistrée.</Alert>)
    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('interrompt pour une erreur', () => {
    render(<Alert variant="error">La demande n’a pas abouti.</Alert>)
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('interrompt pour un avertissement', () => {
    render(<Alert variant="warning">La photo est facultative.</Alert>)
    expect(screen.getByRole('alert')).toBeInTheDocument()
  })

  it('rend le titre et le contenu', () => {
    render(
      <Alert variant="error" title="Une erreur est survenue">
        Réessayez dans un instant.
      </Alert>,
    )

    expect(screen.getByText('Une erreur est survenue')).toBeInTheDocument()
    expect(screen.getByText('Réessayez dans un instant.')).toBeInTheDocument()
  })

  it('n’a pas de bouton de fermeture par défaut', () => {
    render(<Alert variant="info">Information</Alert>)
    expect(screen.queryByRole('button', { name: 'Fermer ce message' })).toBeNull()
  })

  it('ferme le message quand il est dismissible', async () => {
    const onDismiss = vi.fn()
    render(
      <Alert variant="info" dismissible onDismiss={onDismiss}>
        Information
      </Alert>,
    )

    await userEvent.click(screen.getByRole('button', { name: 'Fermer ce message' }))

    expect(onDismiss).toHaveBeenCalledTimes(1)
  })

  it('ne présente pas d’icône comme une information à annoncer', () => {
    const { container } = render(<Alert variant="error">Erreur</Alert>)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })
})
