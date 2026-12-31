import { createSeedState } from '../data/seed';
import type { CartItem, StoreState } from '../types';

const STORE_KEY = 'anbs_creart_store_v3';
const CART_KEY = 'anbs_creart_cart_v2';
const ADMIN_SESSION_KEY = 'anbs_creart_admin_demo_v1';

/**
 * Interface d'adaptateur permettant de remplacer le stockage local
 * de démonstration par un backend (Firestore, API REST, Cloud SQL)
 * sans réécrire les composants de l'interface.
 */
export interface StoreAdapter {
  readonly mode: 'demo';
  loadState(): StoreState;
  saveState(state: StoreState): void;
  resetState(): StoreState;
  loadCart(): CartItem[];
  saveCart(items: CartItem[]): void;
  isAdminDemoUnlocked(): boolean;
  setAdminDemoUnlocked(unlocked: boolean): void;
}

class LocalDemoAdapter implements StoreAdapter {
  readonly mode = 'demo' as const;

  loadState(): StoreState {
    try {
      const raw = window.localStorage.getItem(STORE_KEY);
      if (!raw) {
        const seed = createSeedState();
        this.saveState(seed);
        return seed;
      }
      const parsed = JSON.parse(raw) as Partial<StoreState>;
      if (!Array.isArray(parsed.products) || !Array.isArray(parsed.requests) || !parsed.settings) {
        const seed = createSeedState();
        this.saveState(seed);
        return seed;
      }
      const migratedSettings = { ...parsed.settings };
      let didMigrate = false;
      if (
        !migratedSettings.whatsappPhone ||
        migratedSettings.whatsappPhone === '2290100000000'
      ) {
        migratedSettings.whatsappPhone = '2290162108953';
        migratedSettings.whatsappDisplay = '+229 01 62 10 89 53';
        migratedSettings.isConfiguredForProduction = true;
        didMigrate = true;
      }
      if (migratedSettings.locationLabel?.includes('Cotonou')) {
        migratedSettings.locationLabel = migratedSettings.locationLabel.replace(
          /Cotonou/g,
          'Porto-Novo'
        );
        didMigrate = true;
      }
      if (migratedSettings.deliveryZones?.includes('à Cotonou')) {
        migratedSettings.deliveryZones =
          'Retrait sur rendez-vous à Porto-Novo et livraison possible vers Sèmè-Podji, Abomey-Calavi, Cotonou et l’Afrique de l’Ouest. Les modalités exactes sont confirmées ensemble sur WhatsApp.';
        didMigrate = true;
      }
      const nextRequests = parsed.requests.map((r) => {
        if (r.city?.startsWith('Cotonou — Fidjrossè')) {
          didMigrate = true;
          return { ...r, city: 'Porto-Novo — Ouando' };
        }
        return r;
      });
      const nextState: StoreState = {
        products: parsed.products,
        requests: nextRequests,
        settings: migratedSettings,
        categories: Array.isArray(parsed.categories) ? parsed.categories : createSeedState().categories,
        mode: 'demo',
        lastSavedAt: parsed.lastSavedAt || new Date().toISOString(),
      };
      if (didMigrate) {
        this.saveState(nextState);
      }
      return nextState;
    } catch {
      return createSeedState();
    }
  }

  saveState(state: StoreState): void {
    try {
      const payload: StoreState = {
        ...state,
        mode: 'demo',
        lastSavedAt: new Date().toISOString(),
      };
      window.localStorage.setItem(STORE_KEY, JSON.stringify(payload));
    } catch {
      // Storage quota or privacy mode fallback — caller handles UI safely
    }
  }

  resetState(): StoreState {
    const seed = createSeedState();
    this.saveState(seed);
    return seed;
  }

  loadCart(): CartItem[] {
    try {
      const raw = window.localStorage.getItem(CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  saveCart(items: CartItem[]): void {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      // Ignore quota errors gracefully
    }
  }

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
      // Ignore
    }
  }
}

export const storeAdapter: StoreAdapter = new LocalDemoAdapter();
