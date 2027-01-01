# Vague 3 — Modèle de données métier

**Version :** 1.1
**Date :** 26 décembre 2026 (UTC)
**Statut :** **Migrations écrites — NON APPLIQUÉES — validation requise**
**Chantier :** C-08
**Décision :** [ADR-001](../decisions/ADR-001-modele-donnees-metier.md) — **ACCEPTÉE**

---

## 1. Objectifs

Produire un modèle de données **documenté et validé** avant tout branchement.

**Décision acquise :** option 2 — aligner le SQL sur le frontend et sur la
réalité du métier de Vina.

---

## 2. Périmètre

| Travail | Contenu | État |
|---|---|---|
| Cartographie | Entités métier et relations | Fait — §5 |
| Comparaison | Types TypeScript ↔ structures SQL | Fait — §6 |
| Divergences | Résolution au cas par cas | Fait — §7 |
| Migrations | Conception — **pas application** | Fait — §8 |
| Relations | Clés étrangères, cardinalités | Fait — §5 |
| Contraintes | `check`, `unique`, `not null` | Fait — §8 |
| Statuts | Transitions autorisées | Fait — §9 |
| Finances | Modélisation des acomptes et soldes | Fait — §10 |
| Droits | Rôles et politiques RLS | Fait — §11 |

---

## 3. Fichiers concernés

| Fichier | Rôle | État |
|---|---|---|
| `src/types/index.ts` | Référence fonctionnelle | Lu — non modifié |
| `supabase/migrations/0001_init.sql` | Schéma actuel | Lu — **non modifié** (historique) |
| `supabase/migrations/0002_rls.sql` | 30 politiques RLS | Lu — **non modifié** (historique) |
| `supabase/seed.sql` | Défaut connu | Lu — non modifié |
| `supabase/migrations/0003_align_frontend_model.sql` | **Créé** | Écrit |
| `supabase/migrations/0004_replace_request_enums.sql` | **Créé** | Écrit |
| `supabase/migrations/0005_fix_seed.sql` | **Non créé** | Voir §8.3 |

> **Principe appliqué.** `0001` et `0002` ne sont **pas édités**. Une
> migration déjà appliquée fait foi d’histoire : la corriger reviendrait à
> réécrire le passé. Toutes les corrections passent par de nouvelles
> migrations.

---

## 4. Défaut bloquant connu — résolu

**`supabase/seed.sql` ne peut pas s’exécuter.** Il insère
`categories.is_illustrative`, colonne absente de `0001_init.sql`.

**Résolution :** `0003` §1 crée cette colonne. Le seed devient exécutable
**sans modification**.

Vérification : `0003` §1 contient bien
`alter table categories add column is_illustrative boolean not null default false`.

---

## 5. Cartographie des entités

### 5.1 Entités et relations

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

### 5.2 Cardinalités et contraintes existantes

| Relation | Cardinalité | Contrainte | Suppression |
|---|---|---|---|
| `creations.category_id` → `categories.id` | n:1 | `not null` | **restrictive** (défaut) |
| `variants.creation_id` → `creations.id` | n:1 | `not null` | cascade |
| `media.creation_id` → `creations.id` | n:1 | nullable | cascade |
| `cart_items.cart_id` → `carts.id` | n:1 | `not null` | cascade |
| `cart_items.creation_id` → `creations.id` | n:1 | `not null` | restrictive |
| `requests.cart_id` → `carts.id` | n:1 | nullable | restrictive |
| `request_items.request_id` → `requests.id` | n:1 | `not null` | cascade |
| `request_items.creation_id` → `creations.id` | n:1 | nullable | restrictive |
| `profiles.id` → `auth.users.id` | 1:1 | `not null` | cascade |

### 5.3 Point d’attention

`creations.category_id` est `not null` **sans** `on delete cascade`. Une
catégorie ne peut donc pas être supprimée tant qu’elle porte des créations.
C’est un comportement **sûr** — il évite l’orphelinage — mais il doit être
connu de l’interface d’administration.

---

## 6. Correspondance TypeScript ↔ SQL

