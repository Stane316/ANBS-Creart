import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Icon } from '../../../../src/components/ui'

describe('Icon', () => {
  it('est décorative par défaut', () => {
    const { container } = render(<Icon name="check" />)
    const svg = container.querySelector('svg')

    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).not.toHaveAttribute('role')
  })

  it('porte un nom accessible quand un libellé est fourni', () => {
    render(<Icon name="warning" title="Avertissement" />)

    const icon = screen.getByRole('img', { name: 'Avertissement' })
    expect(icon).not.toHaveAttribute('aria-hidden')
  })

  it('utilise une boîte de 24 × 24 pour toutes les icônes', () => {
    const { container } = render(<Icon name="info" />)
    expect(container.querySelector('svg')).toHaveAttribute('viewBox', '0 0 24 24')
  })

  it('tourne quand il s’agit du spinner', () => {
    const { container } = render(<Icon name="spinner" />)
    expect(container.querySelector('svg')).toHaveClass('animate-spin')
  })

  it('ne tourne pas pour une icône ordinaire', () => {
    const { container } = render(<Icon name="check" />)
    expect(container.querySelector('svg')).not.toHaveClass('animate-spin')
  })

  it('applique la taille demandée', () => {
    const { container } = render(<Icon name="check" size="lg" />)
    expect(container.querySelector('svg')).toHaveClass('size-6')
  })

  it('n’est pas atteignable au clavier', () => {
    const { container } = render(<Icon name="check" />)
    expect(container.querySelector('svg')).toHaveAttribute('focusable', 'false')
  })
})
