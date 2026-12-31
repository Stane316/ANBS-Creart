# ADR-001 — Modèle de données métier

**Statut :** **ACCEPTÉ**
**Date :** 26 décembre 2026
**Décideur :** utilisateur (Vina / porteur de projet)
**Contexte :** chantier C-08 — divergence entre le schéma SQL et les types frontend

---

## 1. Contexte

Deux modèles de données coexistent dans le dépôt, et ils ne décrivent pas la
même chose.

| Modèle | Nature | Contenu |
|---|---|---|
| **SQL** (`supabase/migrations/`) | E-commerce générique | Panier persistant, jetons opaques, idempotence, données personnelles minimisées |
| **Frontend** (`src/types/index.ts`) | Atelier artisanal | Statuts de production, suivi financier, notes internes, personnalisation riche |

Treize divergences ont été documentées, dont sept critiques. Ce ne sont pas
des différences de nommage : **ce sont deux conceptions différentes du
métier**.

Exemples :

| Domaine | SQL | Frontend |
|---|---|---|
| Statuts de demande | 5 valeurs (`draft`…`cancelled`) | 6 valeurs (`nouvelle`…`annulee`) |
| Finances | **absentes** | `FinancialRecord` complet |
| Attributs produit | **absents** | `dimensions`, `materials`, `careInstructions`… |
| Type de demande | `'order' \| 'personalization'` | `'selection' \| 'personnalisee'` |

---

## 2. Décision

**Option 2 retenue : aligner le SQL sur le frontend et sur la réalité du
métier de Vina.**

Le modèle de données doit représenter le fonctionnement réel d’un atelier
artisanal : créations, catégories, disponibilités, demandes personnalisées,
commandes, statuts de production, informations financières, notes internes.

**Le frontend devient la référence fonctionnelle.**

---

## 3. Conséquences

### 3.1 Le SQL évolue

| Ajout | Raison |
|---|---|
| `short_description`, `price_note` | Présents côté frontend |
| `featured`, `dimensions`, `materials`, `care_instructions`, `lead_time`, `customizable` | Attributs métier absents du SQL |
| enum `availability_status` | Le frontend distingue 3 états, pas un booléen |
| enum `publication_status` | Le frontend distingue 2 états |
| `color_hex` sur les variantes | Présent côté frontend |
| `customer_name`, `customer_phone`, `customer_email`, `city` | Coordonnées plus riches |
| `internal_notes` | Suivi interne absent du SQL |
| `financial jsonb` | Suivi des acomptes et soldes |
| énumérations de demande remplacées | 6 statuts métier au lieu de 5 |

### 3.2 Le frontend évolue aussi — quatre exceptions

L’alignement **n’est pas symétrique**. Sur quatre points, le SQL est
supérieur et l’alignement strict serait contre-productif :

| # | Sujet | Décision |
|---|---|---|
| 1 | Identifiant de catégorie | **Ajouter `categories.code`** — le frontend garde son code, la base garde l’`uuid` |
| 2 | Prix | **Le frontend accepte `null`** — Q-102 n’est pas résolu |
| 3 | Médias | **Garder la table `media`** — elle porte les droits (Q-113) |
| 4 | Panier | **Garder `public_token`** — identifiant opaque |

### 3.3 Point d’arrêt levé

Le chantier C-10 (client Supabase) peut être engagé **après** que la vague 3
ait produit un modèle validé.

---

## 4. Défaut découvert pendant l’analyse

**`supabase/seed.sql` ne peut pas s’exécuter.**

Il insère la colonne `is_illustrative` dans la table `categories`, colonne qui
n’existe pas dans `0001_init.sql`.

**Ce défaut est indépendant de la présente décision** et doit être corrigé
dans tous les cas.

---

## 5. Alternatives rejetées

| Option | Raison du rejet |
|---|---|
| **1 — Aligner le frontend sur le SQL** | Réduirait le modèle au e-commerce générique et perdrait la réalité du métier artisanal |
| **3 — Modèle hybride** | Sans décision ferme, les deux modèles continueraient de diverger |

---

## 6. Validation requise

| Élément | Statut |
|---|---|
| Décision de principe (option 2) | **Acceptée** |
| Quatre exceptions de §3.2 | **À valider** |
| Correspondance des statuts | **À valider** |
| Application des migrations | **À valider — aucune migration destructive sans accord** |

---

## 7. Liens

- [`DATA_MODEL_ALIGNMENT_PLAN.md`](../../03-TECHNICAL/DATA_MODEL_ALIGNMENT_PLAN.md) — plan détaillé
- [`CONSOLIDATION_AUDIT.md`](../../03-TECHNICAL/CONSOLIDATION_AUDIT.md) §C — divergences documentées
- `supabase/migrations/0001_init.sql` — schéma actuel
- `src/types/index.ts` — référence fonctionnelle
