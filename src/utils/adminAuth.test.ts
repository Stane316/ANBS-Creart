import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEMO_ADMIN_ACCESS_CODE,
  DEMO_ADMIN_EMAIL,
  validateDemoAdminLogin,
} from './adminAuth.ts';

test('validateDemoAdminLogin accepts matching trimmed/case-insensitive email and exact code', () => {
  assert.deepEqual(
    validateDemoAdminLogin(`  ${DEMO_ADMIN_EMAIL.toUpperCase()}  `, DEMO_ADMIN_ACCESS_CODE),
    { ok: true }
  );
});

test('validateDemoAdminLogin rejects empty or wrong credentials with clear French errors', () => {
  const empty = validateDemoAdminLogin('', '');
  assert.equal(empty.ok, false);
  assert.ok(empty.error && empty.error.length > 5);

  const wrong = validateDemoAdminLogin('autre@exemple.com', 'WRONG');
  assert.equal(wrong.ok, false);
  assert.ok(wrong.error && wrong.error.includes('incorrect'));
});
