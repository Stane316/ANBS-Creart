/**
 * Résolution de la configuration Supabase et du mode de fonctionnement.
 *
 * Le mode est **déduit de l'environnement**, jamais choisi par l'utilisateur :
 * si les deux variables publiques sont présentes, l'application est
 * connectée ; sinon elle est en démonstration. Il n'existe aucun troisième
 * état, et aucun moyen de basculer manuellement — ce qui élimine le
 * « comportement ambigu » visé par le critère d'acceptation 6.
 */

export type DataMode = 'demo' | 'connected';

export interface SupabaseConfig {
  url: string;
  anonKey: string;
}

/**
 * Lit une variable d'environnement publique.
 *
 * L'accès est volontairement défensif : `import.meta.env` est garanti par
 * Vite au build, mais pas par un environnement Node lors des tests. Une
 * valeur absente vaut chaîne vide — jamais `undefined`, qui se propagerait
 * jusque dans le bundle.
 */
function readEnv(key: 'VITE_SUPABASE_URL' | 'VITE_SUPABASE_ANON_KEY'): string {
  const env = (import.meta as { env?: Record<string, string | undefined> })
    .env;
  return env?.[key]?.trim() ?? '';
}

// ---------------------------------------------------------------------------
// Cœur pur — testable sans Vite ni navigateur
// ---------------------------------------------------------------------------

/**
 * Résout le mode à partir de deux valeurs **déjà lues**.
 *
 * Fonction pure : aucun accès à `import.meta`, aucun effet de bord. C'est
 * elle qui porte la règle métier, et c'est elle que les tests exercent.
 *
 * Une valeur vide ou réduite à des espaces compte comme absente : un `.env`
 * committé avec des chaînes vides ne doit pas faire basculer l'application
 * en mode connecté et produire des erreurs réseau opaques.
 */
export function resolveModeFrom(
  url: string | undefined | null,
  anonKey: string | undefined | null,
): DataMode {
  const normalizedUrl = (url ?? '').trim();
  const normalizedKey = (anonKey ?? '').trim();
  return normalizedUrl.length > 0 && normalizedKey.length > 0
    ? 'connected'
    : 'demo';
}

// ---------------------------------------------------------------------------
// Accès depuis l'environnement réel
// ---------------------------------------------------------------------------

/** La configuration publique est-elle complète ? */
export function hasSupabaseConfig(): boolean {
  return (
    resolveModeFrom(
      readEnv('VITE_SUPABASE_URL'),
      readEnv('VITE_SUPABASE_ANON_KEY'),
    ) === 'connected'
  );
}

/** Mode de fonctionnement effectif. */
export function resolveDataMode(): DataMode {
  return resolveModeFrom(
    readEnv('VITE_SUPABASE_URL'),
    readEnv('VITE_SUPABASE_ANON_KEY'),
  );
}

/**
 * Lit la configuration publique.
 *
 * @throws si la configuration est absente — l'appelant doit avoir vérifié
 *         avec `hasSupabaseConfig()` au préalable.
 */
export function readSupabaseConfig(): SupabaseConfig {
  const url = readEnv('VITE_SUPABASE_URL');
  const anonKey = readEnv('VITE_SUPABASE_ANON_KEY');

  if (resolveModeFrom(url, anonKey) === 'demo') {
    throw new Error(
      'Configuration Supabase absente. Renseigner VITE_SUPABASE_URL et ' +
        'VITE_SUPABASE_ANON_KEY, ou laisser les deux vides pour le mode démo.',
    );
  }

  return { url, anonKey };
}

/**
 * Libellé lisible du mode, pour l'indicateur d'interface.
 *
 * Le mode démo doit être **explicitement identifiable** (critère 5) : un
 * visiteur ne doit jamais confondre des données fictives avec du contenu réel.
 */
export function describeDataMode(mode: DataMode): string {
  return mode === 'connected'
    ? 'Données en direct depuis la base de l’atelier.'
    : 'Mode démonstration — données fictives, sauvegarde locale.';
}
