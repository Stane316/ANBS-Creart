import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Container } from '../../../../src/components/ui'

describe('Container', () => {
  it('rend ses enfants', () => {
    const { getByText } = render(<Container>Contenu</Container>)
    expect(getByText('Contenu')).toBeInTheDocument()
  })

  it('applique la largeur par défaut et la gouttière', () => {
    const { container } = render(<Container>Contenu</Container>)
    expect(container.firstChild).toHaveClass(
      'mx-auto',
      'w-full',
      'px-gutter',
      'max-w-page-lg',
    )
  })

  it('applique la taille demandée et pas l’autre', () => {
    const { container } = render(<Container size="sm">Contenu</Container>)
    expect(container.firstChild).toHaveClass('max-w-page-sm')
    expect(container.firstChild).not.toHaveClass('max-w-page-lg')
  })

  it('rend un autre élément quand `as` est fourni', () => {
    const { container } = render(<Container as="section">Contenu</Container>)
    expect(container.firstChild?.nodeName).toBe('SECTION')
  })

  it('conserve les classes complémentaires', () => {
    const { container } = render(<Container className="ma-classe">Contenu</Container>)
    expect(container.firstChild).toHaveClass('ma-classe', 'max-w-page-lg')
  })

  it('transmet l’identifiant', () => {
    render(<Container id="contenu">Contenu</Container>)
    expect(document.getElementById('contenu')).not.toBeNull()
  })
})
