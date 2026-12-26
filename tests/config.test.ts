import assert from 'node:assert/strict'
import test from 'node:test'

import {
  APP_ENV,
  DEMO_MODE,
  isSupabaseConfigured,
  missingRequiredEnv,
  SUPABASE_ANON_KEY,
  SUPABASE_URL,
  WHATSAPP_DESTINATION,
} from '../src/lib/config.ts'

/**
 * Tests de la configuration — P2-B17.
 *
 * Les variables d'environnement ne sont pas définies dans l'environnement
 * de test : les valeurs par défaut doivent être sûres.
 */

test('l’environnement par défaut est development', () => {
  assert.equal(APP_ENV, 'development')
})

test('le mode démonstration est vrai par défaut', () => {
  assert.equal(DEMO_MODE, true)
})

test('Supabase n’est pas configuré par défaut', () => {
  assert.equal(isSupabaseConfigured(), false)
})

test('les variables Supabase manquantes sont signalées', () => {
  const missing = missingRequiredEnv()
  assert.ok(missing.includes('VITE_SUPABASE_URL'))
  assert.ok(missing.includes('VITE_SUPABASE_ANON_KEY'))
})

test('les valeurs Supabase sont null par défaut', () => {
  assert.equal(SUPABASE_URL, null)
  assert.equal(SUPABASE_ANON_KEY, null)
})

test('la destination WhatsApp est null par défaut', () => {
  assert.equal(WHATSAPP_DESTINATION, null)
})
