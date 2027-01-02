import test from 'node:test';
import assert from 'node:assert/strict';
import {
  mapCreationRowToProduct,
  mapFinancialJsonToRecord,
  mapMediaToImagePaths,
  mapRequestItemRowToLineItem,
  mapRequestRowToAtelierRequest,
  mapVariantRowToProductVariant,
  type CreationRow,
  type MediaRow,
  type RequestItemRow,
  type RequestRow,
  type VariantRow,
} from './mappers';

// ---------------------------------------------------------------------------
// Jeux de données
// ---------------------------------------------------------------------------

const creationRow: CreationRow = {
  id: 'c-1',
  category_id: 'cat-uuid-1',
  slug: 'bonnet-chat-violet',
  name: 'Bonnet chat violet',
  description: 'Un bonnet à oreilles de chat.',
  short_description: 'Bonnet oreilles de chat',
  price_cfa: 12500,
  price_note: 'Tarif indicatif',
  availability: 'disponible',
  publication_status: 'publie',
  featured: true,
  dimensions: 'Tour de tête 54 cm',
  materials: 'Coton recyclé',
  care_instructions: 'Lavage à la main',
  lead_time: '7 à 10 jours',
  customizable: true,
  is_illustrative: false,
  created_at: '2026-01-01T10:00:00.000Z',
  updated_at: '2026-01-02T10:00:00.000Z',
};

const variantRows: VariantRow[] = [
  {
    id: 'v-2',
    creation_id: 'c-1',
    label: 'Lavande',
    color_hex: '#B39DDB',
    price_delta_cfa: 500,
    is_available: true,
    position: 2,
  },
  {
    id: 'v-1',
    creation_id: 'c-1',
    label: 'Prune',
    color_hex: '#6D4C7D',
    price_delta_cfa: null,
    is_available: true,
    position: 1,
  },
  {
    // Variante d'une AUTRE création : doit être ignorée.
    id: 'v-9',
    creation_id: 'c-2',
    label: 'Étrangère',
    color_hex: '#000000',
    price_delta_cfa: 0,
    is_available: true,
    position: 1,
  },
];

const mediaRows: MediaRow[] = [
  {
    id: 'm-2',
    creation_id: 'c-1',
    storage_path: 'photos/bonnet-violet-2.jpeg',
    rights_status: 'owned',
    alt_text: 'Vue de dos',
    is_primary: false,
    position: 2,
  },
  {
    id: 'm-1',
    creation_id: 'c-1',
    storage_path: 'photos/bonnet-violet-1.jpeg',
    rights_status: 'owned',
    alt_text: 'Vue de face',
    is_primary: true,
    position: 1,
  },
];

// ---------------------------------------------------------------------------
// Créations
// ---------------------------------------------------------------------------

test('mapCreationRowToProduct maps every snake_case column to its camelCase field', () => {
  const product = mapCreationRowToProduct(creationRow, 'chapeaux');

  assert.equal(product.id, creationRow.id);
  assert.equal(product.slug, creationRow.slug);
  assert.equal(product.name, creationRow.name);
  assert.equal(product.shortDescription, creationRow.short_description);
  assert.equal(product.description, creationRow.description);
  assert.equal(product.price, creationRow.price_cfa);
  assert.equal(product.priceNote, creationRow.price_note);
  assert.equal(product.availability, creationRow.availability);
  assert.equal(product.publicationStatus, creationRow.publication_status);
  assert.equal(product.featured, creationRow.featured);
  assert.equal(product.dimensions, creationRow.dimensions);
  assert.equal(product.materials, creationRow.materials);
  assert.equal(product.careInstructions, creationRow.care_instructions);
  assert.equal(product.leadTime, creationRow.lead_time);
  assert.equal(product.customizable, creationRow.customizable);
  assert.equal(product.isDemoMedia, creationRow.is_illustrative);
  assert.equal(product.createdAt, creationRow.created_at);
  assert.equal(product.updatedAt, creationRow.updated_at);
});

test('a null price stays null — it must never become 0', () => {
  const product = mapCreationRowToProduct(
    { ...creationRow, price_cfa: null },
    'chapeaux',
  );
  assert.equal(product.price, null);
});

