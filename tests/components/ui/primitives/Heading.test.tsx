import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Heading } from '../../../../src/components/ui'

describe('Heading', () => {
  it('rend un h2 par défaut', () => {
    const { getByText } = render(<Heading>Titre</Heading>)
    expect(getByText('Titre').nodeName).toBe('H2')
  })

  it('respecte le niveau demandé', () => {
    const { getByText } = render(<Heading level={1}>Titre</Heading>)
    expect(getByText('Titre').nodeName).toBe('H1')
  })

  it('découple la taille visuelle du niveau sémantique', () => {
    const { getByText } = render(
      <Heading level={3} size="display">
        Titre
      </Heading>,
    )
    const element = getByText('Titre')
    expect(element.nodeName).toBe('H3')
    expect(element).toHaveClass('text-display')
  })

  it('utilise la police d’affichage par défaut', () => {
    const { getByText } = render(<Heading>Titre</Heading>)
    expect(getByText('Titre')).toHaveClass('font-display')
  })

  it('permet la police texte', () => {
    const { getByText } = render(<Heading font="body">Titre</Heading>)
    expect(getByText('Titre')).toHaveClass('font-body')
  })

  it('transmet l’identifiant, pour aria-labelledby', () => {
    render(<Heading id="titre-section">Titre</Heading>)
    expect(document.getElementById('titre-section')).not.toBeNull()
  })
})
