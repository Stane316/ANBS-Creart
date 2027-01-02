import test from 'node:test';
import assert from 'node:assert/strict';
import { describeDataMode, resolveModeFrom } from './config';

/**
 * On teste `resolveModeFrom`, le cœur pur.
 *
 * `import.meta` est **propre à chaque module** : le modifier depuis ce test
 * n'aurait aucun effet sur celui de `config.ts`. Plutôt que de bricoler un
 * accès, la règle métier est isolée dans une fonction pure qui reçoit ses
 * valeurs en paramètre — et c'est elle qui est vérifiée ici.
 */

const URL = 'https://abcdefghijklmnop.supabase.co';
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.public';

test('both variables present resolve to connected mode', () => {
  assert.equal(resolveModeFrom(URL, ANON), 'connected');
});

test('no value at all resolves to demo mode', () => {
  assert.equal(resolveModeFrom(undefined, undefined), 'demo');
  assert.equal(resolveModeFrom(null, null), 'demo');
  assert.equal(resolveModeFrom('', ''), 'demo');
});

test('only one of the two variables is not enough', () => {
  assert.equal(resolveModeFrom(URL, undefined), 'demo');
  assert.equal(resolveModeFrom(undefined, ANON), 'demo');
  assert.equal(resolveModeFrom(URL, ''), 'demo');
  assert.equal(resolveModeFrom('', ANON), 'demo');
});

test('an empty or blank string counts as absent', () => {
  // Un .env committé avec des chaînes vides ne doit pas faire basculer
  // l'application en mode connecté et produire des erreurs réseau opaques.
  assert.equal(resolveModeFrom('   ', ANON), 'demo');
  assert.equal(resolveModeFrom(URL, '\t\n'), 'demo');
  assert.equal(resolveModeFrom('  ', '  '), 'demo');
});

test('surrounding whitespace does not prevent connected mode', () => {
  assert.equal(resolveModeFrom(`  ${URL}  `, `  ${ANON}\t`), 'connected');
});

test('the demo label states plainly that the data is fictitious', () => {
  const label = describeDataMode('demo');
  assert.match(label, /démonstration/i);
  assert.match(label, /fictives/i);
});

test('the connected label does not mention fictitious data', () => {
  const label = describeDataMode('connected');
  assert.match(label, /direct/i);
  assert.ok(!/fictives/.test(label));
});
