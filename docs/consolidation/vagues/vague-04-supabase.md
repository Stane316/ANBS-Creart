# Vague 4 — Intégration Supabase

**Version :** 2.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **Code complet — non éprouvé — 2 points bloquants**
**Chantiers :** C-09, C-10, C-11

---

## 1. Objectifs

Connecter réellement l’application à Supabase, en conservant une séparation
nette entre l’interface, la logique métier et l’accès aux données.

---

## 2. Périmètre

| Chantier | Contenu | État |
|---|---|---|
| **C-09** | Alignement des types et du schéma | **Fait** |
| **C-10** | Client Supabase centralisé | **Fait** |
| **C-11** | Adaptateur connecté et mode démo | **Fait — avec une lacune déclarée** |

---

## 3. La décision d’architecture

### 3.1 Le problème

`StoreAdapter` est **entièrement synchrone**. `StoreContext` l’utilise dans
des initialiseurs `useState` :

```tsx
const [state, setState] = useState<StoreState>(() => storeAdapter.loadState());
const [cart, setCart] = useState<CartItem[]>(() => storeAdapter.loadCart());
```

Supabase est **asynchrone**. Les deux ne sont pas compatibles.

### 3.2 Les options

| Option | Effet | Verdict |
|---|---|---|
| **A** — Rendre `StoreAdapter` asynchrone | Réécriture des 12 points d’appel de `persistState`, état de chargement dans chaque composant, modification visuelle | **Rejetée** — viole « préserver `StoreAdapter` » et touche l’interface |
| **B** — Hydratation au démarrage + cache | `hydrate()` ajouté, lectures synchrones servies par le cache, écritures diffusées | **Retenue** |
| **C** — Deux interfaces distinctes | Duplication, deux chemins à maintenir | **Rejetée** — sur-ingénierie |

### 3.3 La solution retenue

L’interface gagne **une seule méthode**, `hydrate()`, et `mode` s’élargit de
`'demo'` à `'demo' | 'connected'`. Tout le reste est identique.

```text
main.tsx
   │
   ├─ await storeAdapter.hydrate()      ← asynchrone, une seule fois
   │      │
   │      ├─ mode démo     → no-op résolue
   │      └─ mode connecté → 3 lectures Supabase en parallèle, mises en cache
   │
   └─ render(<App />)
          │
          └─ StoreContext
                 ├─ loadState()  → synchrone, lit le cache
                 └─ saveState()  → synchrone, diff puis écriture asynchrone
```

**Conséquence assumée :** une écriture peut échouer **après** le retour de
`saveState()`. L’erreur ne peut pas être levée de façon synchrone. Elle passe
par un gestionnaire injecté, `onWriteError`.

### 3.4 Le démarrage refuse de mentir

Si l’hydratation échoue en mode connecté, l’application **ne repli pas
silencieusement sur les données de démonstration**. Elle affiche un écran
d’erreur explicite.

Raison : afficher des créations fictives comme si elles étaient réelles
viole le critère d’acceptation 6 (« aucun comportement ambigu »).

---

## 4. C-09 — Alignement des types

### 4.1 `price` devient nullable

Point 8 du bilan de la vague 3, reporté à la vague 4 puis appliqué.

| Fichier | Changement |
|---|---|
| `src/types/index.ts` | `price: number` → `price: number \| null` |
| `src/utils/logic.ts` | `formatPrice` accepte `null` ; nouvelle constante `PRICE_ON_REQUEST_LABEL` |
| `src/utils/logic.ts` | Tri par prix : les créations sans prix vont en dernier |
| `src/pages/ProductDetailPage.tsx` | `(product.price ?? 0)` |
| `src/context/StoreContext.tsx` | `(product.price ?? 0)` |
| `src/components/admin/AdminProductModal.tsx` | `setPrice(product.price ?? 0)` |

**Comportement :**

| Valeur | Affichage |
|---|---|
| `12500` | `12 500 FCFA` |
| `0` | `0 FCFA` — un prix réellement nul reste un zéro |
| `null` | `Prix sur demande` — **jamais** `0 FCFA` |

**Impact visuel aujourd’hui : nul.** Aucun produit du seed n’a `price: null`.

### 4.2 `StoreState.mode` s’élargit

`'demo'` → `'demo' | 'connected'`. Nécessaire pour que l’interface puisse
afficher le mode effectif.

---

## 5. C-10 — Client centralisé

### 5.1 Arborescence créée

```text
src/data/supabase/
  config.ts                 résolution du mode, lecture des variables
  config.test.ts            7 tests
  client.ts                 LE client unique
  errors.ts                 DataAccessError, traduction des erreurs
  mappers.ts                lignes SQL ↔ types frontend
  mappers.test.ts           24 tests
  repositories/
    catalog.ts              lectures du catalogue
    requests.ts             lectures et écritures des demandes
    settings.ts             lectures et écritures des réglages
```

### 5.2 Critère 1 — un seul client

