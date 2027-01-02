# Vague 3 — Modèle de données métier

**Version :** 2.0 — bilan exhaustif
**Date :** 26 décembre 2026 (UTC)
**Statut :** **Périmètre couvert — 13 points attendent une décision**
**Chantier :** C-08
**Décision :** [ADR-001](../decisions/ADR-001-modele-donnees-metier.md) — **ACCEPTÉE**

---

## 1. Ce que dit le périmètre

Le plan de vague 3 (`docs/consolidation/vagues/vague-03-modele-donnees.md`, §2 et §6)
fixe neuf travaux. Voici leur état **vérifié**, pas déclaré.

| # | Travail demandé | État | Où |
|---|---|---|---|
| 1 | Cartographie des entités métier et relations | **Fait** | §4 |
| 2 | Comparaison TypeScript ↔ SQL, champ par champ | **Fait — 66 champs** | §5 |
| 3 | Identifier les entités absentes d’un côté | **Fait** | §5.7 |
| 4 | Résolution des divergences au cas par cas | **Fait — 15 divergences** | §6 |
| 5 | Conception des migrations (`0003`, `0004`, `0005`) | **Fait — 3 migrations** | §7 |
| 6 | Clés étrangères et cardinalités | **Fait** | §4.2 |
| 7 | Contraintes `check`, `unique`, `not null` | **Fait — inventaire** | §8 |
| 8 | Machine à états et transitions autorisées | **Fait** | §9 |
| 9 | Modélisation financière et droits d’accès | **Fait** | §10 |
| 10 | Revue des 30 politiques RLS + politiques manquantes | **Fait — 3 défauts trouvés** | §11 |

> **La version 1.0 de ce document sous-estimait le périmètre.** Elle avait
> manqué trois défauts de droits d’accès et quatre types frontend. Ils sont
> corrigés dans cette version. Voir §3.

---

## 2. Défaut bloquant connu — résolu

**`supabase/seed.sql` ne peut pas s’exécuter.** Il insère
`categories.is_illustrative`, colonne absente de `0001_init.sql`.

**Résolution :** `0003` §1 crée cette colonne. Le seed devient exécutable
**sans modification**.

---

## 3. Ce que la réexamination a fait découvrir

La première passe avait produit `0003` et `0004`. En reprenant le périmètre
au complet, **trois défauts supplémentaires** sont apparus — tous dans le
domaine des droits d’accès, que la première passe avait traité trop vite.

| # | Défaut | Gravité | Corrigé par |
|---|---|---|---|
| **A** | `request_items` **n’a aucune politique d’écriture**. Un manager ne peut ni créer, ni modifier, ni supprimer une ligne de demande. | **Élevée** | `0005` §1 |
| **B** | `requests.internal_notes` et `requests.financial` sont **lisibles par la cliente**. La politique `requests_select_own` donne accès à la ligne entière. | **Élevée** | `0005` §2 |
| **C** | **Aucun mécanisme ne crée de ligne dans `profiles`.** `current_role_name()` retombe toujours sur `'visitor'` : les rôles `manager` et `admin` sont inatteignables, et **toutes les politiques qui en dépendent sont du code mort**. | **Élevée** | `0005` §3 |

### Le défaut B en détail

```sql
-- 0002_rls.sql, politique existante
create policy requests_select_own on requests
  for select using (owner_id = auth.uid());
```

La RLS agit sur les **lignes**, pas sur les **colonnes**. Cette politique
autorise la cliente à lire sa demande **dans son intégralité** — y compris
`internal_notes` (les remarques de Vina) et `financial` (le prix convenu,
l’acompte reçu, le statut de paiement).

Ces deux colonnes ont été ajoutées par `0003`. **Le défaut est donc né de la
vague 3 elle-même**, et non du schéma initial.

---

## 4. Cartographie des entités

### 4.1 Entités et relations

```text
categories 1 ──< n creations 1 ──< n variants
                     │
                     └────< n media

carts 1 ──< n cart_items >── n creations
  │
  └──── 1 ──< n requests 1 ──< n request_items >── n creations
                    │                        │
                    └──── owner_id           └──── variant_id
                          (auth.users)

profiles  >── auth.users
settings   (clé / valeur)
audit_events >── profiles
```

### 4.2 Cardinalités et contraintes

| Relation | Cardinalité | `not null` | Suppression |
|---|---|---|---|
| `creations.category_id` → `categories.id` | n:1 | oui | **restrictive** |
| `variants.creation_id` → `creations.id` | n:1 | oui | cascade |
| `media.creation_id` → `creations.id` | n:1 | non | cascade |
| `cart_items.cart_id` → `carts.id` | n:1 | oui | cascade |
| `cart_items.creation_id` → `creations.id` | n:1 | oui | restrictive |
| `requests.cart_id` → `carts.id` | n:1 | non | restrictive |
| `request_items.request_id` → `requests.id` | n:1 | oui | cascade |
| `request_items.creation_id` → `creations.id` | n:1 | non | restrictive |
| `profiles.id` → `auth.users.id` | 1:1 | oui | cascade |

**14 clés étrangères** au total.

---

## 5. Correspondance TypeScript ↔ SQL

Correspondance **calculée par script** à partir de `src/types/index.ts` et du
schéma (`0001` + `0003`). Pas écrite de mémoire.

### 5.1 `Product` → `creations` — 21 champs, tous couverts

| Frontend | SQL | Note |
|---|---|---|
| `id` `slug` `name` `description` | idem | — |
| `categoryId` | `category_id` | **Exception n°1** — `categories.code` ajouté en 0003 |
| `shortDescription` | `short_description` | Ajouté en 0003 |
| `price` | `price_cfa` | **Exception n°2** — nullable des deux côtés |
| `priceNote` | `price_note` | Ajouté en 0003 |
| `availability` | `availability` | Enum 3 valeurs, ajouté en 0003 |
| `publicationStatus` | `publication_status` | Enum 2 valeurs, ajouté en 0003 |
| `featured` | `featured` | Ajouté en 0003 |
| `images` | relation `media` | **Exception n°3** — table conservée |
| `isDemoMedia` | `is_illustrative` | Déjà présent en 0001 |
| `variants` | relation `variants` | — |
| `dimensions` `materials` `careInstructions` `leadTime` | idem en snake_case | Ajoutés en 0003 |
| `customizable` | `customizable` | Ajouté en 0003 |
| `createdAt` `updatedAt` | `created_at` `updated_at` | — |

