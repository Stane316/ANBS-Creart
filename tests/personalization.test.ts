import assert from 'node:assert/strict'
import test from 'node:test'

import {
  buildMessage,
  buildWhatsAppUrl,
  EMPTY_STATE,
  isFilled,
  isReady,
  missingRequiredFields,
  PERSONALIZATION_FIELDS,
  prepareLines,
} from '../src/domain/personalization.ts'

/**
 * Tests du moteur de personnalisation — P2-B05.
 *
 * Ces tests portent sur le comportement métier, pas sur la présentation.
 * Ils s'exécutent sans navigateur : le module est volontairement pur.
 */

test('seuls la couleur et le type sont obligatoires', () => {
  const required = PERSONALIZATION_FIELDS.filter((field) => field.required).map(
    (field) => field.id,
  )

  assert.deepEqual(required, ['color', 'type'])
})

test('un formulaire vide n’est pas prêt', () => {
  assert.equal(isReady({}), false)
  assert.equal(missingRequiredFields({}).length, 2)
})

test('un formulaire vide signale exactement les deux champs obligatoires', () => {
  const missing = missingRequiredFields({}).map((field) => field.id)

  assert.deepEqual(missing, ['color', 'type'])
})

test('la couleur et le type suffisent à rendre le formulaire prêt', () => {
  const values = { color: 'naturelle', type: 'bijou' }

  assert.equal(isReady(values), true)
  assert.equal(missingRequiredFields(values).length, 0)
})

test('un champ facultatif non saisi ne bloque pas le formulaire', () => {
  // Aucun champ facultatif n'est rendu bloquant par réinterprétation.
  const values = { color: 'sable', type: 'textile' }

  assert.equal(isReady(values), true)
})

test('un blanc n’est pas une valeur renseignée', () => {
  assert.equal(isFilled('   '), false)
  assert.equal(isFilled(''), false)
  assert.equal(isFilled(undefined), false)
  assert.equal(isFilled('Bleu'), true)
})

test('un champ obligatoire vide apparaît « À choisir »', () => {
  const lines = prepareLines(EMPTY_STATE)

  const color = lines.find((line) => line.label === 'Couleur')
  assert.equal(color?.value, 'À choisir')

  const type = lines.find((line) => line.label === 'Type de personnalisation')
  assert.equal(type?.value, 'À choisir')
})

test('un champ facultatif vide porte son indication, jamais une valeur inventée', () => {
  const lines = prepareLines(EMPTY_STATE)

  const inscription = lines.find((line) => line.label === 'Inscription')
  assert.equal(inscription?.value, 'Aucune inscription indiquée')

  const dimensions = lines.find((line) => line.label === 'Dimensions')
  assert.equal(dimensions?.value, 'Non précisé')
})

test('une option de choix est affichée avec son libellé, pas son identifiant', () => {
  const lines = prepareLines({ values: { color: 'naturelle', type: 'bijou' }, lot: '' })

  const color = lines.find((line) => line.label === 'Couleur')
  assert.equal(color?.value, 'Naturelle')
})

test('une valeur texte saisie est conservée telle quelle, sans les espaces', () => {
  const lines = prepareLines({
    values: { color: 'bleu', type: 'textile', inscription: '  Aïcha  ' },
    lot: '',
  })

  const inscription = lines.find((line) => line.label === 'Inscription')
  assert.equal(inscription?.value, 'Aïcha')
})

test('le message ne contient aucun prix, quantité ou frais', () => {
  const message = buildMessage(
    { values: { color: 'vert', type: 'piece-sur-mesure' }, lot: 'lot-demo-a' },
    'Lot de démonstration A',
  )

  assert.doesNotMatch(message, /\d+\s*(FCFA|€|EUR|\$)/i)
  assert.doesNotMatch(message, /quantité|prix|frais|livraison/i)
})

test('le message porte explicitement le lot ou son absence', () => {
  const withLot = buildMessage(
    { values: { color: 'rouge', type: 'textile' }, lot: 'lot-demo-b' },
    'Lot de démonstration B',
  )
  assert.match(withLot, /Lot : Lot de démonstration B/)

  const withoutLot = buildMessage({ values: { color: 'rouge', type: 'textile' }, lot: '' }, '')
  assert.match(withoutLot, /Lot : À confirmer/)
})

test('le message est vide de valeurs inventées', () => {
  const message = buildMessage(EMPTY_STATE, '')

  assert.match(message, /À choisir/)
  assert.match(message, /Lot : À confirmer/)
})

test('une destination absente ne produit pas de lien', () => {
  assert.equal(buildWhatsAppUrl(undefined, 'Bonjour'), null)
  assert.equal(buildWhatsAppUrl('', 'Bonjour'), null)
})

test('une destination trop courte ne produit pas de lien', () => {
  assert.equal(buildWhatsAppUrl('12345', 'Bonjour'), null)
})

test('une destination valide produit un lien encodé', () => {
  const url = buildWhatsAppUrl('+229 97 00 00 00', 'Bonjour\nCouleur : Bleu')

  assert.ok(url)
  assert.match(url!, /^https:\/\/wa\.me\/22997000000\?text=/)
  assert.ok(url!.includes('%0A'))
})

test('le lien ne contient jamais la valeur brute non encodée', () => {
  const url = buildWhatsAppUrl('22997000000', 'Couleur : Bleu')

  assert.ok(url)
  assert.doesNotMatch(url!, /Couleur : Bleu$/)
})