| Vérification | Résultat |
|---|---|
| `grep -rln "createClient" src/` | **`src/data/supabase/client.ts` uniquement** |

### 5.3 Critère 2 — configuration par variables

`.env.example` réécrit. Les variables Gemini obsolètes sont supprimées.

| Variable | Obligatoire | Nature |
|---|---|---|
| `VITE_SUPABASE_URL` | Non | Publique |
| `VITE_SUPABASE_ANON_KEY` | Non | Publique |

**Les deux absentes → mode démo.** Aucun fichier `.env` n’existe dans le
dépôt ; seule `.env.example` est suivie.

### 5.4 Règle de résolution du mode

```ts
resolveModeFrom(url, anonKey) === 'connected'
  ? // les deux valeurs non vides après trim
  : 'demo'
```

| Situation | Mode |
|---|---|
| Les deux renseignées | `connected` |
| L’une manquante | `demo` |
| L’une vide ou pleine d’espaces | `demo` |

**Il n’existe aucun moyen de basculer manuellement.** C’est volontaire.

### 5.5 Mappers

Le SQL et le TypeScript divergent sur les noms, la forme et les
identifiants. Les mappers sont le **seul endroit** où cette divergence est
résolue.

| Divergence | Traitement |
|---|---|
| `price_cfa` / `price` | Renommage |
| `category_id` uuid / `categoryId` code | Jointure `categories(code)`, repli sur `accessoires` |
| `media` table / `images: string[]` | `mapMediaToImagePaths` — principale d’abord, tri, dédoublonnage |
| `public_token` / `reference` | Renommage |
| `kind` / `type` | Renommage |
| `contact_note` / `notes` | Renommage |
| `personalization` jsonb / `customDetails` | Recopié tel quel ; `{}` devient `undefined` |
| `financial` jsonb / `FinancialRecord` | Validé champ par champ, repli sur défaut sûr |
| Colonnes nullable / chaînes obligatoires | `?? ''` |

**Règle appliquée partout :** une valeur absente ou de mauvais type retombe
sur un défaut sûr. Elle ne fait jamais planter l’interface.

---

## 6. C-11 — Adaptateur connecté et mode démo

### 6.1 Fichiers

| Fichier | Rôle |
|---|---|
| `src/services/storageAdapter.ts` | Interface, adaptateur démo, fabrique `createStoreAdapter()` |
| `src/services/connectedAdapter.ts` | Adaptateur connecté |
| `src/main.tsx` | Séquence de démarrage avec hydratation et écran d’erreur |

### 6.2 La fabrique

```ts
export function createStoreAdapter(options?): StoreAdapter {
  return resolveDataMode() === 'connected'
    ? new ConnectedAdapter(options)
    : new LocalDemoAdapter();
}
```

Le mode démo est **inchangé** : même code, même `localStorage`, mêmes clés.
Aucune régression possible sur le chemin existant.

### 6.3 Critère 5 — indicateur visible

Le pied de page affiche désormais le mode effectif :

| Mode | Texte |
|---|---|
| `connected` | « Données en direct depuis la base de l’atelier. » |
| `demo` | « Mode démonstration — données fictives, sauvegarde locale. » |

Le texte était auparavant **codé en dur** sur « mode démonstration », même
lorsque l’application aurait été connectée.

### 6.4 Le panier reste local

`saveCart` écrit dans `localStorage`, dans les deux modes.

Raison : un panier n’est pas une donnée métier tant qu’il n’a pas abouti à une
demande. La table `carts` existe en base mais n’est pas exploitée — voir le
point ouvert 4.

---

## 7. Audit de sécurité

| # | Règle | Vérification | Résultat |
|---|---|---|---|
| 1 | Aucune clé `service_role` côté client | `grep -rn "service_role" src/` | **OK** — 3 occurrences, toutes dans des commentaires d’avertissement |
| 2 | Clés publiques uniquement | Revue de `client.ts` | **OK** — `anonKey` seul |
| 3 | Aucun secret commité | `git ls-files \| grep .env` | **OK** — aucune |
| 4 | `.gitignore` couvre `.env` | Lecture | **OK** — `.env*` avec exception `.env.example` |
| 5 | Un seul `createClient` | `grep -rln` | **OK** |
| 6 | Aucune URL Supabase en dur | `grep -rn "supabase.co" src/` | **OK** — une seule, factice, dans un test |

---

## 8. Vérifications exécutées

| Vérification | Méthode | Résultat |
|---|---|---|
| Typecheck | `tsc --noEmit` | **exit 0** |
| Tests unitaires | `tsx --test` | **51/51** — 31 nouveaux |
| Build | `vite build` | **OK** |
| Chaîne complète | `npm run verify` | **Vert** |
| Synchronisation du seed | `npm run seed:settings -- --check` | **Synchronisé** |
| Audit sécurité | 6 contrôles | **6/6 OK** |

### Répartition des tests

