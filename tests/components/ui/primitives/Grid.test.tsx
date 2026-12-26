import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Grid } from '../../../../src/components/ui'

describe('Grid', () => {
  it('rend une grille à deux colonnes par défaut', () => {
    const { container } = render(<Grid>Un</Grid>)
    expect(container.firstChild).toHaveClass('grid', 'grid-cols-2')
  })

  it('accepte un nombre de colonnes explicite', () => {
    const { container } = render(<Grid columns={4}>Un</Grid>)
    expect(container.firstChild).toHaveClass('grid-cols-4')
    expect(container.firstChild).not.toHaveClass('grid-cols-2')
  })

  it('passe en remplissage automatique avec une largeur minimale', () => {
    const { container } = render(
      <Grid columns="auto" minItemWidth="sm">
        Un
      </Grid>,
    )
    expect(container.firstChild).toHaveClass(
      'grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]',
    )
  })

  it('utilise la largeur minimale par défaut en mode automatique', () => {
    const { container } = render(<Grid columns="auto">Un</Grid>)
    expect(container.firstChild).toHaveClass(
      'grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]',
    )
  })

  it('applique l’espacement demandé', () => {
    const { container } = render(<Grid gap="xl">Un</Grid>)
    expect(container.firstChild).toHaveClass('gap-xl')
  })
})
