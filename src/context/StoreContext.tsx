import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { storeAdapter } from '../services/storageAdapter';
import type {
  AppRoute,
  AtelierRequest,
  CartItem,
  CategoryId,
  FinancialRecord,
  OrderStatus,
  Product,
  ShopSettings,
  StoreState,
} from '../types';
import {
  calculateCartTotals,
  derivePaymentStatus,
  generateReferenceCode,
  slugify,
} from '../utils/logic';
import type { SizeGuideCategory } from '../utils/sizeGuide';

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'neutral' | 'success' | 'error';
}

interface StoreContextValue {
  route: AppRoute;
  navigate: (next: AppRoute) => void;
  state: StoreState;
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isSelectionOpen: boolean;
  setSelectionOpen: (open: boolean) => void;
  addToSelection: (product: Product, variantId: string, quantity: number) => void;
  updateCartQuantity: (key: string, quantity: number) => void;
  removeFromSelection: (key: string) => void;
  clearSelection: () => void;
  submitSelectionRequest: (customer: {
    name: string;
    phone: string;
    email: string;
    city: string;
    notes: string;
  }) => AtelierRequest;
  submitCustomRequest: (payload: {
    customerName: string;
    customerPhone: string;
    customerEmail: string;
    city: string;
    notes: string;
    creationType: string;
    dimensions: string;
    colorPreference: string;
    quantity: number;
    indicativeBudget: string;
    inspirationProductId?: string;
    inspirationProductName?: string;
    referenceImageName?: string;
    referenceImageDataUrl?: string;
  }) => AtelierRequest;
  // Admin demo session & CRUD
  isAdminUnlocked: boolean;
  unlockAdminDemo: () => void;
  lockAdminDemo: () => void;
  upsertProduct: (product: Omit<Product, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { id?: string }) => Product;
  deleteProduct: (id: string) => void;
  toggleProductPublication: (id: string) => void;
  toggleProductFeatured: (id: string) => void;
  updateRequestStatus: (id: string, status: OrderStatus) => void;
  updateRequestInternalNotes: (id: string, internalNotes: string) => void;
  updateRequestFinancials: (id: string, financial: Partial<FinancialRecord>) => void;
  deleteRequest: (id: string) => void;
  updateSettings: (settings: ShopSettings) => void;
  resetDemoData: () => void;
  toasts: ToastMessage[];
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  // Interactive Size Guide
  isSizeGuideOpen: boolean;
  sizeGuideCategory: SizeGuideCategory;
  savedDimensionsSummary: string;
  savedDimensionsCategory: SizeGuideCategory | null;
  openSizeGuide: (category?: SizeGuideCategory) => void;
  closeSizeGuide: () => void;
  applySizeGuideResult: (summary: string, category: SizeGuideCategory) => void;
  clearSavedDimensions: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function parseCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') return { page: 'home' };

  const path = window.location.pathname.replace(/\/+$/, '') || '/';
  if (path === '/admin') {
    return { page: 'admin' };
  }