Correspondance **calculée** par script à partir de `src/types/index.ts` et du
schéma (`0001` + `0003`), pas écrite de mémoire.

### 6.1 `Product` → `creations` — 21 champs, tous couverts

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

### 6.2 `AtelierRequest` → `requests` — 15 champs + 1 objet imbriqué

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
| `internalNotes` | `internal_notes` | Ajouté en 0003 |
| `financial` | `financial` jsonb | Ajouté en 0003 — voir §10 |
| `createdAt` `updatedAt` | `created_at` `updated_at` | — |
| `isDemoSeed` | `is_illustrative` | Ajouté en 0003 |

Conservés côté SQL sans équivalent frontend : `idempotency_key`,
`photo_consent`, `cart_id`, `owner_id`.

### 6.3 `ProductVariant` → `variants` — 4 champs, tous couverts

`id`, `label`, `colorHex` → `color_hex` (ajouté en 0003),
`priceDelta` → `price_delta_cfa`.

### 6.4 `Category` → `categories` — 3 champs

`id` (uuid), `name`, `description`. Le `CategoryId` frontend
(`'tops' | 'chapeaux' | 'sacs' | 'accessoires'`) correspond à
`categories.code`, ajouté en 0003.

### 6.5 `RequestLineItem` → `request_items` — 5 champs, tous couverts

`productId` → `creation_id`, `productName` → `creation_name_snapshot`,
`variantLabel` → `variant_label_snapshot`, `quantity`, `unitPrice` →
`price_cfa_snapshot`.

### 6.6 Écart réel — `CartItem` → `cart_items`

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

**Deux résolutions possibles, à trancher :**

| Option | Effet |
|---|---|
| A — Ajouter les trois instantanés à `cart_items` | Cohérent avec `request_items` ; dénormalisation assumée |
| B — Faire une jointure au rendu | Normalisé ; coût de requête par affichage du panier |

**Nécessite une validation.** Voir §12.

---

## 7. Divergences résolues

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
| 12 | **Politique RLS cassée par 0004** | **Politique recréée** | **0004 §4** |

> **La divergence n°12 n’était pas dans le plan initial.** Elle a été découverte
> en vérifiant les 30 politiques RLS : `requests_update_own` filtre sur
> `status in ('draft', 'submitted')`, valeurs qui disparaissent en 0004.
> Sans correction, **chaque mise à jour d’une demande par sa propriétaire
> aurait levé une erreur**.

---

## 8. Migrations écrites

### 8.1 `0003_align_frontend_model.sql` — 14 instructions

**Additive.** Aucune colonne supprimée, aucune valeur modifiée hors
remplissage documenté.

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

**Contrainte de cohérence ajoutée :**

```sql
check ((publication_status = 'publie') = is_published)
```

Les booléens `is_published` / `is_available` sont **conservés** parce que
quatre politiques RLS de `0002` s’appuient sur `is_published`. Mais deux
sources de vérité ne doivent pas diverger : la contrainte rend la divergence
**impossible** sur la publication, dont la correspondance est exacte.

Aucune contrainte équivalente sur la disponibilité — la correspondance n’est
pas exacte (§4 de la migration) et imposer une règle reviendrait à deviner
une décision métier.

### 8.2 `0004_replace_request_enums.sql` — 9 instructions

**Non additive.** Recrée deux types énumérés et convertit deux colonnes.

| § | Contenu |
|---|---|
| 1 | Renommage des types existants en `*_old` |
| 2 | Création des nouveaux enums (2 valeurs / 6 valeurs) |
| 3 | Conversion des colonnes `kind` et `status` |
| 4 | **Correction de la politique RLS** |
| 5 | Suppression des anciens types |

> ### ⚠️ Cette migration ne peut pas s’exécuter dans une transaction
>
> PostgreSQL interdit `create type ... as enum` à l’intérieur d’un bloc
> transactionnel.
>
> **Application correcte :**
>
> ```bash
> psql -f supabase/migrations/0004_replace_request_enums.sql
> ```
>
> **Application incorrecte :** `psql -1`, `--single-transaction`, ou tout
> runner enveloppant la migration dans une transaction implicite.
>
> **Fenêtre de maintenance et sauvegarde préalable obligatoires.**

