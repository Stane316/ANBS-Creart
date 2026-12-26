import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Card } from '../../../../src/components/ui'

describe('Card', () => {
  it('est un article par défaut', () => {
    const { container } = render(<Card>Contenu</Card>)
    expect(container.querySelector('article')).not.toBeNull()
  })

  it('rend un autre élément avec `as`', () => {
    const { container } = render(<Card as="section">Contenu</Card>)
    expect(container.querySelector('section')).not.toBeNull()
  })

  it('rend le titre au niveau demandé', () => {
    render(<Card title="Un sac" titleLevel={2} />)
    expect(screen.getByRole('heading', { level: 2, name: 'Un sac' })).toBeInTheDocument()
  })

  it('place la métadonnée avant le titre', () => {
    render(<Card meta="Accessoire" title="Un sac" />)

    const meta = screen.getByText('Accessoire')
    const title = screen.getByRole('heading', { name: 'Un sac' })

    expect(meta.compareDocumentPosition(title) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy()
  })

  it('rend la description', () => {
    render(<Card description="Crocheté à la main." />)
    expect(screen.getByText('Crocheté à la main.')).toBeInTheDocument()
  })

  it('rend le média', () => {
    render(<Card media={<img alt="Un sac" src="/sac.jpg" />} />)
    expect(screen.getByRole('img', { name: 'Un sac' })).toBeInTheDocument()
  })

  it('rend les actions', () => {
    render(<Card actions={<button type="button">Voir</button>} />)
    expect(screen.getByRole('button', { name: 'Voir' })).toBeInTheDocument()
  })

  it('rend ses enfants', () => {
    render(<Card>Corps de la carte</Card>)
    expect(screen.getByText('Corps de la carte')).toBeInTheDocument()
  })

  it('applique la variante demandée', () => {
    const { container } = render(<Card variant="outline">Contenu</Card>)
    expect(container.firstChild).toHaveClass('border-line-strong')
  })

  it('n’applique pas d’ombre par défaut', () => {
    const { container } = render(<Card>Contenu</Card>)
    expect(container.firstChild).not.toHaveClass('shadow-card')
  })
})