| Fichier | Tests | Couvre |
|---|---:|---|
| `src/utils/logic.test.ts` | 10 | Logique métier, prix, tri |
| `src/utils/sizeGuide.test.ts` | 4 | Guide des tailles |
| `src/utils/adminAuth.test.ts` | 2 | Authentification démo |
| `src/data/settingsKeys.test.ts` | 8 | Clés de réglage, aller-retour |
| `src/data/supabase/config.test.ts` | 7 | Résolution du mode |
| `src/data/supabase/mappers.test.ts` | 20 | Conversion SQL ↔ TypeScript |

---

## 9. Ce qui n’a PAS été vérifié

| Non vérifié | Raison |
|---|---|
| **Parcours lecture réel** | Aucun projet Supabase disponible |
| **Parcours écriture réel** | Idem |
| **Gestion d’erreurs en conditions réelles** | Idem |
| **RLS avec de vrais rôles** | Idem |
| **Rendu de l’écran d’erreur de démarrage** | Aucun navigateur |
| **Rendu de l’indicateur de mode** | Idem |

> **Les critères d’acceptation 7, 8 et 9 ne peuvent pas être satisfaits dans
> cet environnement.** Ils le seront à l’application des migrations et à la
> connexion d’un projet.

---

## 10. Points ouverts

### Point 1 — 🔴 BLOQUANT : la RLS refuse les demandes des visiteurs

**Le point.** La politique `requests_insert_own` (migration `0002`) exige :

```sql
with check (owner_id = auth.uid())
```

Un visiteur **non authentifié** ne peut donc pas créer de demande — alors que
le formulaire « sur mesure » est précisément conçu pour les visiteurs.

**Conséquence.** En mode connecté, **le formulaire de demande échouera**.

**Options :**

| Option | Effet | Recommandation |
|---|---|---|
| **A** — Politique autorisant `owner_id is null` | Le plus simple ; ouvre le formulaire au spam | À combiner avec un rate limiting |
| **B** — Authentification obligatoire avant envoi | Ferme le spam ; ajoute une friction | Si Vina veut un espace cliente |
| **C** — Edge Function avec `service_role` | Le plus sûr ; demande un déploiement serveur | Le plus robuste à terme |

**Ma recommandation : A**, avec un honeypot et une limitation de débit.
Le formulaire est le seul point d’entrée commercial du site ; l’exiger
authentifié ferait fuir les clientes.

### Point 2 — 🟠 Bundle : +228 Ko

| Avant vague 4 | Après vague 4 | Évolution |
|---|---|---|
| 653 Ko (gzip 195 Ko) | 882 Ko (gzip 255 Ko) | **+228 Ko** (+35 %) |

**Cause.** `ConnectedAdapter` est importé statiquement par
`storageAdapter.ts`, donc `@supabase/supabase-js` entre dans le bundle même
en mode démo.

**Solution.** Import dynamique de `ConnectedAdapter`, avec une séquence de
démarrage asynchrone. Cela touche `main.tsx` et la fabrique.

**Recommandation :** traiter en **C-14 (vague 5)**, qui porte explicitement
sur la performance. Le faire maintenant mélangerait deux préoccupations.

### Point 3 — 🟠 Les modifications de catalogue ne sont pas écrites

**Le point.** L’administration permet de créer et modifier des créations. En
mode connecté, ces changements **restent dans la mémoire du navigateur** et
sont perdus au rechargement.

**Cause.** `repositories/catalog.ts` ne propose que des lectures.

**Ce qui est fait.** `ConnectedAdapter.diffProducts()` **signale explicitement**
la perte via `onWriteError` plutôt que de la taire.

**Recommandation :** implémenter `upsertCreation()` avant la mise en service.

### Point 4 — 🟡 La table `carts` n’est pas exploitée

Le panier reste dans `localStorage` dans les deux modes. La table existe en
base avec ses politiques RLS, mais aucun code ne l’utilise.

**Recommandation :** laisser ainsi tant que le panier ne devient pas une
donnée partagée entre appareils.

### Point 5 — 🟡 La table `categories` n’est pas lue

`deriveCategories()` reconstruit la liste des catégories à partir des
produits. Les noms affichés sont des **libellés de secours** codés en dur.

**Cause.** `categories.code` n’est renseigné pour aucune ligne — le point 7
du bilan de la vague 3 reste ouvert (Q-101, taxonomie).

**Recommandation :** lire `categories` réellement une fois Q-101 tranché.

---

## 11. Statut de validation

| Élément | État |
|---|---|
| Plan | **Exécuté** |
| C-09 — types | **Fait** |
| C-10 — client | **Fait** |
| C-11 — adaptateur | **Fait — lacune déclarée (point 3)** |
| Critères 1 à 6 | **Satisfaits** |
| Critères 7 à 9 | **Non vérifiables ici** |
| Audit sécurité | **6/6** |
| Tests | **51/51** |
| **Points bloquants** | **2** — points 1 et 3 |
| **Passage à la vague 5** | **Non autorisé** |