### 8.3 Pourquoi `0005_fix_seed.sql` n’a pas été créé

Le plan prévoyait un `0005` pour corriger le défaut de `seed.sql`.

**Ce fichier n’apporte rien.** Le défaut est corrigé par `0003` §1, qui crée
la colonne manquante. Créer un `0005` vide ou redondant produirait une
migration fictive — exactement ce que le programme s’interdit.

Le numéro `0005` reste **disponible** pour la vague 4.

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

La politique `requests_update_own` (corrigée en 0004 §4) autorise la cliente
à modifier sa demande **tant que** le statut est `nouvelle` ou
`en_discussion`. Elle ne contraint **pas** la valeur cible : la cliente peut
donc, techniquement, passer sa demande de `nouvelle` à `terminee`.

**Ce n’est pas une faille de sécurité** — la cliente ne peut agir que sur ses
propres demandes — mais **ce n’est pas non plus la machine à états de §9.2**.

**Deux résolutions possibles :**

| Option | Effet |
|---|---|
| A — Ajouter un `with check` sur la valeur cible | Contraint la transition côté base |
| B — Contraindre côté application seulement | Plus simple ; la base reste permissive |

**Nécessite une validation.** Voir §12.

---

## 10. Modélisation financière

### 10.1 Structure cible

`requests.financial` est un `jsonb` avec la structure de `FinancialRecord` :

| Champ | Type | Contrainte |
|---|---|---|
| `agreedPrice` | `number \| null` | null tant que le prix n’est pas convenu |
| `depositReceived` | `number` | ≥ 0 |
| `paymentStatus` | `'non_paye' \| 'acompte_recu' \| 'solde'` | une des trois valeurs |
| `notes` | `string` | libre |

### 10.2 Ce qui n’est PAS contraint

La migration 0003 crée la colonne `jsonb` **sans validation de structure**.
PostgreSQL ne vérifie ni les clés, ni les types, ni la cohérence
(`depositReceived ≤ agreedPrice`).

**Raison :** le plan d’alignement prévoit la modélisation, pas l’ajout de
contraintes `jsonb`. Ajouter une validation exigerait soit un `check` avec
`jsonb_typeof`, soit une table dédiée.

| Option | Effet |
|---|---|
| A — Rester en `jsonb` non validé | Simple ; la cohérence relève de l’application |
| B — Ajouter un `check` sur la structure | Valide les clés et les types ; pas l’arithmétique |
| C — Créer une table `request_financials` | Contrainte `depositReceived ≤ agreedPrice` possible ; plus lourd |

**Recommandation :** option B en vague 3, option C seulement si le suivi
financier devient un besoin métier à part entière.

**Nécessite une validation.** Voir §12.

---

## 11. Politiques RLS

### 11.1 État

| Mesure | Valeur |
|---|---|
| Tables avec RLS active | 11 |
| Politiques | 30 |
| Fonction helper | `current_role_name()` — `security definer`, `stable` |
| Politiques touchées par 0003/0004 | **1** — `requests_update_own` |

### 11.2 Matrice

| Table | Politiques | Lecture publique | Écriture |
|---|---|---|---|
| `profiles` | 3 | non | propriétaire, manager |
| `categories` | 2 | **oui** (`is_published`) | manager |
| `creations` | 2 | **oui** (`is_published`) | manager |
| `variants` | 2 | **oui** (via création publiée) | manager |
| `media` | 2 | **oui** (via création publiée) | manager |
| `carts` | 4 | non | propriétaire, manager |
| `cart_items` | 5 | non | propriétaire, manager |
| `requests` | 5 | non | propriétaire (conditionnel), manager |
| `request_items` | 2 | non | manager |
| `settings` | 1 | non | **admin seul** |
| `audit_events` | 2 | admin seul | serveur seul |

### 11.3 Impact des migrations