### 5.2 `AtelierRequest` → `requests` — 15 champs + 1 objet imbriqué

| Frontend | SQL | Note |
|---|---|---|
| `id` | `id` | — |
| `reference` | `public_token` | **Exception n°4** — identifiant opaque conservé |
| `type` | `kind` | Enum remplacé en 0004 |
| `status` | `status` | Enum remplacé en 0004 |
| `customerName` `customerPhone` `customerEmail` `city` | idem en snake_case | Ajoutés en 0003 |
| `notes` | `contact_note` | Déjà présent en 0001 |
| `items` | relation `request_items` | — |
| `customDetails` (9 champs) | `personalization` jsonb | Déjà présent en 0001 |
| `internalNotes` | `internal_notes` | Ajouté en 0003 — **protégé en 0005 §2** |
| `financial` | `financial` jsonb | Ajouté en 0003 — **protégé en 0005 §2** |
| `createdAt` `updatedAt` | `created_at` `updated_at` | — |
| `isDemoSeed` | `is_illustrative` | Ajouté en 0003 |

Conservés côté SQL sans équivalent frontend : `idempotency_key`,
`photo_consent`, `cart_id`, `owner_id`.

### 5.3 `ProductVariant` → `variants` — 4 champs, tous couverts

`id`, `label`, `colorHex` → `color_hex` (0003), `priceDelta` →
`price_delta_cfa`.

### 5.4 `Category` → `categories` — 3 champs

`id` (uuid), `name`, `description`. Le `CategoryId` frontend
(`'tops' | 'chapeaux' | 'sacs' | 'accessoires'`) correspond à
`categories.code`, ajouté en 0003.

### 5.5 `RequestLineItem` → `request_items` — 5 champs, tous couverts

`productId` → `creation_id`, `productName` → `creation_name_snapshot`,
`variantLabel` → `variant_label_snapshot`, `quantity`, `unitPrice` →
`price_cfa_snapshot`.

### 5.6 `FinancialRecord` → `requests.financial` — 4 champs

| Frontend | Dans le jsonb |
|---|---|
| `agreedPrice: number \| null` | `agreedPrice` |
| `depositReceived: number` | `depositReceived` |
| `paymentStatus: PaymentStatus` | `paymentStatus` |
| `notes: string` | `notes` |

**Aucune validation de structure côté base.** Voir §10.

### 5.7 `ShopSettings` → `settings` — 12 champs, clés non documentées

| Frontend | Clé `settings` attendue |
|---|---|
| `brandName` | `brand.name` |
| `artisanName` | `brand.artisan` |
| `currencyCode` | `currency.code` |
| `currencyLabel` | `currency.label` |
| `whatsappPhone` | `whatsapp.phone` |
| `whatsappDisplay` | `whatsapp.display` |
| `instagramHandle` | `social.instagram` |
| `locationLabel` | `location.label` |
| `deliveryZones` | `delivery.zones` |
| `depositNotice` | `notice.deposit` |
| `leadTimeNotice` | `notice.leadTime` |
| `isConfiguredForProduction` | `deployment.productionReady` |

> **Ces douze clés sont une PROPOSITION, pas un état du dépôt.** Le seed
> actuel n’insère que quatre clés (`site.name`, `site.currency`,
> `site.locale`, `demo.mode`) qui **ne correspondent à aucune** des douze
> ci-dessus. Voir le point 12 en §13.

### 5.8 Types sans équivalent SQL — assumé

| Type | Raison |
|---|---|
| `StoreState` (6 champs) | Agrégat client : produits, demandes, réglages, catégories, mode, horodatage. Recomposé côté frontend, jamais stocké tel quel. |
| `AppRoute` | Navigation par hash. Aucune donnée persistée. |
| `ProductSort` | Paramètre de tri. |
| `ProductFilterOptions` | Paramètres de filtrage. |
| `CategoryId` `AvailabilityStatus` `ProductPublicationStatus` `RequestType` `OrderStatus` `PaymentStatus` | Énumérations TypeScript. Leurs équivalents SQL sont des types `enum` ou des colonnes. |

### 5.9 Écart réel — `CartItem` → `cart_items`

| Frontend | SQL | État |
|---|---|---|
| `key` | `id` | — |
| `productId` | `creation_id` | — |
| `variantId` | `variant_id` | — |
| `unitPrice` | `price_cfa_snapshot` | — |
| `quantity` | `quantity` | — |
| **`productName`** | **absent** | **Écart** |
| **`image`** | **absent** | **Écart** |
| **`variantLabel`** | **absent** | **Écart** |

`request_items` porte déjà des instantanés (`creation_name_snapshot`,
`variant_label_snapshot`) ; `cart_items` n’en a pas. Le frontend met ces trois
valeurs en cache pour éviter une jointure à chaque rendu du panier.

---

## 6. Divergences résolues — 15

