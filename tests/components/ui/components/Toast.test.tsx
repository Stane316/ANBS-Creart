import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'

import { ToastProvider, useToast, type ToastVariant } from '../../../../src/components/ui'

interface HarnessProps {
  variant?: ToastVariant
  message?: string
  duration?: number | null
  title?: string
}

function Harness({ variant, message = 'Demande enregistrée.', duration, title }: HarnessProps) {
  const { push } = useToast()

  return (
    <button
      type="button"
      onClick={() => push({ variant, message, duration, title })}
    >
      Notifier
    </button>
  )
}

function renderHarness(props: HarnessProps = {}) {
  return render(
    <ToastProvider>
      <Harness {...props} />
    </ToastProvider>,
  )
}

describe('ToastProvider', () => {
  it('affiche une notification quand on la déclenche', async () => {
    renderHarness()

    await userEvent.click(screen.getByRole('button', { name: 'Notifier' }))

    expect(screen.getByText('Demande enregistrée.')).toBeInTheDocument()
  })

  it('expose une région nommée pour les notifications', () => {
    renderHarness()
    expect(screen.getByRole('region', { name: 'Notifications' })).toBeInTheDocument()
  })

  it('informe sans interrompre pour une notification d’information', async () => {
    renderHarness({ variant: 'info' })

    await userEvent.click(screen.getByRole('button', { name: 'Notifier' }))

    expect(screen.getByRole('status')).toHaveTextContent('Demande enregistrée.')
  })

  it('interrompt pour une erreur', async () => {
    renderHarness({ variant: 'error' })

    await userEvent.click(screen.getByRole('button', { name: 'Notifier' }))

    expect(screen.getByRole('alert')).toHaveTextContent('Demande enregistrée.')
  })

  it('rend le titre quand il est fourni', async () => {
    renderHarness({ title: 'Enregistré' })

    await userEvent.click(screen.getByRole('button', { name: 'Notifier' }))

    expect(screen.getByText('Enregistré')).toBeInTheDocument()
  })

  it('ferme la notification au clic sur le bouton', async () => {
    renderHarness()

    await userEvent.click(screen.getByRole('button', { name: 'Notifier' }))
    await userEvent.click(screen.getByRole('button', { name: 'Fermer cette notification' }))

    expect(screen.queryByText('Demande enregistrée.')).toBeNull()
  })

  it('ferme automatiquement la notification après la durée impartie', () => {
    vi.useFakeTimers()

    try {
      renderHarness()

      fireEvent.click(screen.getByRole('button', { name: 'Notifier' }))
      expect(screen.getByText('Demande enregistrée.')).toBeInTheDocument()

      act(() => {
        vi.advanceTimersByTime(6000)
      })

      expect(screen.queryByText('Demande enregistrée.')).toBeNull()
    } finally {
      vi.useRealTimers()
    }
  })

  it('ne ferme jamais une notification persistante', () => {
    vi.useFakeTimers()

    try {
      renderHarness({ duration: null })

      fireEvent.click(screen.getByRole('button', { name: 'Notifier' }))

      act(() => {
        vi.advanceTimersByTime(60_000)
      })

      expect(screen.getByText('Demande enregistrée.')).toBeInTheDocument()
    } finally {
      vi.useRealTimers()
    }
  })

  it('empile plusieurs notifications', async () => {
    renderHarness({ message: 'Première' })

    const trigger = screen.getByRole('button', { name: 'Notifier' })
    await userEvent.click(trigger)
    await userEvent.click(trigger)

    expect(screen.getAllByText('Première')).toHaveLength(2)
  })
})

describe('useToast', () => {
  it('lève une erreur explicite hors d’un fournisseur', () => {
    const spy = vi.spyOn(console, 'error').mockImplementation(() => undefined)

    expect(() =>
      render(
        <Harness />,
      ),
    ).toThrow(/ToastProvider/)

    spy.mockRestore()
  })
})