test('nullable text columns become empty strings, never undefined', () => {
  const product = mapCreationRowToProduct(
    {
      ...creationRow,
      short_description: null,
      description: null,
      price_note: null,
      dimensions: null,
      materials: null,
      care_instructions: null,
      lead_time: null,
    },
    'chapeaux',
  );

  assert.equal(product.shortDescription, '');
  assert.equal(product.description, '');
  assert.equal(product.dimensions, '');
  assert.equal(product.materials, '');
  assert.equal(product.careInstructions, '');
  assert.equal(product.leadTime, '');
  // priceNote est optionnel : il reste undefined, pas une chaîne vide.
  assert.equal(product.priceNote, undefined);
});

test('category code resolution keeps known codes and falls back otherwise', () => {
  for (const code of ['tops', 'chapeaux', 'sacs', 'accessoires'] as const) {
    assert.equal(
      mapCreationRowToProduct(creationRow, code).categoryId,
      code,
      `le code ${code} doit être conservé`,
    );
  }

  // Une catégorie de démonstration n'a pas de code métier.
  assert.equal(
    mapCreationRowToProduct(creationRow, 'demo-textile').categoryId,
    'accessoires',
  );
  assert.equal(mapCreationRowToProduct(creationRow, null).categoryId, 'accessoires');
});

test('variants of other creations are excluded and the rest are ordered by position', () => {
  const product = mapCreationRowToProduct(
    creationRow,
    'chapeaux',
    variantRows,
    mediaRows,
  );

  assert.deepEqual(
    product.variants.map((v) => v.id),
    ['v-1', 'v-2'],
    'tri par position, variante étrangère ignorée',
  );
});

test('a variant without a price delta maps to 0, not to null', () => {
  // La variante « Prune » a un prix_delta_cfa null mais une couleur.
  const variant = mapVariantRowToProductVariant(variantRows[1]);
  assert.equal(variant.priceDelta, 0);
  assert.equal(variant.colorHex, '#6D4C7D');
});

test('a variant without a colour maps to an empty string', () => {
  const variant = mapVariantRowToProductVariant({
    ...variantRows[1],
    color_hex: null,
    price_delta_cfa: null,
  });
  assert.equal(variant.colorHex, '');
  assert.equal(variant.priceDelta, 0);
});

test('media paths are ordered primary-first, then by position, and deduplicated', () => {
  const paths = mapMediaToImagePaths(mediaRows);
  assert.deepEqual(paths, [
    'photos/bonnet-violet-1.jpeg',
    'photos/bonnet-violet-2.jpeg',
  ]);

  const withDuplicate: MediaRow[] = [
    ...mediaRows,
    { ...mediaRows[1], id: 'm-3', is_primary: false, position: 5 },
  ];
  assert.equal(mapMediaToImagePaths(withDuplicate).length, 2);
});

test('a creation without media yields an empty image list', () => {
  const product = mapCreationRowToProduct(creationRow, 'chapeaux');
  assert.deepEqual(product.images, []);
});

// ---------------------------------------------------------------------------
// Données financières
// ---------------------------------------------------------------------------

test('an empty financial jsonb maps to a safe neutral record', () => {
  const record = mapFinancialJsonToRecord({});
  assert.equal(record.agreedPrice, null);
  assert.equal(record.depositReceived, 0);
  assert.equal(record.paymentStatus, 'non_paye');
  assert.equal(record.notes, '');
});

test('a null or absent financial jsonb maps to the same neutral record', () => {
  for (const value of [null, undefined] as const) {
    const record = mapFinancialJsonToRecord(value);
    assert.equal(record.agreedPrice, null);
    assert.equal(record.depositReceived, 0);
    assert.equal(record.paymentStatus, 'non_paye');
  }
});

test('a complete financial record is mapped field by field', () => {
  const record = mapFinancialJsonToRecord({
    agreedPrice: 30000,
    depositReceived: 10000,
    paymentStatus: 'acompte_recu',
    notes: 'Acompte reçu le 12.',
  });

  assert.equal(record.agreedPrice, 30000);
  assert.equal(record.depositReceived, 10000);
  assert.equal(record.paymentStatus, 'acompte_recu');
  assert.equal(record.notes, 'Acompte reçu le 12.');
});

test('an out-of-list paymentStatus falls back instead of leaking into the UI', () => {
  const record = mapFinancialJsonToRecord({ paymentStatus: 'paye_compte' });
  assert.equal(record.paymentStatus, 'non_paye');
});