| # | Divergence | Résolution | Où |
|---|---|---|---|
| 1 | Attributs produit absents du SQL | 8 colonnes ajoutées | 0003 §3 |
| 2 | Disponibilité booléenne vs 3 états | Enum `availability_status` | 0003 §2 |
| 3 | Publication booléenne vs 2 états | Enum `publication_status` | 0003 §2 |
| 4 | Statuts de demande : 5 vs 6 | Enum recréé | 0004 §2 |
| 5 | Type de demande : `order`/`personalization` vs `selection`/`personnalisee` | Enum recréé | 0004 §2 |
| 6 | Coordonnées client pauvres | 4 colonnes ajoutées | 0003 §7 |
| 7 | Notes internes absentes | `internal_notes` ajouté | 0003 §7 |
| 8 | Finances absentes | `financial jsonb` ajouté | 0003 §7 |
| 9 | Couleur de variante absente | `color_hex` ajouté | 0003 §6 |
| 10 | Identifiant de catégorie | `categories.code` ajouté | 0003 §1 |
| 11 | `seed.sql` inexécutable | Colonne créée | 0003 §1 |
| 12 | Politique RLS cassée par 0004 | Politique recréée | 0004 §4 |
| 13 | **`request_items` sans écriture** | **3 politiques ajoutées** | **0005 §1** |
| 14 | **Notes internes et finances exposées** | **Privilèges colonne révoqués** | **0005 §2** |
| 15 | **Aucun profil ne peut être créé** | **Déclencheur ajouté** | **0005 §3** |

Les divergences 12 à 15 **n’étaient pas dans le plan initial**.

---

## 7. Migrations écrites

### 7.1 `0003_align_frontend_model.sql` — 14 instructions — ADDITIVE

| § | Contenu |
|---|---|
| 1 | `categories.code`, `categories.is_illustrative` |
| 2 | Enums `availability_status`, `publication_status` |
| 3 | 10 colonnes sur `creations` |
| 4 | Remplissage des enums depuis les booléens |
| 5 | Passage en `not null` + contrainte de cohérence |
| 6 | `variants.color_hex` |
| 7 | 7 colonnes sur `requests` |
| 8 | 2 index |

Aucune colonne supprimée, aucune valeur modifiée hors remplissage documenté.

### 7.2 `0004_replace_request_enums.sql` — 9 instructions — NON ADDITIVE

| § | Contenu |
|---|---|
| 1 | Renommage des types existants en `*_old` |
| 2 | Création des nouveaux enums (2 valeurs / 6 valeurs) |
| 3 | Conversion des colonnes `kind` et `status` |
| 4 | Correction de la politique RLS |
| 5 | Suppression des anciens types |

> ### ⚠️ Ne peut pas s’exécuter dans une transaction
>
> PostgreSQL interdit `create type ... as enum` à l’intérieur d’un bloc
> transactionnel.
>
> **Correct :** `psql -f supabase/migrations/0004_replace_request_enums.sql`
>
> **Incorrect :** `psql -1`, `--single-transaction`, ou tout runner
> enveloppant la migration dans une transaction implicite.
>
> **Fenêtre de maintenance et sauvegarde préalable obligatoires.**

### 7.3 `0005_rls_hardening.sql` — 7 instructions — DROITS

| § | Contenu |
|---|---|
| 1 | 3 politiques d’écriture sur `request_items` |
| 2 | Révocation des colonnes `internal_notes` et `financial` |
| 3 | Déclencheur `handle_new_user()` sur `auth.users` |
| 4 | Requêtes de contrôle post-application |

**Conséquence de §2 :** `select *` sur `requests` échouera pour le rôle
`authenticated`. Les requêtes doivent nommer explicitement les colonnes.
Comportement voulu.

**Ordre d’application :** `0003` → `0004` → `0005`.
`0005` §2 révoque des colonnes créées par `0003` ; l’ordre est donc imposé.

---

### 7.4 `0006_cart_items_snapshots.sql` — 8 instructions — POINT 3, OPTION A

| § | Contenu |
|---|---|
| 1 | 3 colonnes ajoutées, nullable |
| 2 | Remplissage depuis `creations`, `variants`, `media` |
| 3 | `creation_name_snapshot` passé en `not null` |
| 4 | Requête de contrôle |

Aligné sur `request_items`, qui porte déjà `creation_name_snapshot` et
`variant_label_snapshot`. Les deux autres colonnes restent **nullables** : une
création peut n’avoir ni variante ni média.

### 7.5 `0007_request_constraints.sql` — 4 instructions — POINTS 4 ET 5

| § | Contenu |
|---|---|
| 1 | Politique `requests_update_own` recréée avec `with check` sur la valeur cible |
| 2 | Contrainte `requests_financial_structure` sur le jsonb |
| 3 | Requêtes de contrôle |

**Résidu assumé sur le point 4 :** la cliente peut repasser de
`en_discussion` à `nouvelle` — une régression d’un état. Le corriger
exigerait un déclencheur pour comparer l’ancienne et la nouvelle valeur.
Disproportionné : aucun état terminal n’est atteignable par cette voie, et la
cliente n’agit que sur sa propre demande.

**Détail de la contrainte financière :** l’opérateur `?&` exige que les quatre
clés soient **présentes** dès qu’une donnée existe. Sans lui, `jsonb_typeof`
renverrait `NULL` sur une clé absente — et un `CHECK` passe sur `NULL`. La
contrainte serait contournable par simple omission.

### 7.6 Ordre d’application

| # | Migration | Nature | Risque |
|---|---|---|---|
| 1 | `0003` | Additive | Nul |
| 2 | `0004` | Recrée deux types | **Élevé** — hors transaction |
| 3 | `0005` | Droits | Moyen — modifie l’authentification |
| 4 | `0006` | Additive + remplissage | Faible |
| 5 | `0007` | Contraintes + politique | Faible |

**L’ordre est imposé par les dépendances**, pas choisi :
`0005` §2 révoque des colonnes créées par `0003` ; `0007` §1 recrée une
politique créée par `0002` et corrigée par `0004` ; `0007` §2 contraint une
colonne créée par `0003`.

---

## 8. Inventaire des contraintes

| Migration | `check` | `unique` | `not null` | `primary key` | `references` |
|---|---:|---:|---:|---:|---:|
| `0001_init.sql` | 9 | 7 | 56 | 11 | 14 |
| `0002_rls.sql` | 13 * | 0 | 0 | 0 | 0 |
| `0003_align_frontend_model.sql` | 1 | 1 | 7 | 0 | 0 |
| `0004_replace_request_enums.sql` | 0 | 0 | 0 | 0 | 0 |
| `0005_rls_hardening.sql` | 0 | 0 | 0 | 0 | 0 |
| **Total** | **23** | **8** | **63** | **11** | **14** |

