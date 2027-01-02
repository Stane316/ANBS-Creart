import { fetchCatalog } from '../data/supabase/repositories/catalog';
import { fetchRequests, insertRequest } from '../data/supabase/repositories/requests';
import { fetchSettings, saveSettings } from '../data/supabase/repositories/settings';
import { DataAccessError } from '../data/supabase/errors';
import { SEED_SETTINGS } from '../data/seed';
import type { StoreAdapter } from './storageAdapter';
import type { AtelierRequest, CartItem, Product, ShopSettings, StoreState } from '../types';

/**
 * Adaptateur `StoreAdapter` branché sur Supabase.
 *
 * ## Le problème d'architecture, et comment il est résolu
 *
 * `StoreAdapter` est **synchrone** : `StoreContext` l'utilise dans des
 * initialiseurs `useState` et dans des callbacks. Supabase est
 * **asynchrone**.
 *
 * Plutôt que de rendre toute l'interface asynchrone — ce qui obligerait à
 * réécrire les 12 points d'appel de `persistState` et à ajouter un état de
 * chargement dans chaque composant — cet adaptateur :
 *
 * 1. **hydrate** la mémoire une fois au démarrage, avant le premier rendu ;
 * 2. sert ensuite les lectures **de façon synchrone** depuis ce cache ;
 * 3. **diffuse** les écritures de façon asynchrone, en comparant l'état
 *    demandé au dernier état connu.
 *
 * L'interface `StoreAdapter` est donc **préservée à l'identique**, seule
 * l'ajoute `hydrate()`.
 *
 * ## Ce qui n'est PAS vérifié
 *
 * Aucun test réel n'a pu être exécuté : il n'existe pas de projet Supabase
 * dans l'environnement de travail. Le code est **complet mais non éprouvé**.
 * Voir `docs/consolidation/vagues/vague-04-supabase.md` §11.
 */

const CART_KEY = 'anbs_creart_cart_v2';
const ADMIN_SESSION_KEY = 'anbs_creart_admin_demo_v1';

export interface ConnectedAdapterOptions {
  /**
   * Appelé lorsqu'une écriture asynchrone échoue.
   *
   * Les écritures partent après le retour de `saveState` : l'erreur ne peut
   * pas être levée de façon synchrone. Ce gestionnaire est le seul canal
   * possible. Sans lui, l'échec n'apparaîtrait que dans la console.
   */
  onWriteError?: (error: DataAccessError) => void;
}

export class ConnectedAdapter implements StoreAdapter {
  readonly mode = 'connected' as const;

  /** Dernier état connu, sert de référence au diff. */
  private cache: StoreState | null = null;

  private readonly onWriteError: ((error: DataAccessError) => void) | undefined;

  constructor(options: ConnectedAdapterOptions = {}) {
    this.onWriteError = options.onWriteError;
  }

  // -------------------------------------------------------------------------
  // Hydratation
  // -------------------------------------------------------------------------

  /**
   * Charge catalogue, demandes et réglages depuis Supabase.
   *
   * Les trois lectures partent **en parallèle** : elles sont indépendantes.
   * Une seule erreur fait échouer l'hydratation entière — un état partiel
   * serait pire qu'un état absent, car l'interface afficherait un catalogue
   * incomplet sans le signaler.
   */
  async hydrate(): Promise<void> {
    const [products, requests, settings] = await Promise.all([
      fetchCatalog({ includeArchived: true }),
      fetchRequests(),
      // `fetchSettings` exige un repli : sans réglages en base, on garde les
      // valeurs du seed plutôt que d'afficher des chaînes vides.
      fetchSettings(SEED_SETTINGS),
    ]);

    this.cache = {
      products,
      requests,
      settings,
      // Les catégories sont dérivées des produits : la table `categories`
      // n'a pas encore de code métier renseigné pour toutes les lignes.
      categories: deriveCategories(products),
      mode: 'connected',
      lastSavedAt: new Date().toISOString(),
    };
  }

  // -------------------------------------------------------------------------
  // Lectures — synchrones, servies par le cache
  // -------------------------------------------------------------------------

  loadState(): StoreState {
    if (!this.cache) {
      throw new Error(
        'ConnectedAdapter : loadState() appelé avant hydrate(). ' +
          'L’application doit attendre la fin de l’hydratation avant le premier rendu.',
      );
    }
    return this.cache;
  }

