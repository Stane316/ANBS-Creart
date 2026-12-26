import '@testing-library/jest-dom/vitest'

import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

/**
 * Nettoyage du DOM entre chaque test.
 *
 * `@testing-library/react` n'enregistre son nettoyage automatique que
 * lorsque les globals de Vitest sont activés. La configuration du projet
 * les désactive (`globals: false`) : le nettoyage doit donc être posé
 * explicitement, sinon les rendus successifs s'accumulent et les
 * requêtes `getBy*` retrouvent plusieurs éléments.
 */
afterEach(() => {
  cleanup()
})
