import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Badge } from '../../../../src/components/ui'

describe('Badge', () => {
  it('rend son texte', () => {
    render(<Badge>Disponible</Badge>)
    expect(screen.getByText('Disponible')).toBeInTheDocument()
  })

  it('applique la variante demandée', () => {
    render(<Badge variant="success">Disponible</Badge>)
    expect(screen.getByText('Disponible')).toHaveClass('bg-success-surface', 'text-success')
  })

  it('n’utilise pas de couleur sémantique par défaut', () => {
    render(<Badge>Catégorie</Badge>)
    const badge = screen.getByText('Catégorie')
    expect(badge).toHaveClass('bg-surface-muted')
    expect(badge).not.toHaveClass('bg-success-surface')
  })

  it('rend une icône décorative, sans nom accessible', () => {
    const { container } = render(<Badge icon="check">Validé</Badge>)
    expect(container.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
  })

  it('applique la taille demandée', () => {
    render(<Badge size="md">Disponible</Badge>)
    expect(screen.getByText('Disponible')).toHaveClass('text-caption')
  })
})
