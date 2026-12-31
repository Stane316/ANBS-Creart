export interface AdminCredentialsCheck {
  ok: boolean;
  error?: string;
}

/**
 * Identifiants de démonstration locale (à remplacer ultérieurement par CKBase / auth serveur).
 */
export const DEMO_ADMIN_EMAIL = 'vina@anbs-creart.bj';
export const DEMO_ADMIN_ACCESS_CODE = 'ATELIER2026';

export function validateDemoAdminLogin(email: string, password: string): AdminCredentialsCheck {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPass = password.trim();

  if (!cleanEmail || !cleanPass) {
    return {
      ok: false,
      error: 'Veuillez saisir votre identifiant et votre mot de passe.',
    };
  }

  if (cleanEmail !== DEMO_ADMIN_EMAIL || cleanPass !== DEMO_ADMIN_ACCESS_CODE) {
    return {
      ok: false,
      error: 'Identifiant ou mot de passe incorrect pour cet espace de démonstration.',
    };
  }

  return { ok: true };
}
