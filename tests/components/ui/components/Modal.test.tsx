import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it, vi } from 'vitest'

import { Modal } from '../../../../src/components/ui'

function ModalOuvert({
  dismissible = true,
  onClose,
}: {
  dismissible?: boolean
  onClose?: () => void
}) {
  return (
    <Modal
      open
      onClose={onClose ?? (() => undefined)}
      title="Confirmer la demande"
      description="Vérifiez les informations avant envoi."
      dismissible={dismissible}
    >
      <button type="button">Action interne</button>
    </Modal>
  )
}

function ModalCommande({ dismissible = true }: { dismissible?: boolean }) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)}>
        Ouvrir
      </button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Confirmer la demande"
        dismissible={dismissible}
      >
        <button type="button">Action interne</button>
      </Modal>
    </>
  )
}

describe('Modal', () => {
  it('ne rend rien quand il est fermé', () => {
    const { container } = render(
      <Modal open={false} onClose={() => undefined} title="Titre">
        Contenu
      </Modal>,
    )

    expect(container).toBeEmptyDOMElement()
    expect(screen.queryByRole('dialog')).toBeNull()
  })

  it('est rendu dans le body, hors de l’arbre de la page', () => {
    const { container } = render(<ModalOuvert />)

    const dialog = screen.getByRole('dialog')
    expect(dialog.parentElement?.parentElement).toBe(document.body)
    expect(container).toBeEmptyDOMElement()
  })

  it('a le rôle de dialogue modal', () => {
    render(<ModalOuvert />)

    const dialog = screen.getByRole('dialog')
    expect(dialog).toHaveAttribute('aria-modal', 'true')
  })

  it('est nommé par son titre', () => {
    render(<ModalOuvert />)
    expect(screen.getByRole('dialog', { name: 'Confirmer la demande' })).toBeInTheDocument()
  })

  it('est décrit par sa description', () => {
    render(<ModalOuvert />)
    expect(screen.getByText('Vérifiez les informations avant envoi.')).toBeInTheDocument()
  })

  it('déplace le focus dans la modale à l’ouverture', async () => {
    render(<ModalOuvert />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()
    })
  })

  it('ferme à la pression d’Échap', async () => {
    const onClose = vi.fn()
    render(<ModalOuvert onClose={onClose} />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()
    })
    await userEvent.keyboard('{Escape}')

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('ne ferme pas à Échap quand il n’est pas dismissible', async () => {
    const onClose = vi.fn()
    render(<ModalOuvert dismissible={false} onClose={onClose} />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Action interne' })).toHaveFocus()
    })
    await userEvent.keyboard('{Escape}')

    expect(onClose).not.toHaveBeenCalled()
  })

  it('n’affiche pas de bouton de fermeture quand il n’est pas dismissible', () => {
    render(<ModalOuvert dismissible={false} />)
    expect(screen.queryByRole('button', { name: 'Fermer' })).toBeNull()
  })

  it('ferme au clic sur le fond', () => {
    const onClose = vi.fn()
    render(<ModalOuvert onClose={onClose} />)

    const backdrop = document.body.querySelector('.bg-overlay')
    expect(backdrop).not.toBeNull()
    fireEvent.click(backdrop!)

    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('restaure le focus sur l’élément déclencheur à la fermeture', async () => {
    render(<ModalCommande />)

    const trigger = screen.getByRole('button', { name: 'Ouvrir' })
    await userEvent.click(trigger)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()
    })

    await userEvent.keyboard('{Escape}')

    await waitFor(() => {
      expect(trigger).toHaveFocus()
    })
  })

  it('verrouille le défilement de la page pendant l’ouverture', async () => {
    render(<ModalOuvert />)

    await waitFor(() => {
      expect(document.body).toHaveAttribute('data-scroll-locked', 'true')
    })
  })

  it('libère le défilement à la fermeture', async () => {
    const { unmount } = render(<ModalOuvert />)

    await waitFor(() => {
      expect(document.body).toHaveAttribute('data-scroll-locked', 'true')
    })

    unmount()

    expect(document.body).not.toHaveAttribute('data-scroll-locked')
  })

  it('piège la tabulation : le dernier élément ramène au premier', async () => {
    render(<ModalOuvert />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()
    })

    const last = screen.getByRole('button', { name: 'Action interne' })
    last.focus()

    fireEvent.keyDown(last, { key: 'Tab' })

    expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()
  })

  it('piège la tabulation arrière : le premier élément ramène au dernier', async () => {
    render(<ModalOuvert />)

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Fermer' })).toHaveFocus()
    })

    const first = screen.getByRole('button', { name: 'Fermer' })
    fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })

    expect(screen.getByRole('button', { name: 'Action interne' })).toHaveFocus()
  })
})