| Migration | Impact RLS |
|---|---|
| 0003 | **Aucun.** Les booléens `is_published` sont conservés ; les 4 politiques qui s’appuient dessus restent valides. |
| 0004 | **1 politique cassée**, corrigée en 0004 §4. |

Vérification effectuée : les seules valeurs littérales d’énumération présentes
dans `0002_rls.sql` sont `'admin'`, `'manager'`, `'visitor'` (rôles, non
touchés) et `'draft'`, `'submitted'` (statuts, corrigés).

---

## 12. Points nécessitant une validation

| # | Point | Gravité | Décision attendue |
|---|---|---|---|
| 1 | **Application des migrations** | **Élevée** | Sauvegarde + fenêtre de maintenance. **0004 hors transaction.** |
| 2 | Remplissage `is_available = false → 'sur_commande'` | Moyenne | Hypothèse, pas une règle métier. La valeur `'limite'` n’est pas représentable depuis un booléen. |
| 3 | `CartItem` : 3 champs sans colonne | Moyenne | Option A (instantanés) ou B (jointure) — §6.6 |
| 4 | Machine à états non contrainte en base | Moyenne | Option A (`with check`) ou B (application seule) — §9.3 |
| 5 | `financial` jsonb non validé | Moyenne | Option A, B ou C — §10.2 |
| 6 | `creations.category_id` sans cascade | Faible | Comportement sûr, à confirmer pour l’administration |
| 7 | `seed.sql` utilise `demo-textile` / `demo-bijou` | Faible | Ne correspond pas à `CategoryId`. Q-101 (taxonomie ouverte) reste ouverte. |
| 8 | Types frontend non modifiés | Information | `price: number` reste obligatoire côté TS ; l’exception n°2 n’est pas encore appliquée. |

---

## 13. Vérifications exécutées

| Vérification | Méthode | Résultat |
|---|---|---|
| Syntaxe des 5 fichiers SQL | `pglast` v8.9 — parseur officiel PostgreSQL | **5/5 sans erreur** |
| Colonnes référencées | Script comparant chaque référence au schéma `0001` + `0003` | **Aucune colonne inexistante** |
| Valeurs d’enum orphelines | `git grep` sur tout le dépôt | **Aucune hors `0001`/`0002`** |
| Politiques RLS impactées | Revue des 30 politiques | **1 trouvée et corrigée** |
| Correspondance TS ↔ SQL | Script sur `src/types/index.ts` | **66 champs, 3 écarts** |
| Build frontend | `npm run verify` | **Vert** — 14/14 tests |

### Ce qui n’a PAS été vérifié

| Non vérifié | Raison |
|---|---|
| **Exécution réelle des migrations** | Aucun serveur PostgreSQL disponible dans l’environnement |
| Comportement de la contrainte `check` | Idem |
| Résultat du `using case` sur des données réelles | Idem |
| Politiques RLS avec de vrais rôles | Idem |

> **Aucune migration n’a été appliquée.** Les vérifications portent sur la
> **syntaxe** et la **cohérence des références**, pas sur l’exécution.

---

## 14. Statut de validation

| Élément | État |
|---|---|
| Décision de principe (option 2) | **Acceptée** |
| Quatre exceptions de l’ADR-001 | **Appliquées** — D-18.x non concerné |
| Cartographie | **Produite** — §5 |
| Correspondance TS ↔ SQL | **Produite et vérifiée** — §6 |
| Migrations `0003`, `0004` | **Écrites, non appliquées** |
| Défaut `seed.sql` | **Corrigé par 0003** |
| Machine à états | **Définie** — §9 |
| Finances | **Modélisées** — §10 |
| RLS | **30 politiques revues, 1 corrigée** — §11 |
| **Validation humaine** | **Requise — §12** |
| **Passage à la vague 4** | **Non autorisé** |

---

## 15. Prochaine vague

**Vague 4 — Connexion Supabase (C-09, C-10, C-11).**

> **Bloquée par la vague 3.** Aucune connexion ne peut être engagée avant
> que les migrations soient validées **et** appliquées.
>
> La vague 4 devra aussi respecter : mode démo identifiable, et **jamais de
> clé secrète côté client**.