  const clean = window.location.hash.replace(/^#/, '') || '/';
  if (clean === '/admin' || clean.startsWith('/admin?')) return { page: 'admin' };
  if (clean === '/' || clean === '') return { page: 'home' };
  if (clean.startsWith('/catalogue')) {
    const [, query] = clean.split('?');
    const params = new URLSearchParams(query || '');
    const cat = params.get('categorie') as CategoryId | null;
    if (cat && ['tops', 'chapeaux', 'sacs', 'accessoires'].includes(cat)) {
      return { page: 'catalog', category: cat };
    }
    return { page: 'catalog' };
  }
  if (clean.startsWith('/produit/')) {
    const productId = decodeURIComponent(clean.replace('/produit/', '').split('?')[0]);
    if (productId) return { page: 'product', productId };
  }
  if (clean.startsWith('/sur-mesure')) {
    const [, query] = clean.split('?');
    const params = new URLSearchParams(query || '');
    const inspirationId = params.get('modele') || undefined;
    return { page: 'custom', inspirationId };
  }
  if (clean === '/atelier') return { page: 'atelier' };
  return { page: 'home' };
}

function serializeRoute(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'catalog':
      return route.category ? `#/catalogue?categorie=${route.category}` : '#/catalogue';
    case 'product':
      return `#/produit/${encodeURIComponent(route.productId)}`;
    case 'custom':
      return route.inspirationId
        ? `#/sur-mesure?modele=${encodeURIComponent(route.inspirationId)}`
        : '#/sur-mesure';
    case 'atelier':
      return '#/atelier';
    case 'admin':
      return '/admin';
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [route, setRoute] = useState<AppRoute>(() => parseCurrentRoute());
  const [state, setState] = useState<StoreState>(() => storeAdapter.loadState());
  const [cart, setCart] = useState<CartItem[]>(() => storeAdapter.loadCart());
  const [isSelectionOpen, setSelectionOpen] = useState(false);
  const [isAdminUnlocked, setAdminUnlocked] = useState<boolean>(() =>
    storeAdapter.isAdminDemoUnlocked()
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [isSizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [sizeGuideCategory, setSizeGuideCategory] = useState<SizeGuideCategory>('tops');
  const [savedDimensionsSummary, setSavedDimensionsSummary] = useState('');
  const [savedDimensionsCategory, setSavedDimensionsCategory] =
    useState<SizeGuideCategory | null>(null);

  const pushToast = useCallback((text: string, tone: ToastMessage['tone'] = 'neutral') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setToasts((prev) => [...prev.slice(-2), { id, text, tone }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const navigate = useCallback((next: AppRoute) => {
    setRoute(next);
    if (next.page === 'admin') {
      if (window.location.pathname !== '/admin' || window.location.hash) {
        window.history.pushState(null, '', '/admin');
      }
    } else {
      const targetHash = serializeRoute(next);
      const currentPath = window.location.pathname.replace(/\/+$/, '') || '/';
      if (currentPath !== '/') {
        window.history.pushState(null, '', `/${targetHash}`);
      } else if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseCurrentRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const persistState = useCallback((updater: (prev: StoreState) => StoreState) => {
    setState((prev) => {
      const next = {
        ...updater(prev),
        lastSavedAt: new Date().toISOString(),
      };
      storeAdapter.saveState(next);
      return next;
    });
  }, []);

  const persistCart = useCallback((updater: (prev: CartItem[]) => CartItem[]) => {
    setCart((prev) => {
      const next = updater(prev);
      storeAdapter.saveCart(next);
      return next;
    });
  }, []);

  const { totalUnits: cartCount, subtotal: cartSubtotal } = useMemo(
    () => calculateCartTotals(cart),
    [cart]
  );

  const addToSelection = useCallback(
    (product: Product, variantId: string, quantity: number) => {
      const variant = product.variants.find((v) => v.id === variantId) || product.variants[0];
      const safeQty = Math.max(1, Math.min(50, Math.floor(quantity)));
      // Une création sans prix vaut 0 dans le panier : le montant réel est
      // confirmé avec Vina, comme le précise `depositNotice`.
      const unitPrice = (product.price ?? 0) + (variant?.priceDelta ?? 0);
      const key = `${product.id}::${variant?.id ?? 'default'}`;

      persistCart((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: Math.min(50, item.quantity + safeQty) } : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            productName: product.name,
            image: product.images[0] || '',
            variantId: variant?.id ?? 'default',
            variantLabel: variant?.label ?? 'Standard',
            unitPrice,
            quantity: safeQty,
          },
        ];
      });

      pushToast(`« ${product.name} » ajouté à votre sélection.`, 'success');
    },
    [persistCart, pushToast]
  );

  const updateCartQuantity = useCallback(
    (key: string, quantity: number) => {
      const nextQty = Math.floor(quantity);
      if (nextQty <= 0) {
        persistCart((prev) => prev.filter((item) => item.key !== key));
        return;
      }
      persistCart((prev) =>
        prev.map((item) => (item.key === key ? { ...item, quantity: Math.min(50, nextQty) } : item))
      );
    },
    [persistCart]
  );

  const removeFromSelection = useCallback(
    (key: string) => {
      persistCart((prev) => prev.filter((item) => item.key !== key));
      pushToast('Pièce retirée de votre sélection.', 'neutral');
    },
    [persistCart, pushToast]
  );

  const clearSelection = useCallback(() => {
    persistCart(() => []);
  }, [persistCart]);

  const submitSelectionRequest = useCallback(
    (customer: { name: string; phone: string; email: string; city: string; notes: string }) => {
      const now = new Date().toISOString();
      const newRequest: AtelierRequest = {
        id: `req-${Date.now()}`,
        reference: generateReferenceCode('ANB'),
        type: 'selection',
        status: 'nouvelle',
        customerName: customer.name.trim(),
        customerPhone: customer.phone.trim(),
        customerEmail: customer.email.trim(),
        city: customer.city.trim(),
        notes: customer.notes.trim(),
        items: cart.map((item) => ({
          productId: item.productId,
          productName: item.productName,
          variantLabel: item.variantLabel,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
        internalNotes: '',
        financial: {
          agreedPrice: null,
          depositReceived: 0,
          paymentStatus: 'non_paye',
          notes: '',
        },
        createdAt: now,
        updatedAt: now,
      };
      persistState((prev) => ({ ...prev, requests: [newRequest, ...prev.requests] }));
      pushToast(`Demande ${newRequest.reference} enregistrée en mode démonstration.`, 'success');
      return newRequest;
    },
    [cart, persistState, pushToast]
  );

  const submitCustomRequest = useCallback(
    (payload: {
      customerName: string;
      customerPhone: string;
      customerEmail: string;
      city: string;
      notes: string;
      creationType: string;
      dimensions: string;
      colorPreference: string;
      quantity: number;
      indicativeBudget: string;
      inspirationProductId?: string;
      inspirationProductName?: string;
      referenceImageName?: string;
      referenceImageDataUrl?: string;
    }) => {
      const now = new Date().toISOString();
      const newRequest: AtelierRequest = {
        id: `req-${Date.now()}`,
        reference: generateReferenceCode('SUR'),
        type: 'personnalisee',
        status: 'nouvelle',
        customerName: payload.customerName.trim(),
        customerPhone: payload.customerPhone.trim(),
        customerEmail: payload.customerEmail.trim(),
        city: payload.city.trim(),
        notes: payload.notes.trim(),
        items: [],
        customDetails: {
          creationType: payload.creationType.trim(),
          dimensions: payload.dimensions.trim(),
          colorPreference: payload.colorPreference.trim(),
          quantity: Math.max(1, payload.quantity),
          indicativeBudget: payload.indicativeBudget.trim(),
          inspirationProductId: payload.inspirationProductId,
          inspirationProductName: payload.inspirationProductName,
          referenceImageName: payload.referenceImageName,
          referenceImageDataUrl: payload.referenceImageDataUrl,
        },
        internalNotes: '',
        financial: {
          agreedPrice: null,
          depositReceived: 0,
          paymentStatus: 'non_paye',
          notes: '',
        },
        createdAt: now,
        updatedAt: now,
      };
      persistState((prev) => ({ ...prev, requests: [newRequest, ...prev.requests] }));
      pushToast(`Demande sur mesure ${newRequest.reference} enregistrée.`, 'success');
      return newRequest;
    },
    [persistState, pushToast]
  );

  const unlockAdminDemo = useCallback(() => {
    storeAdapter.setAdminDemoUnlocked(true);
    setAdminUnlocked(true);
    pushToast('Espace Atelier ouvert en mode démonstration.', 'neutral');
  }, [pushToast]);

  const lockAdminDemo = useCallback(() => {
    storeAdapter.setAdminDemoUnlocked(false);
    setAdminUnlocked(false);
  }, []);

  const upsertProduct = useCallback(
    (input: Omit<Product, 'id' | 'slug' | 'createdAt' | 'updatedAt'> & { id?: string }): Product => {
      const now = new Date().toISOString();
      let savedProduct!: Product;
      persistState((prev) => {
        if (input.id) {
          const existing = prev.products.find((p) => p.id === input.id);
          savedProduct = {
            ...input,
            id: input.id,
            slug: slugify(input.name) || input.id,
            createdAt: existing?.createdAt ?? now,
            updatedAt: now,
          };
          return {
            ...prev,
            products: prev.products.map((p) => (p.id === input.id ? savedProduct : p)),
          };
        }
        const newId = `prod-${slugify(input.name) || 'creation'}-${Date.now().toString(36).slice(-4)}`;
        savedProduct = {
          ...input,
          id: newId,
          slug: slugify(input.name) || newId,
          createdAt: now,
          updatedAt: now,
        };
        return {
          ...prev,
          products: [savedProduct, ...prev.products],
        };
      });
      pushToast(input.id ? 'Création mise à jour.' : 'Nouvelle création ajoutée au catalogue.', 'success');
      return savedProduct;
    },
    [persistState, pushToast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      persistState((prev) => ({
        ...prev,
        products: prev.products.filter((p) => p.id !== id),
      }));
      persistCart((prev) => prev.filter((item) => item.productId !== id));
      pushToast('Création supprimée.', 'neutral');
    },
    [persistState, persistCart, pushToast]
  );

  const toggleProductPublication = useCallback(
    (id: string) => {
      persistState((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === id
            ? {
                ...p,
                publicationStatus: p.publicationStatus === 'publie' ? 'archive' : 'publie',
                updatedAt: new Date().toISOString(),
              }
            : p
        ),
      }));
    },
    [persistState]
  );

  const toggleProductFeatured = useCallback(
    (id: string) => {
      persistState((prev) => ({
        ...prev,
        products: prev.products.map((p) =>
          p.id === id ? { ...p, featured: !p.featured, updatedAt: new Date().toISOString() } : p
        ),
      }));
    },
    [persistState]
  );

  const updateRequestStatus = useCallback(
    (id: string, status: OrderStatus) => {
      persistState((prev) => ({
        ...prev,
        requests: prev.requests.map((r) =>
          r.id === id ? { ...r, status, updatedAt: new Date().toISOString() } : r
        ),
      }));
      pushToast('Statut de la demande mis à jour.', 'success');
    },
    [persistState, pushToast]
  );

  const updateRequestInternalNotes = useCallback(
    (id: string, internalNotes: string) => {
      persistState((prev) => ({
        ...prev,
        requests: prev.requests.map((r) =>
          r.id === id ? { ...r, internalNotes, updatedAt: new Date().toISOString() } : r
        ),
      }));
      pushToast('Note interne enregistrée.', 'success');
    },
    [persistState, pushToast]
  );

  const updateRequestFinancials = useCallback(
    (id: string, partial: Partial<FinancialRecord>) => {
      persistState((prev) => ({
        ...prev,
        requests: prev.requests.map((r) => {
          if (r.id !== id) return r;
          const nextAgreed =
            partial.agreedPrice !== undefined ? partial.agreedPrice : r.financial.agreedPrice;
          const nextDeposit =
            partial.depositReceived !== undefined
              ? Math.max(0, partial.depositReceived)
              : r.financial.depositReceived;
          const nextStatus =
            partial.paymentStatus ?? derivePaymentStatus(nextAgreed, nextDeposit);
          return {
            ...r,
            financial: {
              agreedPrice: nextAgreed,
              depositReceived: nextDeposit,
              paymentStatus: nextStatus,
              notes: partial.notes !== undefined ? partial.notes : r.financial.notes,
            },
            updatedAt: new Date().toISOString(),
          };
        }),
      }));
      pushToast('Suivi financier enregistré.', 'success');
    },
    [persistState, pushToast]
  );

  const deleteRequest = useCallback(
    (id: string) => {
      persistState((prev) => ({
        ...prev,
        requests: prev.requests.filter((r) => r.id !== id),
      }));
      pushToast('Demande supprimée.', 'neutral');
    },
    [persistState, pushToast]
  );

  const updateSettings = useCallback(
    (settings: ShopSettings) => {
      persistState((prev) => ({ ...prev, settings }));
      pushToast('Paramètres de l’atelier enregistrés.', 'success');
    },
    [persistState, pushToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh = storeAdapter.resetState();
    setState(fresh);
    persistCart(() => []);
    pushToast('Données de démonstration réinitialisées.', 'neutral');
  }, [persistCart, pushToast]);

  const openSizeGuide = useCallback((category?: SizeGuideCategory) => {
    if (category) setSizeGuideCategory(category);
    setSizeGuideOpen(true);
  }, []);

  const closeSizeGuide = useCallback(() => {
    setSizeGuideOpen(false);
  }, []);

  const applySizeGuideResult = useCallback(
    (summary: string, category: SizeGuideCategory) => {
      setSavedDimensionsSummary(summary);
      setSavedDimensionsCategory(category);
      pushToast('Vos mensurations ont été appliquées.', 'success');
    },
    [pushToast]
  );

  const clearSavedDimensions = useCallback(() => {
    setSavedDimensionsSummary('');
    setSavedDimensionsCategory(null);
  }, []);

  const value: StoreContextValue = {
    route,
    navigate,
    state,
    cart,
    cartCount,
    cartSubtotal,
    isSelectionOpen,
    setSelectionOpen,
    addToSelection,
    updateCartQuantity,
    removeFromSelection,
    clearSelection,
    submitSelectionRequest,
    submitCustomRequest,
    isAdminUnlocked,
    unlockAdminDemo,
    lockAdminDemo,
    upsertProduct,
    deleteProduct,
    toggleProductPublication,
    toggleProductFeatured,
    updateRequestStatus,
    updateRequestInternalNotes,
    updateRequestFinancials,
    deleteRequest,
    updateSettings,
    resetDemoData,
    toasts,
    pushToast,
    dismissToast,
    isSizeGuideOpen,
    sizeGuideCategory,
    savedDimensionsSummary,
    savedDimensionsCategory,
    openSizeGuide,
    closeSizeGuide,
    applySizeGuideResult,
    clearSavedDimensions,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
