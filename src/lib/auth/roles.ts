/**
 * Rôles et permissions — P2-B08.
 *
 * Source : D-26, D-39, `SPRINT_02` §4 (matrice des principaux).
 * Refus par défaut : une permission non listée est refusée.
 */

export type Role = 'visitor' | 'client' | 'manager' | 'admin'

/** Ressources protégées. */
export type Resource =
  | 'catalog'
  | 'media'
  | 'cart'
  | 'request'
  | 'settings'
  | 'audit'

/** Actions possibles sur une ressource. */
export type Action = 'read' | 'create' | 'update' | 'delete'

/**
 * Matrice de permissions.
 *
 * Chaque entrée liste les rôles autorisés pour une action sur une ressource.
 * L'absence d'entrée signifie « refusé ».
 */
const PERMISSIONS: Record<Resource, Partial<Record<Action, readonly Role[]>>> = {
  catalog: {
    read: ['visitor', 'client', 'manager', 'admin'],
    create: ['manager', 'admin'],
    update: ['manager', 'admin'],
    delete: ['manager', 'admin'],
  },
  media: {
    read: ['visitor', 'client', 'manager', 'admin'],
    create: ['manager', 'admin'],
    update: ['manager', 'admin'],
    delete: ['manager', 'admin'],
  },
  cart: {
    read: ['client'],
    create: ['client'],
    update: ['client'],
    delete: ['client'],
  },
  request: {
    read: ['client', 'manager', 'admin'],
    create: ['client'],
    update: ['manager', 'admin'],
    delete: ['manager', 'admin'],
  },
  settings: {
    read: ['admin'],
    create: ['admin'],
    update: ['admin'],
    delete: ['admin'],
  },
  audit: {
    read: ['admin'],
    create: ['admin'],
  },
}

/**
 * Vérifie si un rôle peut effectuer une action sur une ressource.
 *
 * Refus par défaut : tout couple non listé est refusé.
 */
export function can(role: Role, resource: Resource, action: Action): boolean {
  const allowed = PERMISSIONS[resource]?.[action]
  if (!allowed) return false
  return allowed.includes(role)
}

/**
 * Rôle effectif pour un utilisateur non authentifié.
 *
 * Un visiteur n'a qu'un accès en lecture aux contenus publics.
 */
export const VISITOR_ROLE: Role = 'visitor'

/**
 * Libellé lisible d'un rôle, pour l'interface d'administration.
 */
export function roleLabel(role: Role): string {
  switch (role) {
    case 'visitor':
      return 'Visiteur'
    case 'client':
      return 'Client'
    case 'manager':
      return 'Gestionnaire (Vina)'
    case 'admin':
      return 'Administrateur technique'
  }
}
