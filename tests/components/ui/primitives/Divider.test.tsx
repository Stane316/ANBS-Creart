import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Divider } from '../../../../src/components/ui'

describe('Divider', () => {
  it('est un élément hr quand il n’a pas de libellé', () => {
    const { container } = render(<Divider />)
    expect(container.querySelector('hr')).not.toBeNull()
  })

  it('est un séparateur nommé quand il porte un libellé', () => {
    render(<Divider label="Section suivante" />)

    const separator = screen.getByRole('separator', { name: 'Section suivante' })
    expect(separator).toHaveAttribute('aria-orientation', 'horizontal')
  })

  it('masque les traits de l’arbre d’accessibilité', () => {
    const { container } = render(<Divider label="Section suivante" />)
    const decorative = container.querySelectorAll('[aria-hidden="true"]')

    expect(decorative).toHaveLength(2)
  })

  it('est vertical quand demandé', () => {
    const { container } = render(<Divider orientation="vertical" />)

    expect(container.querySelector('hr')).toBeNull()
    expect(screen.getByRole('separator')).toHaveAttribute('aria-orientation', 'vertical')
  })

  it('applique la teinte forte quand demandée', () => {
    const { container } = render(<Divider tone="strong" />)
    expect(container.querySelector('hr')).toHaveClass('bg-line-strong')
  })
})