\* Les 13 `check` de `0002` sont des clauses `with check` de politiques RLS,
**pas** des contraintes de table. Le total réel de contraintes `CHECK` est de
**10**.

### Contrainte ajoutée en 0003

```sql
check ((publication_status = 'publie') = is_published)
```

Les booléens `is_published` / `is_available` sont **conservés** parce que
quatre politiques RLS de `0002` s’appuient sur `is_published`. Mais deux
sources de vérité ne doivent pas diverger : la contrainte rend la divergence
**impossible** sur la publication, dont la correspondance est exacte.

Aucune contrainte équivalente sur la disponibilité — la correspondance n’est
pas exacte et imposer une règle reviendrait à deviner une décision métier.

### Ce qui n’est PAS contraint

| Élément | Conséquence |
|---|---|
| `requests.financial` (jsonb) | Aucune validation de clés, de types, ni de cohérence arithmétique |
| Transitions de `requests.status` | La base accepte n’importe quelle transition |
| `categories.code` | Nullable, unique — mais aucune valeur par défaut |
| `creations.category_id` | Sans cascade : une catégorie portant des créations ne peut pas être supprimée |

---

## 9. Machine à états des demandes

### 9.1 États

| État | Sens | Terminal |
|---|---|---|
| `nouvelle` | Demande reçue, non traitée | Non |
| `en_discussion` | Échange en cours avec la cliente | Non |
| `confirmee` | Accord sur la création | Non |
| `en_cours` | Fabrication | Non |
| `terminee` | Livrée | **Oui** |
| `annulee` | Abandonnée | **Oui** |

### 9.2 Transitions autorisées

```text
nouvelle ──> en_discussion ──> confirmee ──> en_cours ──> terminee
    │              │               │            │
    └──────────────┴───────────────┴────────────┴──> annulee
```

| De | Vers | Acteur |
|---|---|---|
| `nouvelle` | `en_discussion`, `annulee` | manager ; cliente pour `annulee` |
| `en_discussion` | `confirmee`, `annulee` | manager ; cliente pour `annulee` |
| `confirmee` | `en_cours`, `annulee` | manager |
| `en_cours` | `terminee`, `annulee` | manager |
| `terminee` | — | aucun |
| `annulee` | — | aucun |

### 9.3 Écart entre la machine à états et les politiques RLS

La politique `requests_update_own` autorise la cliente à modifier sa demande
**tant que** le statut est `nouvelle` ou `en_discussion`. Elle ne contraint
**pas** la valeur cible : la cliente peut techniquement passer sa demande de
`nouvelle` à `terminee`.

Ce n’est pas une faille de sécurité — la cliente n’agit que sur ses propres
demandes — mais ce n’est pas non plus la machine à états de §9.2.

---

## 10. Modélisation financière

### 10.1 Structure cible

`requests.financial` est un `jsonb` portant la structure de
`FinancialRecord` :

| Champ | Type | Contrainte métier |
|---|---|---|
| `agreedPrice` | `number \| null` | null tant que le prix n’est pas convenu |
| `depositReceived` | `number` | ≥ 0 |
| `paymentStatus` | `'non_paye' \| 'acompte_recu' \| 'solde'` | une des trois valeurs |
| `notes` | `string` | libre |

**Contrainte métier non vérifiée :** `depositReceived ≤ agreedPrice`.

### 10.2 Droits d’accès

| Rôle | Lecture | Écriture |
|---|---|---|
| Visiteur | non | non |
| Cliente (propriétaire) | **non** — révoqué en 0005 §2 | non |
| Manager | oui | oui |
| Admin | oui | oui |
| `service_role` | oui | oui |

---

## 11. Politiques RLS

### 11.1 État après les migrations

| Mesure | Avant | Après |
|---|---:|---:|
| Tables avec RLS active | 11 | 11 |
| Politiques | 30 | **33** |
| Politiques cassées | 1 | **0** |
| Tables sans écriture possible | 1 | **0** |
| Colonnes sensibles exposées | 2 | **0** |
| Mécanisme de création de profil | absent | **présent** |

### 11.2 Matrice

| Table | Politiques | Lecture publique | Écriture |
|---|---|---|---|
| `profiles` | 3 | non | propriétaire, manager |
| `categories` | 2 | **oui** | manager |
| `creations` | 2 | **oui** | manager |
| `variants` | 2 | **oui** | manager |
| `media` | 2 | **oui** | manager |
| `carts` | 4 | non | propriétaire, manager |
| `cart_items` | 5 | non | propriétaire, manager |
| `requests` | 5 | non | propriétaire (conditionnel), manager |
| `request_items` | **5** | non | **manager** |
| `settings` | 1 | non | **admin seul** |
| `audit_events` | 2 | admin seul | serveur seul |

### 11.3 Vérification des valeurs littérales

Les seules valeurs d’énumération présentes dans `0002_rls.sql` sont :

| Valeur | Nature | Impact |
|---|---|---|
| `'admin'` `'manager'` `'visitor'` | `role_name` | **non touché** |
| `'draft'` `'submitted'` | `request_status` | **cassé, corrigé en 0004 §4** |

---

## 12. Vérifications exécutées

| Vérification | Méthode | Résultat |
|---|---|---|
| Syntaxe des 6 fichiers SQL | `pglast` v8.9 — parseur officiel PostgreSQL | **6/6 sans erreur** |
| Colonnes référencées | Script comparant chaque référence au schéma `0001` + `0003` | **Aucune colonne inexistante** |
| Valeurs d’enum orphelines | `git grep` sur tout le dépôt | **Aucune hors `0001`/`0002`** |
| Politiques RLS | Revue des 30 politiques, table par table | **3 défauts trouvés** |
| Correspondance TS ↔ SQL | Script sur `src/types/index.ts` | **66 champs, 3 écarts** |
| Inventaire des contraintes | Script sur les 5 migrations | **10 `check`, 8 `unique`, 63 `not null`** |
| Build frontend | `npm run verify` | **Vert** — 14/14 tests |

