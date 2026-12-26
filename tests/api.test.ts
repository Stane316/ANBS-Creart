import assert from 'node:assert/strict'
import test from 'node:test'

import {
  ApiError,
  forbidden,
  network,
  notConfigured,
  unauthorized,
  unknown,
  validation,
} from '../src/lib/api/errors.ts'
import { validateForSubmission } from '../src/lib/api/requests.ts'
import type { Request } from '../src/lib/api/types.ts'

/**
 * Tests de la couche API — P2-B16.
 *
 * Ces tests vérifient les erreurs typées et la validation métier,
 * sans dépendre d'un serveur Supabase réel.
 */

test('les erreurs exposent un code stable', () => {
  const error = notConfigured('Supabase absent.')
  assert.equal(error.code, 'not_configured')
  assert.equal(error.name, 'ApiError')
  assert.ok(error instanceof ApiError)
})

test('les erreurs d’authentification sont typées', () => {
  assert.equal(unauthorized().code, 'unauthorized')
  assert.equal(forbidden().code, 'forbidden')
})

test('les erreurs de validation portent un détail', () => {
  const error = validation('Champ invalide.', 'La couleur est requise.')
  assert.equal(error.code, 'validation')
  assert.equal(error.details, 'La couleur est requise.')
})

test('les erreurs réseau et inconnues sont distinctes', () => {
  assert.equal(network().code, 'network')
  assert.equal(unknown().code, 'unknown')
})

test('une demande de personnalisation exige couleur et type', () => {
  const request: Request = {
    id: '1',
    publicToken: 'tok',
    cartId: null,
    ownerId: 'user',
    kind: 'personalization',
    status: 'draft',
    contactName: null,
    contactNote: null,
    personalization: { color: 'bleu' }, // type manquant
    photoConsent: false,
    items: [],
  }

  assert.throws(() => validateForSubmission(request), /couleur et le type/)
})

test('une demande de commande exige au moins un article', () => {
  const request: Request = {
    id: '1',
    publicToken: 'tok',
    cartId: 'cart',
    ownerId: 'user',
    kind: 'order',
    status: 'draft',
    contactName: null,
    contactNote: null,
    personalization: {},
    photoConsent: false,
    items: [],
  }

  assert.throws(() => validateForSubmission(request), /panier est vide/)
})

test('une demande de personnalisation complète passe la validation', () => {
  const request: Request = {
    id: '1',
    publicToken: 'tok',
    cartId: null,
    ownerId: 'user',
    kind: 'personalization',
    status: 'draft',
    contactName: null,
    contactNote: null,
    personalization: { color: 'bleu', type: 'bijou' },
    photoConsent: false,
    items: [],
  }

  assert.doesNotThrow(() => validateForSubmission(request))
})

test('une demande de commande avec articles passe la validation', () => {
  const request: Request = {
    id: '1',
    publicToken: 'tok',
    cartId: 'cart',
    ownerId: 'user',
    kind: 'order',
    status: 'draft',
    contactName: null,
    contactNote: null,
    personalization: {},
    photoConsent: false,
    items: [
      {
        id: 'item',
        requestId: '1',
        creationId: 'c1',
        variantId: null,
        quantity: 1,
        creationNameSnapshot: 'Création',
        variantLabelSnapshot: null,
        priceCfaSnapshot: null,
      },
    ],
  }

  assert.doesNotThrow(() => validateForSubmission(request))
})