  loadCart(): CartItem[] {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
    } catch {
      return [];
    }
  }

  // -------------------------------------------------------------------------
  // Écritures — asynchrones, diffusées après le retour
  // -------------------------------------------------------------------------

  /**
   * Compare l'état demandé au cache et écrit les différences.
   *
   * Le cache est mis à jour **immédiatement** : l'interface doit rester
   * réactive. Les écritures partent ensuite, sans les attendre.
   */
  saveState(state: StoreState): void {
    const previous = this.cache;
    this.cache = { ...state, mode: 'connected' };

    if (!previous) {
      // Sans référence, on ne peut pas calculer de diff. Ce cas ne devrait
      // pas se produire : hydrate() précède toujours saveState().
      this.report(
        new DataAccessError('saveState sans état précédent', {
          reason: 'rejected',
        }),
      );
      return;
    }

    this.diffRequests(previous.requests, state.requests);
    this.diffSettings(previous.settings, state.settings);
    this.diffProducts(previous.products, state.products);
  }

  saveCart(items: CartItem[]): void {
    // Le panier reste **local au navigateur** : il n'est pas une donnée
    // métier tant qu'il n'a pas abouti à une demande. La table `carts`
    // existe en base mais n'est pas encore exploitée — voir le bilan de
    // la vague 4, point ouvert.
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Quota dépassé ou mode privé : le panier est perdu, pas l'application.
    }
  }

  /**
   * Réinitialise l'état local en le re-chargeant depuis la base.
   *
   * ⚠️  Sémantique différente du mode démo : ici, « réinitialiser » signifie
   * « abandonner les modifications locales », **jamais** « effacer la base ».
   */
  resetState(): StoreState {
    void this.hydrate().catch((error: unknown) => {
      this.report(
        error instanceof DataAccessError
          ? error
          : new DataAccessError('Réinitialisation impossible', {
              reason: 'network',
              cause: error,
            }),
      );
    });

    // Renvoie l'état courant : l'hydratation est asynchrone et l'appelant
    // attend un `StoreState` synchrone.
    return this.loadState();
  }

  // -------------------------------------------------------------------------
  // Session d'administration
  // -------------------------------------------------------------------------

  isAdminDemoUnlocked(): boolean {
    try {
      return window.sessionStorage.getItem(ADMIN_SESSION_KEY) === 'true';
    } catch {
      return false;
    }
  }

  setAdminDemoUnlocked(unlocked: boolean): void {
    try {
      if (unlocked) {
        window.sessionStorage.setItem(ADMIN_SESSION_KEY, 'true');
      } else {
        window.sessionStorage.removeItem(ADMIN_SESSION_KEY);
      }
    } catch {
      // Ignoré : la session d'administration est un confort, pas une donnée.
    }
  }

  // -------------------------------------------------------------------------
  // Diff interne
  // -------------------------------------------------------------------------

  /**
   * Écrit les demandes nouvelles ou modifiées.
   *
   * Seules les demandes **absentes** du cache sont insérées. Les demandes
   * existantes ne sont pas réécrites : leur mise à jour passe par
   * `updateRequestStatus`, appelée explicitement par l'interface
   * d'administration. Réécrire toute la liste à chaque changement
   * produirait des écritures inutiles et des conflits.
   */
  private diffRequests(
    previous: readonly AtelierRequest[],
    next: readonly AtelierRequest[],
  ): void {
    const known = new Set(previous.map((r) => r.id));

    for (const request of next) {
      if (!known.has(request.id)) {
        void insertRequest(request).catch((error: unknown) => {
          this.report(
            error instanceof DataAccessError
              ? error
              : new DataAccessError('Envoi de la demande', {
                  reason: 'rejected',
                  cause: error,
                }),
          );
        });
      }
    }
  }

  /**
   * ⚠️  LACUNE CONNUE — les modifications de catalogue ne sont PAS écrites.
   *
   * L'administration permet de créer et de modifier des créations. En mode
   * connecté, ces changements restent **dans la mémoire du navigateur** et
   * sont perdus au rechargement.
   *
   * Raison : le repository `catalog` ne propose que des lectures
   * (`fetchCatalog`, `fetchProductById`). Aucun `upsertCreation` n'existe
   * encore.
   *
   * Ce n'est pas un oubli silencieux : la méthode signale explicitement la
   * perte de données plutôt que de laisser croire que l'écriture a eu lieu.
   *
   * **À implémenter avant la mise en service** — voir le bilan de la vague 4,
   * point ouvert 3.
   */
  private diffProducts(
    previous: readonly Product[],
    next: readonly Product[],
  ): void {
    const byId = new Map(previous.map((p) => [p.id, p]));
    const changed = next.filter((p) => {
      const before = byId.get(p.id);
      // Nouvelle création, ou création modifiée.
      return !before || before.updatedAt !== p.updatedAt;
    });

    const removed = previous.filter((p) => !next.some((n) => n.id === p.id));

    if (changed.length === 0 && removed.length === 0) return;

    this.report(
      new DataAccessError(
        `${changed.length} création(s) modifiée(s) et ${removed.length} ` +
          `supprimée(s) : aucune écriture en base — le repository catalog ` +
          `ne propose que des lectures.`,
        { reason: 'rejected' },
      ),
    );
  }

  /** Écrit les réglages modifiés, champ par champ. */
  private diffSettings(
    previous: ShopSettings,
    next: ShopSettings,
  ): void {
    const changed = (Object.keys(next) as (keyof ShopSettings)[]).some(
      (key) => previous[key] !== next[key],
    );

    if (!changed) return;

    void saveSettings(next).catch((error: unknown) => {
      this.report(
        error instanceof DataAccessError
          ? error
          : new DataAccessError('Écriture des réglages', {
              reason: 'rejected',
              cause: error,
            }),
      );
    });
  }

  private report(error: DataAccessError): void {
    if (this.onWriteError) {
      this.onWriteError(error);
      return;
    }
    // Aucun gestionnaire fourni : l'erreur reste visible dans la console
    // plutôt que d'être silencieusement avalée.
    console.error('[ConnectedAdapter]', error);
  }
}

/** Dérive la liste des catégories à partir des produits présents. */
function deriveCategories(products: readonly Product[]): StoreState['categories'] {
  const seen = new Map<string, string>();

  for (const product of products) {
    if (!seen.has(product.categoryId)) {
      seen.set(product.categoryId, product.categoryId);
    }
  }

  return [...seen.keys()].map((id) => ({
    id: id as StoreState['categories'][number]['id'],
    name: labelForCategoryId(id),
    description: '',
  }));
}

/** Libellés de secours, tant que `categories.name` n'est pas résolu. */
function labelForCategoryId(id: string): string {
  switch (id) {
    case 'tops':
      return 'Tops';
    case 'chapeaux':
      return 'Chapeaux';
    case 'sacs':
      return 'Sacs';
    case 'accessoires':
      return 'Accessoires';
    default:
      return id;
  }
}