### Ce qui n’a PAS été vérifié

| Non vérifié | Raison |
|---|---|
| **Exécution réelle des migrations** | Aucun serveur PostgreSQL disponible |
| Comportement de la contrainte `check` | Idem |
| Résultat du `using case` sur des données réelles | Idem |
| Politiques RLS avec de vrais rôles | Idem |
| Effet du `revoke` colonne sur le client | Idem |
| Déclencheur `handle_new_user` | Idem |

> **Aucune migration n’a été appliquée.** Les vérifications portent sur la
> **syntaxe** et la **cohérence des références**, pas sur l’exécution.

---

## 13. Points attendant une décision

Treize points. Pour chacun : **le point**, **ce qui bloque**, **ma
recommandation**, et **les autres choix**.

---

### Point 1 — Appliquer les migrations

**Le point.** Trois migrations sont écrites et vérifiées, mais aucune n’a été
exécutée.

**Ce qui bloque.** Aucun serveur PostgreSQL dans l’environnement de travail.
`0004` exige une fenêtre de maintenance et une sauvegarde. `0005` §3 modifie
le comportement d’authentification.

**Ma recommandation :** **appliquer dans l’ordre `0003` → `0004` → `0005`,
avec une sauvegarde avant `0004`.**

Pourquoi :
- `0003` est **additive** — elle ne peut rien casser. L’appliquer d’abord
  apporte immédiatement la correction de `seed.sql` et les 19 colonnes.
- `0004` est la seule **destructive** — elle recrée deux types. Elle doit
  passer hors transaction, dans une fenêtre où personne n’écrit.
- `0005` dépend de `0003` (elle révoque des colonnes que `0003` crée).
  L’ordre est imposé, pas choisi.

**Autres choix :**
- Appliquer `0003` seule maintenant, et reporter `0004`/`0005` — débloque
  partiellement sans risque.
- Tout reporter — cohérent si la vague 4 n’est pas engagée.

---

### Point 2 — Remplissage `is_available = false → 'sur_commande'`

**Le point.** `0003` §4 convertit un booléen en enum à trois valeurs. Une
ligne `is_available = false` devient `'sur_commande'`.

**Ce qui bloque.** La valeur `'limite'` **n’est pas représentable** depuis un
booléen. Le choix de `'sur_commande'` est une hypothèse, pas une règle métier
établie.

**Ma recommandation :** **accepter le remplissage tel quel, et prévoir la
suppression des booléens en vague 4.**

Pourquoi :
- Les seules lignes concernées sont les **3 créations de démonstration** du
  seed. Il n’y a **aucune donnée de production**.
- Le seed sera remplacé par le contenu réel de Vina. Le remplissage n’a donc
  **aucune conséquence durable**.
- Le vrai problème est la **double source de vérité** (booléen + enum). Il se
  résout en supprimant les booléens quand le client Supabase sera réécrit —
  c’est-à-dire en vague 4, pas maintenant.

**Autres choix :**
- Remplir tout en `'disponible'` et laisser Vina corriger — plus simple, mais
  affiche à tort des pièces indisponibles comme disponibles.
- Rendre `availability` nullable et laisser `null` — honnête, mais ajoute un
  état à gérer dans toute l’UI.

---

### Point 3 — `CartItem` : trois champs sans colonne

**Le point.** Le frontend met `productName`, `image` et `variantLabel` en
cache dans `CartItem`. `cart_items` n’a aucune colonne correspondante.

**Ce qui bloque.** Deux conceptions possibles, et elles n’ont pas le même coût.

**Ma recommandation :** **Option A — ajouter les trois instantanés à
`cart_items`.**

Pourquoi :
- `request_items` **fait déjà exactement cela** (`creation_name_snapshot`,
  `variant_label_snapshot`). L’ajout rend le schéma **cohérent avec lui-même**.
- Le panier est un **chemin chaud** : rendu à chaque modification, à chaque
  ouverture. Une jointure vers `creations` puis `media` à chaque rendu est un
  coût évitable.
- La dénormalisation est **déjà un motif assumé** de ce schéma
  (`price_cfa_snapshot` existe pour la même raison).

**Autres choix :**
- **Option B — jointure au rendu.** Normalisé, mais coûte une requête
  supplémentaire par affichage du panier, et dépend de la table `media`.
- **Option C — ne rien faire.** Le frontend continue de mettre en cache en
  mémoire. Fonctionne tant que le panier n’est pas persisté côté serveur —
  mais `carts` et `cart_items` existent précisément pour ça.

---

### Point 4 — Machine à états non contrainte en base

**Le point.** La politique `requests_update_own` laisse la cliente passer sa
demande de `nouvelle` à `terminee` en une opération.

**Ce qui bloque.** La machine à états de §9.2 est **documentée** mais **non
imposée**.

**Ma recommandation :** **Option A — ajouter un `with check` sur la valeur
cible, limité à la politique de la cliente.**

Pourquoi :
- Une condition de plus dans une politique existante. **Aucun nouveau
  mécanisme**, aucun déclencheur.
- Le rôle `manager` reste **volontairement non contraint** : Vina est la
  propriétaire, elle peut corriger une erreur de statut. C’est une décision
  assumée, pas un oubli.
- Empêche un client futur — ou un bug — de sauter des états.

**Autres choix :**
- **Option B — contraindre côté application seul.** Plus simple, mais la base
  reste permissive et la règle n’existe que dans un seul des deux clients
  possibles.
- **Option C — déclencheur de validation.** Le plus robuste, mais c’est un
  mécanisme de plus pour un besoin qu’une condition couvre.

---

### Point 5 — `financial` jsonb non validé

