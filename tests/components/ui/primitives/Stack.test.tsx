import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { Stack } from '../../../../src/components/ui'

describe('Stack', () => {
  it('est une colonne par défaut', () => {
    const { container } = render(<Stack>Un</Stack>)
    expect(container.firstChild).toHaveClass('flex', 'flex-col')
  })

  it('passe en ligne', () => {
    const { container } = render(<Stack direction="horizontal">Un</Stack>)
    expect(container.firstChild).toHaveClass('flex-row')
    expect(container.firstChild).not.toHaveClass('flex-col')
  })

  it('applique l’espacement demandé', () => {
    const { container } = render(<Stack gap="lg">Un</Stack>)
    expect(container.firstChild).toHaveClass('gap-lg')
  })

  it('n’applique aucun espacement avec `none`', () => {
    const { container } = render(<Stack gap="none">Un</Stack>)
    expect(container.firstChild).toHaveClass('gap-0')
  })

  it('autorise le retour à la ligne', () => {
    const { container } = render(<Stack direction="horizontal" wrap>Un</Stack>)
    expect(container.firstChild).toHaveClass('flex-wrap')
  })

  it('aligne les éléments', () => {
    const { container } = render(<Stack align="center" justify="between">Un</Stack>)
    expect(container.firstChild).toHaveClass('items-center', 'justify-between')
  })

  it('rend plusieurs enfants dans l’ordre', () => {
    const { container } = render(
      <Stack>
        <span>Premier</span>
        <span>Second</span>
      </Stack>,
    )
    const children = container.firstChild?.childNodes ?? []
    expect(children).toHaveLength(2)
    expect(children[0]?.textContent).toBe('Premier')
  })
})
