import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCustomRequestWhatsAppMessage,
  buildSelectionWhatsAppMessage,
  buildWhatsAppUrl,
  calculateCartTotals,
  calculateFinancialBalance,
  computeDashboardMetrics,
  derivePaymentStatus,
  filterAndSortProducts,
  formatPrice,
  PRICE_ON_REQUEST_LABEL,
  slugify,
  validateCustomRequestForm,
  validateProductForm,
} from './logic';
import { SEED_PRODUCTS, SEED_REQUESTS } from '../data/seed';

test('formatPrice formats FCFA amounts cleanly with non-breaking spaces', () => {
  assert.equal(formatPrice(24000, 'FCFA'), '24\u00A0000 FCFA');
  assert.equal(formatPrice(0, 'FCFA'), '0 FCFA');
  assert.equal(formatPrice(19500.4, 'XOF'), '19\u00A0500 XOF');
});

test('formatPrice never renders a missing price as zero', () => {
  // Une création sans prix ne doit jamais s'afficher « 0 FCFA ».
  assert.equal(formatPrice(null, 'FCFA'), PRICE_ON_REQUEST_LABEL);
  assert.equal(formatPrice(undefined, 'FCFA'), PRICE_ON_REQUEST_LABEL);
  assert.equal(formatPrice(Number.NaN, 'FCFA'), PRICE_ON_REQUEST_LABEL);
  assert.equal(formatPrice(Number.POSITIVE_INFINITY, 'FCFA'), PRICE_ON_REQUEST_LABEL);
  // Un prix à zéro réel reste un zéro : il est distinct de l'absence de prix.
  assert.equal(formatPrice(0, 'FCFA'), '0 FCFA');
});

test('filterAndSortProducts places price-less creations last in both directions', () => {
  const withoutPrice = {
    ...SEED_PRODUCTS[0],
    id: 'sans-prix',
    name: 'Sans prix',
    price: null,
  };
  const catalog = [...SEED_PRODUCTS, withoutPrice];

  for (const sort of ['prix_asc', 'prix_desc'] as const) {
    const sorted = filterAndSortProducts(catalog, { sort });
    assert.equal(sorted[sorted.length - 1].id, 'sans-prix', `${sort} : sans prix en dernier`);
    assert.ok(
      sorted.slice(0, -1).every((p) => p.price !== null),
      `${sort} : aucun sans-prix avant la fin`,
    );
  }
});

test('calculateCartTotals computes unit count and subtotal accurately', () => {
  const result = calculateCartTotals([
    {
      key: 'a',
      productId: 'p1',
      productName: 'Cabas',
      image: '',
      variantId: 'v1',
      variantLabel: 'Écru',
      unitPrice: 24000,
      quantity: 2,
    },
    {
      key: 'b',
      productId: 'p2',
      productName: 'Bob',
      image: '',
      variantId: 'v2',
      variantLabel: 'Lilas',
      unitPrice: 11500,
      quantity: 1,
    },
  ]);
  assert.equal(result.totalUnits, 3);
  assert.equal(result.subtotal, 59500);
});

test('calculateFinancialBalance and derivePaymentStatus cover all cases', () => {
  assert.equal(calculateFinancialBalance(null, 5000), null);
  assert.equal(calculateFinancialBalance(28000, 14000), 14000);
  assert.equal(calculateFinancialBalance(28000, 35000), 0);
  assert.equal(derivePaymentStatus(28000, 0), 'non_paye');
  assert.equal(derivePaymentStatus(28000, 14000), 'acompte_recu');
  assert.equal(derivePaymentStatus(28000, 28000), 'solde');
});

test('filterAndSortProducts handles category, query, availability, archived, and sorting', () => {
  const sacs = filterAndSortProducts(SEED_PRODUCTS, { categoryId: 'sacs' });
  assert.equal(sacs.length, 1);
  assert.ok(sacs.every((p) => p.categoryId === 'sacs'));

  const search = filterAndSortProducts(SEED_PRODUCTS, { query: 'terracotta' });
  assert.equal(search.length, 1);
  assert.equal(search[0].id, 'prod-sac-terracotta-volants');

  const asc = filterAndSortProducts(SEED_PRODUCTS, { sort: 'prix_asc' });
  // Les créations sans prix se placent en dernier, dans les deux sens de tri.
  const priced = asc.filter((p) => p.price !== null);
  assert.ok(
    priced.every(
      (p, i) => i === 0 || (priced[i - 1].price as number) <= (p.price as number),
    ),
    'les prix doivent être croissants',
  );
  assert.ok(
    asc.slice(priced.length).every((p) => p.price === null),
    'les créations sans prix doivent être en dernier',
  );

  const withArchived = filterAndSortProducts(
    [
      ...SEED_PRODUCTS,
      { ...SEED_PRODUCTS[0], id: 'archived-1', publicationStatus: 'archive', name: 'Archivé' },
    ],
    { includeArchived: false }
  );
  assert.ok(!withArchived.some((p) => p.id === 'archived-1'));
});