**Le point.** Rien n’empêche `depositReceived > agreedPrice`, ni une clé
mal orthographiée, ni un `paymentStatus` hors des trois valeurs.

**Ce qui bloque.** Un `jsonb` ne valide rien par défaut.

**Ma recommandation :** **Option B — ajouter une contrainte `CHECK` sur la
structure, y compris la cohérence arithmétique.**

Pourquoi :
- Les deux valeurs sont **dans le même jsonb** : la contrainte
  `depositReceived ≤ agreedPrice` est exprimable directement, sans table
  supplémentaire.
- Attrape les fautes de frappe et les mauvais types **au moment de
  l’écriture**, pas à l’affichage.
- **Une seule contrainte**, pas de table, pas de déclencheur.

**Autres choix :**
- **Option A — rester en jsonb non validé.** Le plus simple. La cohérence
  relève alors entièrement de l’application.
- **Option C — table `request_financials` dédiée.** La plus robuste, mais la
  relation est **1:1** avec `requests` : une table séparée n’apporte rien
  qu’une contrainte ne couvre pas déjà. C’est de la sur-ingénierie.

---

### Point 6 — `creations.category_id` sans cascade

**Le point.** Une catégorie portant des créations ne peut pas être supprimée.

**Ce qui bloque.** Rien. C’est le comportement **restrictif** par défaut de
PostgreSQL.

**Ma recommandation :** **ne rien changer, et documenter le comportement dans
l’interface d’administration.**

Pourquoi :
- Supprimer une catégorie ne devrait **jamais** entraîner la suppression
  silencieuse des créations qu’elle porte. Le rejet est le comportement sûr.
- `on delete cascade` ici serait **dangereux** : un clic de trop efface du
  catalogue.
- Il suffit que l’administration affiche un message explicite.

**Autres choix :**
- `on delete set null` — **impossible**, la colonne est `not null`.
- `on delete cascade` — **déconseillé**, perte de données silencieuse.

---

### Point 7 — `seed.sql` : taxonomie de démonstration

**Le point.** Le seed insère `demo-textile`, `demo-bijou`,
`demo-accessoire`. Le frontend attend `tops`, `chapeaux`, `sacs`,
`accessoires`.

**Ce qui bloque.** Q-101 (taxonomie ouverte) reste **ouverte**. La liste des
catégories réelles n’est pas décidée.

**Ma recommandation :** **ne rien changer maintenant — trancher avec Q-101 en
vague 4.**

Pourquoi :
- Le seed est du **contenu de démonstration**, explicitement marqué
  `is_illustrative = true`. Il sera remplacé.
- Aligner les slugs de démonstration sur une taxonomie **pas encore décidée**
  reviendrait à figer une hypothèse.
- `categories.code` est nullable : les catégories de démonstration peuvent
  légitimement ne pas avoir de code métier.

**Autres choix :**
- Renommer les slugs de démonstration en `demo-tops`, `demo-chapeaux`… —
  cohérent, mais fige une taxonomie hypothétique.
- Supprimer les catégories de démonstration — le seed perd son intérêt
  testable.

---

### Point 8 — `price` encore obligatoire côté TypeScript

**Le point.** L’exception n°2 de l’ADR-001 prévoit `price: number | null`.
La colonne SQL est nullable. **Le type TypeScript l’est toujours pas.**

**Ce qui bloque.** `formatPrice(amount: number)` convertit une valeur non
finie en **0** — un produit sans prix s’afficherait **« 0 FCFA »**, ce qui est
faux.

**Impact mesuré :** **11 occurrences** de `.price` dans **7 fichiers**.

| Fichier | Occurrences |
|---|---:|
| `src/utils/logic.ts` | 4 |
| `src/utils/logic.test.ts` | 2 |
| `src/components/admin/CorbelAdminDashboard.tsx` | 2 |
| `src/components/admin/AdminProductModal.tsx` | 2 |
| `src/pages/ProductDetailPage.tsx` | 1 |
| `src/context/StoreContext.tsx` | 1 |
| `src/components/product/ProductCard.tsx` | 1 |

Aucun produit du seed n’a aujourd’hui `price: null`.

**Ma recommandation :** **appliquer le changement, mais en vague 4 — pas en
vague 3.**

Pourquoi :
- Le changement **modifie l’affichage** (il faut décider quoi montrer à la
  place du prix : « Prix sur demande » ? « — » ?). C’est une décision
  **visuelle**, et la revue visuelle n’est pas encore faite.
- Il touche `CorbelAdminDashboard.tsx`, soumis à la contrainte D-18.1.
- Il n’y a **aucune donnée sans prix** aujourd’hui : le défaut est latent, pas
  actif.

**Autres choix :**
- L’appliquer maintenant — cohérent avec l’ADR, mais engage une décision
  d’affichage avant la revue visuelle.
- Garder `number` et forcer `0` — **déconseillé**, affiche un faux prix.

---

### Point 9 — `request_items` sans politique d’écriture

**Le point.** La table est en lecture seule pour tout le monde. Corrigé par
`0005` §1.

**Ce qui bloque.** La correction doit être validée avant application.

**Ma recommandation :** **valider et appliquer.**

Pourquoi : sans écriture possible, **aucune ligne de demande ne peut jamais
être créée**. La table est inutilisable en l’état. Les trois politiques ajoutées
reprendent exactement le motif de `request_items_select_manager` déjà présent.

**Autres choix :** aucun crédible — une table sans écriture n’a pas de sens.

---

### Point 10 — Notes internes et finances exposées à la cliente

**Le point.** `requests_select_own` donne à la cliente la lecture de
`internal_notes` et `financial`. Corrigé par `0005` §2.

**Ce qui bloque.** La correction **change la façon dont le client doit lire
les données** : `select *` échouera.

**Ma recommandation :** **valider et appliquer.**

Pourquoi :
- Exposer les notes internes de Vina et son suivi financier à la cliente est
  une **fuite de données**, pas un choix de conception.
