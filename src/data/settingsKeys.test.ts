import test from 'node:test';
import assert from 'node:assert/strict';
import type { ShopSettings } from '../types';
import {
  SHOP_SETTINGS_KEYS,
  SHOP_SETTINGS_KEY_LIST,
  rowsToSettings,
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

test('settingsToRows and rowsToSettings round-trip without loss', () => {
  const rows = settingsToRows(SEED_SETTINGS);
  const rebuilt = rowsToSettings(rows, SEED_SETTINGS);
  assert.deepEqual(rebuilt, SEED_SETTINGS);
});

test('rowsToSettings falls back to the given defaults for missing keys', () => {
  const fallback: ShopSettings = { ...SEED_SETTINGS, brandName: 'Repli' };
  const rebuilt = rowsToSettings([], fallback);

  assert.equal(rebuilt.brandName, 'Repli');
  assert.equal(rebuilt.isConfiguredForProduction, SEED_SETTINGS.isConfiguredForProduction);
});

test('rowsToSettings ignores values of the wrong type instead of coercing them', () => {
  const fallback: ShopSettings = { ...SEED_SETTINGS, brandName: 'Repli' };

  // Le type `SettingsRow` interdit déjà ces valeurs à la compilation. Ce test
  // verrouille le comportement **à l'exécution** : la colonne `settings.value`
  // est un jsonb, une valeur inattendue peut donc arriver de la base.
  const hostile = [
    { key: 'brand.name', value: 42 }, // nombre : aucun champ texte ne l'accepte
    { key: 'deployment.productionReady', value: 'true' }, // chaîne, pas booléen
  ] as unknown as Parameters<typeof rowsToSettings>[0];

  const rebuilt = rowsToSettings(hostile, fallback);

  assert.equal(rebuilt.brandName, 'Repli');
  assert.equal(rebuilt.isConfiguredForProduction, SEED_SETTINGS.isConfiguredForProduction);
});

test('rowsToSettings preserves the boolean flag when it is a real boolean', () => {
  const rebuilt = rowsToSettings(
    [{ key: 'deployment.productionReady', value: false }],
    SEED_SETTINGS,
  );
  assert.equal(rebuilt.isConfiguredForProduction, false);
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