test('buildWhatsAppUrl and contextual message builders encode cleanly', () => {
  const selectionMsg = buildSelectionWhatsAppMessage(
    [
      {
        key: 'k1',
        productId: 'p1',
        productName: 'Cabas Tressé',
        image: '',
        variantId: 'v1',
        variantLabel: 'Écru & Lavande',
        unitPrice: 24000,
        quantity: 2,
      },
    ],
    { brandName: 'ANBS’ Créart', currencyLabel: 'FCFA' },
    { name: 'Marie', city: 'Porto-Novo', reference: 'ANB-261229-101' }
  );
  assert.match(selectionMsg, /ANB-261229-101/);
  assert.match(selectionMsg, /Cabas Tressé/);
  assert.match(selectionMsg, /48\u00A0000 FCFA/);

  const customMsg = buildCustomRequestWhatsAppMessage(
    {
      reference: 'SUR-261229-202',
      customerName: 'Claire',
      city: 'Calavi',
      creationType: 'Sac',
      dimensions: '35x30 cm',
      colorPreference: 'Violet doux',
      quantity: 1,
      referenceImageName: 'modele.jpg',
      notes: 'Avec anses tressées',
    },
    { brandName: 'ANBS’ Créart' }
  );
  assert.match(customMsg, /modele\.jpg/);
  assert.match(customMsg, /SUR-261229-202/);

  const url = buildWhatsAppUrl('+229 01 97 00 11 22', selectionMsg);
  assert.ok(url.startsWith('https://wa.me/2290197001122?text='));
});

test('validateCustomRequestForm rejects invalid fields and accepts valid input', () => {
  const invalid = validateCustomRequestForm({
    creationType: '',
    dimensions: '',
    colorPreference: '',
    quantity: 0,
    indicativeBudget: '',
    notes: 'Court',
    customerName: 'A',
    customerPhone: '123',
    customerEmail: 'pas-un-email',
    city: '',
  });
  assert.ok(invalid.creationType);
  assert.ok(invalid.quantity);
  assert.ok(invalid.notes);
  assert.ok(invalid.customerName);
  assert.ok(invalid.customerPhone);
  assert.ok(invalid.customerEmail);

  const valid = validateCustomRequestForm({
    creationType: 'Sac cabas',
    dimensions: '36x32 cm',
    colorPreference: 'Prune et écru',
    quantity: 1,
    indicativeBudget: '25000 FCFA',
    notes: 'Je souhaite un cabas souple avec pochette intérieure.',
    customerName: 'Félicité',
    customerPhone: '+229 01 97 12 34 56',
    customerEmail: 'felicite@exemple.bj',
    city: 'Porto-Novo',
  });
  assert.deepEqual(valid, {});
});

test('validateProductForm and slugify work reliably', () => {
  const errors = validateProductForm({
    name: 'A',
    price: -5,
    shortDescription: 'non',
    description: 'trop court',
    categoryId: '',
    leadTime: '',
  });
  assert.ok(errors.name);
  assert.ok(errors.price);
  assert.ok(errors.shortDescription);
  assert.ok(errors.description);
  assert.ok(errors.categoryId);

  assert.equal(slugify('Pochette Éternelle — Soirée'), 'pochette-eternelle-soiree');
});

test('computeDashboardMetrics aggregates active and financial totals accurately', () => {
  const metrics = computeDashboardMetrics(SEED_PRODUCTS, SEED_REQUESTS);
  assert.equal(metrics.totalProducts, 12);
  assert.equal(metrics.publishedProducts, 12);
  assert.equal(metrics.totalRequests, 3);
  assert.equal(metrics.pendingRequests, 1);
  assert.equal(metrics.inProgressOrders, 1);
  assert.equal(metrics.completedOrders, 1);
  assert.equal(metrics.totalAgreedRevenue, 18000);
  assert.equal(metrics.totalDepositsReceived, 13000);
  assert.equal(metrics.totalOutstandingBalance, 5000);
});
