import test from 'node:test';
import assert from 'node:assert/strict';
import type { ShopSettings } from '../types';
import {
  SHOP_SETTINGS_KEYS,
  SHOP_SETTINGS_KEY_LIST,
  settingsToRows,
} from './settingsKeys';
import { SEED_SETTINGS } from './seed';

test('SHOP_SETTINGS_KEYS covers every field of ShopSettings, exactly once', () => {
  const declared = Object.keys(SHOP_SETTINGS_KEYS).sort();
  const expected = Object.keys(SEED_SETTINGS).sort();

  assert.deepEqual(
    declared,
    expected,
    'SHOP_SETTINGS_KEYS et SEED_SETTINGS doivent porter les mêmes champs',
  );
  assert.equal(declared.length, 12);
});

test('every settings key is unique and namespaced', () => {
  assert.equal(
    new Set(SHOP_SETTINGS_KEY_LIST).size,
    SHOP_SETTINGS_KEY_LIST.length,
    'deux champs ne doivent pas partager la même clé',
  );

  for (const key of SHOP_SETTINGS_KEY_LIST) {
    assert.match(
      key,
      /^[a-z]+\.[a-zA-Z]+$/,
      `clé invalide : ${key} (attendu : espace.nom, sans espace ni majuscule au début)`,
    );
  }
});

test('settingsToRows produces one row per field, preserving values and types', () => {
  const rows = settingsToRows(SEED_SETTINGS);

  assert.equal(rows.length, 12);

  const byKey = new Map(rows.map((r) => [r.key, r.value]));

  assert.equal(byKey.get('brand.name'), SEED_SETTINGS.brandName);
  assert.equal(byKey.get('whatsapp.phone'), SEED_SETTINGS.whatsappPhone);
  assert.equal(byKey.get('notice.deposit'), SEED_SETTINGS.depositNotice);
  assert.equal(
    byKey.get('deployment.productionReady'),
    SEED_SETTINGS.isConfiguredForProduction,
  );
  assert.equal(
    typeof byKey.get('deployment.productionReady'),
    'boolean',
    'le booléen doit rester un booléen, pas devenir une chaîne',
  );

  for (const row of rows) {
    assert.ok(
      SHOP_SETTINGS_KEY_LIST.includes(row.key),
      `clé inconnue dans les lignes générées : ${row.key}`,
    );
  }
});

test('the SQL seed no longer uses the obsolete site.* keys', () => {
  // Le seed historique insérait site.name, site.currency, site.locale et
  // demo.mode — quatre clés qui ne correspondent à aucun champ de
  // ShopSettings. Cette régression est verrouillée ici.
  const obsolete = ['site.name', 'site.currency', 'site.locale', 'demo.mode'];
  for (const key of obsolete) {
    assert.ok(
      !SHOP_SETTINGS_KEY_LIST.includes(key),
      `la clé obsolète ${key} ne doit plus être utilisée`,
    );
  }
});
