import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

/**
 * Configuration des tests de composants.
 *
 * Les tests du moteur (`tests/personalization.test.ts`) restent exécutés
 * par `node:test` : ils ne nécessitent aucun DOM. Les tests de composants
 * utilisent jsdom pour vérifier le rendu réel et les interactions.
 */
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: false,
    include: ['tests/components/**/*.test.tsx'],
    setupFiles: ['tests/setup.ts'],
  },
})