- La révocation colonne est le mécanisme PostgreSQL standard, **complémentaire**
  à la RLS. Elle ne casse aucune politique existante.
- Le frontend ne lit **pas encore** Supabase (mode démo). **Aucun code
  existant n’est affecté aujourd’hui** — c’est le bon moment.

**Autres choix :**
- **Vue `requests_client`** excluant les colonnes sensibles. Plus lourd, mais
  le client continue d’écrire `select *`.
- **Ne rien faire** et accepter l’exposition — **déconseillé**.

---

### Point 11 — Aucun profil ne peut être créé

**Le point.** `current_role_name()` retombe toujours sur `'visitor'`. Les
rôles `manager` et `admin` sont inatteignables. Corrigé par `0005` §3.

**Ce qui bloque.** Le déclencheur **modifie le comportement
d’authentification** : il s’exécute à chaque inscription, y compris publique.

**Ma recommandation :** **valider et appliquer — mais en dernier.**

Pourquoi :
- Sans lui, **toutes les politiques `manager`/`admin` sont du code mort**.
  Vina ne pourrait jamais administrer son propre site.
- Le rôle par défaut est `'client'`. **Aucun chemin automatique ne peut
  s’auto-promouvoir** : passer un compte en `manager` reste une opération
  manuelle d’administrateur.
- C’est le motif Supabase standard (`handle_new_user`), pas une invention.

**Précautions à vérifier avant application :**
- `security definer` avec `search_path` figé — présent dans la migration.
- `on conflict (id) do nothing` — évite l’échec si le profil existe.
- Le déclencheur ne lit aucune donnée sensible.

**Autres choix :**
- **Politique `INSERT` sur `profiles`** au lieu du déclencheur — possible, mais
  demande au client de créer son propre profil, ce qui est fragile.
- **Création manuelle des profils** par un administrateur — fonctionne pour
  Vina seule, mais bloque tout compte cliente.

---

### Point 12 — Les douze clés de `ShopSettings`

**Le point.** Le frontend attend douze clés de réglage. Le seed n’en insère
que quatre, et **aucune ne correspond**.

**Ce qui bloque.** Aucune documentation des clés attendues. Le modèle
key/value est flexible, mais **rien ne garantit** que le frontend et la base
s’accordent sur les noms.

**Ma recommandation :** **documenter les douze clés dans le code, sous forme
de constante, et les insérer dans le seed.**

Pourquoi :
- C’est **le seul moyen** de garantir que les deux côtés parlent la même
  langue.
- Une constante TypeScript donne l’autocomplétion et évite les fautes de
  frappe.
- Coût faible : une constante et douze lignes de seed.

**Autres choix :**
- Laisser tel quel et trancher en vague 4 — possible, mais la divergence
  persiste et se creuse.

---

### Point 13 — `requests` sans `deleted_at`

**Le point.** Contrairement à `categories` et `creations`, la table `requests`
n’a pas de colonne `deleted_at`. Une demande ne peut pas être supprimée, même
logiquement.

**Ce qui bloque.** Aucune politique `DELETE` n’existe sur `requests`.

**Ma recommandation :** **ne rien changer.**

Pourquoi :
- Une demande est un **record métier**. La supprimer — même logiquement —
  détruirait la traçabilité des échanges et des finances.
- Le statut `'annulee'` couvre déjà le besoin fonctionnel : une demande
  abandonnée reste lisible, mais n’apparaît plus comme active.
- L’absence de `DELETE` est une **protection**, pas un oubli.

**Autres choix :**
- Ajouter `deleted_at` et une politique `DELETE` restreinte à l’admin —
  seulement si un besoin de conformité RGPD l’exige. À trancher avec Vina.

---

## 14. Synthèse des recommandations

| # | Point | Décision du propriétaire | Réalisé par | État |
|---|---|---|---|---|
| 1 | Appliquer les migrations | **`0003` → `0004` → `0005` → `0006` → `0007`, sauvegarde avant `0004`** | Procédure — §16 | **En attente d’exécution** |
| 2 | Remplissage disponibilité | Accepter ; supprimer les booléens en vague 4 | — | Reporté |
| 3 | `CartItem` 3 champs | **Option A — instantanés** | `0006` | **Écrit** |
| 4 | Machine à états | **Option A — `with check` sur la cliente** | `0007` §1 | **Écrit** |
| 5 | `financial` jsonb | **Option B — `CHECK` structure + arithmétique** | `0007` §2 | **Écrit** |
| 6 | `category_id` sans cascade | Ne rien changer, documenter | — | Clos |
| 7 | Taxonomie du seed | Reporter à Q-101 (vague 4) | — | Reporté |
| 8 | `price` nullable en TS | Appliquer en vague 4, pas maintenant | — | Reporté |
| 9 | `request_items` sans écriture | Valider et appliquer | `0005` §1 | **Écrit** |
| 10 | Notes internes exposées | Valider et appliquer | `0005` §2 | **Écrit** |
| 11 | Aucun profil créé | Valider et appliquer, en dernier | `0005` §3 | **Écrit** |
| 12 | Douze clés de réglage | **Constante TypeScript + seed généré** | `src/data/settingsKeys.ts` | **Réalisé** |
| 13 | `requests` sans `deleted_at` | Ne rien changer | — | Clos |

**Toutes les recommandations ont été validées par le propriétaire le
26 décembre 2026**, sans exception.

### Point 12 — réalisé en détail

| Livrable | Contenu |
|---|---|
| `src/data/settingsKeys.ts` | `SHOP_SETTINGS_KEYS` — douze clés, `satisfies Record<keyof ShopSettings, string>` |
| `scripts/generate-settings-seed.ts` | Génère le bloc SQL depuis la constante |
| `npm run seed:settings` | Affiche le SQL |
| `npm run seed:settings -- --check` | Vérifie que `seed.sql` est synchronisé |
| `supabase/seed.sql` | Bloc régénéré, douze clés, balisé |
| `src/data/settingsKeys.test.ts` | 4 tests — couverture, unicité, types, absence des clés obsolètes |

