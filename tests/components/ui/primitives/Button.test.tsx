import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { Button } from '../../../../src/components/ui'

describe('Button', () => {
  it('rend son libellé', () => {
    render(<Button>Enregistrer</Button>)
    expect(screen.getByRole('button', { name: 'Enregistrer' })).toBeInTheDocument()
  })

  it('est de type `button` par défaut, pour ne pas soumettre un formulaire par accident', () => {
    render(<Button>Action</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button')
  })

  it('accepte le type `submit`', () => {
    render(<Button type="submit">Envoyer</Button>)
    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
  })

  it('appelle onClick au clic', async () => {
    const onClick = vi.fn()
    render(<Button onClick={onClick}>Action</Button>)

    await userEvent.click(screen.getByRole('button'))

    expect(onClick).toHaveBeenCalledTimes(1)
  })

  it('n’appelle pas onClick quand il est désactivé', async () => {
    const onClick = vi.fn()
    render(
      <Button disabled onClick={onClick}>
        Action
      </Button>,
    )

    await userEvent.click(screen.getByRole('button'))

    expect(onClick).not.toHaveBeenCalled()
  })

  it('est désactivé et annonce son chargement', () => {
    render(<Button loading>Enregistrement</Button>)

    const button = screen.getByRole('button', { name: /Enregistrement/ })
    expect(button).toBeDisabled()
    expect(button).toHaveAttribute('aria-busy', 'true')
  })

  it('expose un libellé de chargement aux technologies d’assistance', () => {
    render(
      <Button loading loadingLabel="Envoi de la demande">
        Envoyer
      </Button>,
    )

    expect(screen.getByText('Envoi de la demande')).toBeInTheDocument()
  })

  it('applique la variante demandée', () => {
    render(<Button variant="secondary">Action</Button>)
    expect(screen.getByRole('button')).toHaveClass('border-line-strong')
  })

  it('applique la taille demandée', () => {
    render(<Button size="sm">Action</Button>)
    expect(screen.getByRole('button')).toHaveClass('h-control-sm')
  })

  it('prend toute la largeur quand demandé', () => {
    render(<Button fullWidth>Action</Button>)
    expect(screen.getByRole('button')).toHaveClass('w-full')
  })

  it('reste atteignable au clavier', async () => {
    render(<Button>Action</Button>)

    await userEvent.tab()

    expect(screen.getByRole('button')).toHaveFocus()
  })
})
