import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { PersonalizationForm } from '../../src/components/personalization/PersonalizationForm'

/**
 * Tests de composants du formulaire de personnalisation — P2-B05.
 *
 * Ces tests vérifient le comportement réel de l'interface : rendu,
 * validation, récapitulatif, copie. Ils s'exécutent dans jsdom, sans
 * navigateur — ce qui permet de tester la logique d'interaction même
 * dans un environnement qui n'en fournit aucun.
 */

/** Mock du presse-papier pour les tests de copie réussie. */
function mockClipboard() {
  Object.defineProperty(navigator, 'clipboard', {
    value: { writeText: vi.fn().mockResolvedValue(undefined) },
    configurable: true,
  })
}

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  // Nettoyage explicite : les propriétés définies avec defineProperty
  // ne sont pas restaurées par restoreAllMocks.
  // @ts-expect-error — suppression volontaire de la propriété de test
  delete navigator.clipboard
})

describe('rendu initial', () => {
  it('affiche les sept champs et le sélecteur de lot', () => {
    render(<PersonalizationForm />)

    expect(screen.getByLabelText(/Couleur/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Type de personnalisation/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Inscription/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Dimensions/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Occasion/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Usage prévu/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Remarques/)).toBeInTheDocument()
    expect(screen.getByLabelText(/Lot de disponibilité/)).toBeInTheDocument()
  })

  it('marque exactement deux champs obligatoires', () => {
    render(<PersonalizationForm />)

    // Deux mentions « obligatoire » (couleur, type) et six « facultatif »
    // (cinq champs texte + le lot).
    expect(screen.getAllByText('obligatoire')).toHaveLength(2)
    expect(screen.getAllByText('facultatif')).toHaveLength(6)
  })

  it('n’affiche pas de récapitulatif avant soumission', () => {
    render(<PersonalizationForm />)

    expect(screen.queryByText('Récapitulatif de votre demande')).not.toBeInTheDocument()
  })

  it('indique les champs à compléter', () => {
    render(<PersonalizationForm />)

    expect(
      screen.getByText('Complétez la couleur et le type de personnalisation pour continuer.'),
    ).toBeInTheDocument()
  })
})

describe('validation à la soumission', () => {
  it('signale les deux champs obligatoires vides', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    expect(screen.getByText('2 champs obligatoires à compléter.')).toBeInTheDocument()
    expect(screen.getByText('Couleur est obligatoire pour préparer la demande.')).toBeInTheDocument()
    expect(screen.getByText('Type de personnalisation est obligatoire pour préparer la demande.')).toBeInTheDocument()
  })

  it('ne produit pas de récapitulatif tant qu’un champ obligatoire manque', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await user.selectOptions(screen.getByLabelText(/Couleur/), 'naturelle')
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    expect(screen.getByText('1 champ obligatoire à compléter.')).toBeInTheDocument()
    expect(screen.queryByText('Récapitulatif de votre demande')).not.toBeInTheDocument()
  })

  it('marque les champs invalides pour l’assistance', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    expect(screen.getByLabelText(/Couleur/)).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByLabelText(/Type de personnalisation/)).toHaveAttribute('aria-invalid', 'true')
  })
})