**Le `satisfies` rend la dérive impossible à la compilation** : ajouter un
champ à `ShopSettings` sans l’ajouter à `SHOP_SETTINGS_KEYS` fait échouer
`tsc --noEmit`.

**Les quatre clés obsolètes sont supprimées du seed** : `site.name`,
`site.currency`, `site.locale`, `demo.mode`. Un test les verrouille.

**Le contrôle de synchronisation est intégré à `npm run verify`** — un seed
désynchronisé fait échouer la chaîne.

**Trois points n’appellent aucun changement** (6, 7, 13).
**Trois sont déjà corrigés et n’attendent que la validation** (9, 10, 11).
**Deux sont à reporter à la vague 4** (2, 8).
**Cinq demandent un arbitrage** (1, 3, 4, 5, 12).

---

## 15. Statut de validation

| Élément | État |
|---|---|
| Décision de principe (option 2) | **Acceptée** |
| Quatre exceptions de l’ADR-001 | **Appliquées** |
| Cartographie | **Produite** — §4 |
| Correspondance TS ↔ SQL | **Produite et vérifiée** — §5, 66 champs |
| Divergences | **15 résolues** — §6 |
| Migrations `0003` à `0007` | **Écrites, non appliquées** — procédure en §16 |
| Défaut `seed.sql` | **Corrigé par 0003** |
| Contraintes | **Inventoriées** — §8 |
| Machine à états | **Définie** — §9 |
| Finances | **Modélisées, droits définis** — §10 |
| RLS | **33 politiques, 3 défauts corrigés** — §11 |
| **Validation humaine** | **Obtenue** — 13 points validés le 26/12/2026 |
| **Exécution des migrations** | **En attente** — procédure en §16 |
| **Passage à la vague 4** | **Non autorisé** — attente d’une autorisation explicite |

---

## 16. Procédure d’application des migrations

> **Aucune migration n’a été exécutée par l’agent.** Aucun serveur PostgreSQL
> n’était disponible dans l’environnement de travail. La procédure ci-dessous
> est fournie pour être exécutée par le propriétaire ou son administrateur.

### 16.1 Prérequis

| # | Prérequis | Pourquoi |
|---|---|---|
| 1 | **Sauvegarde complète de la base** | `0004` recrée deux types énumérés — opération destructive |
| 2 | Fenêtre de maintenance | `0004` ne peut pas s’exécuter en transaction |
| 3 | Aucun client en écriture pendant `0004` | Les colonnes `kind` et `status` changent de type |
| 4 | `psql` accessible, ou le runner Supabase CLI | Exécution |

### 16.2 Ordre imposé

| # | Fichier | Mode | Remarque |
|---|---|---|---|
| 1 | `0003_align_frontend_model.sql` | Transaction possible | Additive |
| 2 | `0004_replace_request_enums.sql` | **HORS transaction** | `create type` interdit en transaction |
| 3 | `0005_rls_hardening.sql` | Transaction possible | Modifie l’authentification |
| 4 | `0006_cart_items_snapshots.sql` | Transaction possible | Remplissage |
| 5 | `0007_request_constraints.sql` | Transaction possible | Contraintes |

### 16.3 Commandes

```bash
# 1. Additive — sans risque
psql "$DATABASE_URL" -f supabase/migrations/0003_align_frontend_model.sql

# 2. SAUVEGARDER ICI, puis appliquer SANS transaction
pg_dump "$DATABASE_URL" > backup-avant-0004.sql
psql "$DATABASE_URL" -f supabase/migrations/0004_replace_request_enums.sql

# 3 à 5. Droits, instantanés, contraintes
psql "$DATABASE_URL" -f supabase/migrations/0005_rls_hardening.sql
psql "$DATABASE_URL" -f supabase/migrations/0006_cart_items_snapshots.sql
psql "$DATABASE_URL" -f supabase/migrations/0007_request_constraints.sql

# 6. Données de démonstration
psql "$DATABASE_URL" -f supabase/seed.sql
```

> **Ne jamais utiliser `-1` ni `--single-transaction` pour `0004`.**

### 16.4 Contrôles post-application

Chaque migration contient ses propres requêtes de contrôle en dernière
section. Les trois essentielles :

```sql
-- 33 politiques attendues, request_items passe de 2 à 5
select tablename, count(*) from pg_policies
 where schemaname = 'public' group by tablename order by tablename;

-- Aucune ligne pour 'anon' ni 'authenticated'
select grantee from information_schema.role_column_grants
 where table_name = 'requests'
   and column_name in ('internal_notes', 'financial');

-- Les nouvelles contraintes sont présentes
select conname from pg_constraint
 where conrelid in ('requests'::regclass, 'creations'::regclass, 'cart_items'::regclass)
 order by conname;
```

### 16.5 Si une étape échoue

| Étape | Conséquence | Retour |
|---|---|---|
| `0003` | Rien n’a changé (additive) | Restaurer la sauvegarde ou ignorer |
| `0004` | **Schéma partiellement converti** | **Restaurer la sauvegarde** — c’est la seule issue propre |
| `0005` | Droits partiellement appliqués | Restaurer la sauvegarde |
| `0006` | Colonnes ajoutées, remplissage partiel | Restaurer la sauvegarde |
| `0007` | Contrainte refusée si une ligne viole la règle | Corriger la ligne, puis réappliquer |

**La sauvegarde prise avant `0004` est le seul point de retour fiable.**

---

## 17. Prochaine vague

**Vague 4 — Connexion Supabase (C-09, C-10, C-11).**

> **Bloquée par deux conditions :**
>
> 1. Les migrations `0003` à `0007` doivent être **appliquées** (§16).
> 2. Une **autorisation explicite** du propriétaire est requise.
>
> La vague 4 devra aussi respecter : mode démo identifiable, et **jamais de
> clé secrète côté client**.