test('wrong jsonb types fall back rather than crashing', () => {
  const record = mapFinancialJsonToRecord({
    agreedPrice: '30000', // chaîne, pas un nombre
    depositReceived: null,
    notes: 42,
  });

  assert.equal(record.agreedPrice, null);
  assert.equal(record.depositReceived, 0);
  assert.equal(record.notes, '');
});

// ---------------------------------------------------------------------------
// Demandes
// ---------------------------------------------------------------------------

const requestRow: RequestRow = {
  id: 'r-1',
  public_token: 'a1b2c3d4e5f6',
  kind: 'personnalisee',
  status: 'en_discussion',
  customer_name: 'Awa',
  customer_phone: '+229 01 00 00 00 00',
  customer_email: 'awa@example.com',
  city: 'Porto-Novo — Ouémé',
  contact_note: 'Une bague en crochet.',
  personalization: { creationType: 'Bague', quantity: 2 },
  internal_notes: 'Préfère les teintes froides.',
  financial: { agreedPrice: 15000, depositReceived: 5000, paymentStatus: 'acompte_recu', notes: '' },
  is_illustrative: true,
  created_at: '2026-01-03T08:00:00.000Z',
  updated_at: '2026-01-04T08:00:00.000Z',
};

const requestItemRows: RequestItemRow[] = [
  {
    id: 'ri-1',
    request_id: 'r-1',
    creation_id: 'c-1',
    variant_id: 'v-1',
    quantity: 2,
    creation_name_snapshot: 'Bonnet chat violet',
    variant_label_snapshot: 'Prune',
    price_cfa_snapshot: 12500,
  },
  {
    // Ligne d'une AUTRE demande : doit être ignorée.
    id: 'ri-2',
    request_id: 'r-2',
    creation_id: 'c-9',
    variant_id: null,
    quantity: 1,
    creation_name_snapshot: 'Étranger',
    variant_label_snapshot: null,
    price_cfa_snapshot: null,
  },
];

test('mapRequestRowToAtelierRequest maps the renamed columns', () => {
  const request = mapRequestRowToAtelierRequest(requestRow, requestItemRows);

  // Nommage : public_token → reference, kind → type, contact_note → notes.
  assert.equal(request.reference, 'a1b2c3d4e5f6');
  assert.equal(request.type, 'personnalisee');
  assert.equal(request.status, 'en_discussion');
  assert.equal(request.notes, 'Une bague en crochet.');
  assert.equal(request.customerName, 'Awa');
  assert.equal(request.customerPhone, '+229 01 00 00 00 00');
  assert.equal(request.customerEmail, 'awa@example.com');
  assert.equal(request.city, 'Porto-Novo — Ouémé');
  assert.equal(request.internalNotes, 'Préfère les teintes froides.');
  assert.equal(request.isDemoSeed, true);
});

test('request items of other requests are excluded', () => {
  const request = mapRequestRowToAtelierRequest(requestRow, requestItemRows);
  assert.equal(request.items.length, 1);
  assert.equal(request.items[0].productName, 'Bonnet chat violet');
});

test('an empty personalization jsonb becomes undefined, not an empty object', () => {
  const request = mapRequestRowToAtelierRequest(
    { ...requestRow, personalization: {} },
    [],
  );
  assert.equal(request.customDetails, undefined);
});

test('a populated personalization jsonb is carried through', () => {
  const request = mapRequestRowToAtelierRequest(requestRow, []);
  assert.deepEqual(request.customDetails, { creationType: 'Bague', quantity: 2 });
});

test('nullable request columns become empty strings', () => {
  const request = mapRequestRowToAtelierRequest(
    {
      ...requestRow,
      customer_name: null,
      customer_phone: null,
      customer_email: null,
      city: null,
      contact_note: null,
      internal_notes: null,
    },
    [],
  );

  assert.equal(request.customerName, '');
  assert.equal(request.customerPhone, '');
  assert.equal(request.customerEmail, '');
  assert.equal(request.city, '');
  assert.equal(request.notes, '');
  assert.equal(request.internalNotes, '');
});

test('a line item without a price snapshot maps to 0', () => {
  const line = mapRequestItemRowToLineItem({
    ...requestItemRows[0],
    price_cfa_snapshot: null,
    variant_label_snapshot: null,
  });

  assert.equal(line.unitPrice, 0);
  assert.equal(line.variantLabel, '');
  assert.equal(line.quantity, 2);
});