describe('demande complète', () => {
  async function fillRequired(user: ReturnType<typeof userEvent.setup>) {
    await user.selectOptions(screen.getByLabelText(/Couleur/), 'bleu')
    await user.selectOptions(screen.getByLabelText(/Type de personnalisation/), 'bijou')
  }

  it('affiche le récapitulatif et le message prêt', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    expect(screen.getByText('Récapitulatif de votre demande')).toBeInTheDocument()
    expect(screen.getByText('Message prêt à envoyer')).toBeInTheDocument()
    expect(screen.getByText('Votre demande est prête à être copiée.')).toBeInTheDocument()
  })

  it('reste utilisable sans lot choisi', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    const pre = screen.getByText(/Bonjour ANBS/).closest('pre')!
    expect(pre).toHaveTextContent('Lot : À confirmer')
  })

  it('intègre le lot choisi dans le message', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.selectOptions(screen.getByLabelText(/Lot de disponibilité/), 'lot-demo-a')
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    const pre = screen.getByText(/Bonjour ANBS/).closest('pre')!
    expect(pre).toHaveTextContent('Lot : Lot de démonstration A')
  })

  it('affiche les libellés des options, pas leurs identifiants', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    // Le récapitulatif est une liste de définitions : chaque valeur est
    // dans un <dd>. On vérifie le contenu exact de ces valeurs.
    const definitions = screen.getAllByRole('definition')
    const values = definitions.map((node) => node.textContent?.trim())

    expect(values).toContain('Bleu')
    expect(values).toContain('Sur bijou')
    expect(values).not.toContain('bleu')
    expect(values).not.toContain('bijou')
  })

  it('indique explicitement les champs facultatifs vides', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    const recap = screen.getByText('Récapitulatif de votre demande').closest('section')!
    expect(recap).toHaveTextContent('Non précisé')
    expect(recap).toHaveTextContent('Aucune inscription indiquée')
  })

  it('conserve une valeur texte saisie', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.type(screen.getByLabelText(/Inscription/), 'Aïcha')
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    const recap = screen.getByText('Récapitulatif de votre demande').closest('section')!
    expect(recap).toHaveTextContent('Aïcha')
  })

  it('ne contient aucun prix ni quantité dans le message', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    const message = screen.getByText(/Bonjour ANBS/).textContent ?? ''
    expect(message).not.toMatch(/\d+\s*(FCFA|€|EUR)/i)
    expect(message).not.toMatch(/prix|quantité|frais/i)
  })

  it('met à jour le récapitulatif quand un champ change après soumission', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await fillRequired(user)
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    await user.selectOptions(screen.getByLabelText(/Couleur/), 'rouge')

    const recap = screen.getByText('Récapitulatif de votre demande').closest('section')!
    expect(recap).toHaveTextContent('Rouge')
  })
})

describe('lien WhatsApp', () => {
  it('propose la copie quand aucune destination n’est configurée', async () => {
    const user = userEvent.setup()
    render(<PersonalizationForm />)

    await user.selectOptions(screen.getByLabelText(/Couleur/), 'sable')
    await user.selectOptions(screen.getByLabelText(/Type de personnalisation/), 'textile')
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))

    expect(
      screen.getByText(/Le lien WhatsApp n’est pas encore configuré/),
    ).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Ouvrir dans WhatsApp/ })).not.toBeInTheDocument()
  })
})

describe('copie du message', () => {
  async function submitValid(user: ReturnType<typeof userEvent.setup>) {
    await user.selectOptions(screen.getByLabelText(/Couleur/), 'vert')
    await user.selectOptions(screen.getByLabelText(/Type de personnalisation/), 'piece-sur-mesure')
    await user.click(screen.getByRole('button', { name: 'Préparer ma demande' }))
  }

  it('confirme la copie réussie', async () => {
    mockClipboard()
    const user = userEvent.setup()
    render(<PersonalizationForm />)
    await submitValid(user)

    await user.click(screen.getByRole('button', { name: 'Copier le texte' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Copié' })).toBeInTheDocument()
    })
  })

  it('signale l’échec quand le presse-papier est indisponible', async () => {
    const user = userEvent.setup()
    // userEvent installe son propre mock de presse-papier : on le retire
    // pour reproduire un contexte où l'API est absente (HTTP non sécurisé,
    // permission refusée, navigateur ancien).
    // @ts-expect-error — suppression volontaire de la propriété de test
    delete navigator.clipboard
    render(<PersonalizationForm />)
    await submitValid(user)

    await user.click(screen.getByRole('button', { name: 'Copier le texte' }))

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Copie impossible' })).toBeInTheDocument()
    })
  })

  it('reste utilisable après une copie réussie', async () => {
    mockClipboard()
    const user = userEvent.setup()
    render(<PersonalizationForm />)
    await submitValid(user)

    await user.click(screen.getByRole('button', { name: 'Copier le texte' }))
    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Copié' })).toBeInTheDocument()
    })

    // Le récapitulatif reste affiché : la copie ne fait pas perdre l'état.
    expect(screen.getByText('Récapitulatif de votre demande')).toBeInTheDocument()
  })
})
