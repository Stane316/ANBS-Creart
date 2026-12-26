import assert from 'node:assert/strict'
import test from 'node:test'

import { can, roleLabel, VISITOR_ROLE } from '../src/lib/auth/roles.ts'

/**
 * Tests de la matrice de permissions — P2-B08.
 *
 * Refus par défaut : tout couple non listé doit être refusé.
 */

test('un visiteur lit le catalogue public', () => {
  assert.equal(can('visitor', 'catalog', 'read'), true)
})

test('un visiteur ne modifie pas le catalogue', () => {
  assert.equal(can('visitor', 'catalog', 'create'), false)
  assert.equal(can('visitor', 'catalog', 'update'), false)
  assert.equal(can('visitor', 'catalog', 'delete'), false)
})

test('un client lit et modifie son panier', () => {
  assert.equal(can('client', 'cart', 'read'), true)
  assert.equal(can('client', 'cart', 'create'), true)
  assert.equal(can('client', 'cart', 'update'), true)
  assert.equal(can('client', 'cart', 'delete'), true)
})

test('un visiteur n’a pas accès au panier', () => {
  assert.equal(can('visitor', 'cart', 'read'), false)
})

test('un client crée ses demandes mais ne les met pas à jour', () => {
  assert.equal(can('client', 'request', 'create'), true)
  assert.equal(can('client', 'request', 'update'), false)
  assert.equal(can('client', 'request', 'delete'), false)
})

test('un manager gère les demandes', () => {
  assert.equal(can('manager', 'request', 'read'), true)
  assert.equal(can('manager', 'request', 'update'), true)
  assert.equal(can('manager', 'request', 'delete'), true)
})

test('un manager ne gère pas les paramètres', () => {
  assert.equal(can('manager', 'settings', 'read'), false)
  assert.equal(can('manager', 'settings', 'update'), false)
})

test('seul un admin gère les paramètres et l’audit', () => {
  assert.equal(can('admin', 'settings', 'read'), true)
  assert.equal(can('admin', 'settings', 'update'), true)
  assert.equal(can('admin', 'audit', 'read'), true)
})

test('un couple non listé est refusé par défaut', () => {
  // 'audit' n'a pas d'action 'update' définie
  assert.equal(can('admin', 'audit', 'update'), false)
  // 'cart' n'a pas d'action 'delete' pour manager
  assert.equal(can('manager', 'cart', 'delete'), false)
})

test('le rôle visiteur est le rôle par défaut', () => {
  assert.equal(VISITOR_ROLE, 'visitor')
})

test('les libellés de rôle sont lisibles', () => {
  assert.equal(roleLabel('visitor'), 'Visiteur')
  assert.equal(roleLabel('client'), 'Client')
  assert.equal(roleLabel('manager'), 'Gestionnaire (Vina)')
  assert.equal(roleLabel('admin'), 'Administrateur technique')
})
