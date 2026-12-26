import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Text } from '../../../../src/components/ui'

describe('Text', () => {
  it('rend un paragraphe par défaut', () => {
    const { getByText } = render(<Text>Contenu</Text>)
    expect(getByText('Contenu').nodeName).toBe('P')
  })

  it('change d’élément avec `as`', () => {
    const { getByText } = render(<Text as="span">Contenu</Text>)
    expect(getByText('Contenu').nodeName).toBe('SPAN')
  })

  it('réinitialise la marge par défaut', () => {
    const { getByText } = render(<Text>Contenu</Text>)
    expect(getByText('Contenu')).toHaveClass('m-0')
  })

  it('applique la teinte demandée', () => {
    const { getByText } = render(<Text tone="error">Contenu</Text>)
    expect(getByText('Contenu')).toHaveClass('text-error')
  })

  it('applique la taille demandée', () => {
    const { getByText } = render(<Text size="caption">Contenu</Text>)
    expect(getByText('Contenu')).toHaveClass('text-caption')
  })

  it('n’applique pas de graisse quand elle n’est pas demandée', () => {
    const { getByText } = render(<Text>Contenu</Text>)
    expect(getByText('Contenu')).not.toHaveClass('font-semibold')
  })

  it('transmet le rôle ARIA', () => {
    const { getByText } = render(<Text role="alert">Erreur</Text>)
    expect(getByText('Erreur')).toHaveAttribute('role', 'alert')
  })

  it('transmet l’identifiant', () => {
    render(<Text id="aide">Contenu</Text>)
    expect(document.getElementById('aide')).not.toBeNull()
  })
})
