# Audit de consolidation — rapport initial

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit audité :** `d740cc0` — socle frontend introduit par `cd8e021`
**Statut :** **audit sans modification** — aucun fichier de code n’a été touché

---

## 0. Périmètre et méthode

Cet audit porte sur le socle frontend intégré le 26 décembre 2026. Il a été
conduit par lecture du code, des configurations, des migrations SQL et des
données, sans exécution de l’application.

**Aucune modification n’a été réalisée** : ni suppression, ni installation,
ni changement de configuration, ni refonte.

**Limite centrale :** aucun navigateur n’est disponible dans cet
environnement. Le rendu visuel, les performances réelles et l’accessibilité
**n’ont pas été observés**. Les constats portent sur le code et les
ressources, pas sur l’écran.

---

# A. Diagnostic du socle

## A.1 État Git

| Élément | Valeur |
|---|---|
| Branche | `arena/7f26b3c2-anbs-creart` |
| Dernier commit | `d740cc0` |
| Modifications non commitées | **Aucune** |
| Introduction du socle | `cd8e021` — « ajout du socle frontend » |
| Contenu de `cd8e021` | **196 fichiers, 33 806 insertions** |

## A.2 Inventaire

| Emplacement | Fichiers | Taille |
|---|---:|---:|
| `.aistudio/` | **118** | **15 Mo** |
| `public/` | 22 | 3,8 Mo |
| `src/` | 47 | — |
| `docs/` | 45 | — |
| `Recherche documentaire/` | 62 | — |
| `supabase/` | 3 | — |
| Racine | 10 | — |
| **Total** | **307** | — |

## A.3 Stack technique

| Couche | Choix | Version |
|---|---|---|
| Framework | React | 19.0.1 |
| Build | Vite | 8.3.0 |
| Styles | Tailwind CSS | 4.3.3 |
| Animation | Motion | 15.0.3 |
| Icônes | lucide-react | 0.546.0 |
| TypeScript | — | 7.0.2 |
| Tests | `node:test` | natif Node |
| Gestionnaire | npm (README) / `bun.lock` | **incohérent** |

## A.4 Architecture réelle

```text
src/
├── App.tsx            72 l.   — coquille, rendu conditionnel par route
├── main.tsx            5 l.
├── index.css         216 l.
├── types/index.ts    152 l.   — contrat de données frontend
├── context/
│   └── StoreContext  630 l.   — état global + navigation + toutes les actions
├── services/
│   └── storageAdapter 147 l.  — persistance localStorage, mode 'demo'
├── data/
│   └── seed.ts       594 l.   — données initiales + photographies
├── pages/           2 348 l.  — 6 pages
└── components/      9 266 l.  — 22 composants
```

**Volume total estimé : ~13 400 lignes.**

### Répartition des responsabilités

| Couche | Responsabilité | Constat |
|---|---|---|
| `pages/` | Composition des vues | Correcte |
| `components/` | Présentation et interactions | Correcte, mais fichiers très volumineux |
| `context/StoreContext` | **Tout** : navigation, panier, demandes, admin, produits, réglages, toasts, guide des tailles | **Responsabilité unique violée** |
| `services/storageAdapter` | Persistance | Correctement isolé |
| `data/seed` | Données initiales | Correctement isolé |

## A.5 Fonctionnement réel

### Navigation

La navigation **n’est pas** un simple état en mémoire : elle est **sérialisée
dans le hash de l’URL**.

| Fonction | Rôle |
|---|---|
| `parseCurrentRoute()` | Lit `window.location.pathname` et `window.location.hash` |
| `serializeRoute()` | Écrit la route dans le hash |

Routes effectives :

| URL | Page |
|---|---|
| `#/` | Accueil |
| `#/catalogue?categorie=tops` | Catalogue |
| `#/produit/{id}` | Détail |
| `#/sur-mesure?modele={id}` | Demande personnalisée |
| `#/atelier` | Atelier |
| `/admin` | Administration |

> **Correction d’un constat antérieur.** L’audit précédent affirmait « aucune
> URL ». C’était **inexact** : des URL existent, mais en **hash routing**.
> Le problème réel est différent et plus précis — voir §D.

### Données

| Aspect | Constat |
|---|---|
| Source | `data/seed.ts` — données en dur |
| Persistance | `localStorage` — clés `anbs_creart_store_v3`, `anbs_creart_cart_v2`, `anbs_creart_admin_demo_v1` |
| Mode | `'demo'` — **figé dans le type** `StoreState.mode: 'demo'` |
| Backend | **Aucun** |

### État applicatif

`StoreContext` expose **26 actions** dans un seul contexte :

```text
navigate · addToSelection · updateCartQuantity · removeFromSelection
clearSelection · submitSelectionRequest · submitCustomRequest
unlockAdminDemo · lockAdminDemo · upsertProduct · deleteProduct
toggleProductPublication · toggleProductFeatured · updateRequestStatus
updateRequestInternalNotes · updateRequestFinancials · deleteRequest
updateSettings · resetDemoData · pushToast · dismissToast
openSizeGuide · closeSizeGuide · applySizeGuideResult · clearSavedDimensions
setSelectionOpen
```

## A.6 Fonctionnalités : opérationnelles, simulées, absentes

| Fonctionnalité | État | Preuve |
|---|---|---|
| Catalogue et filtres | **Opérationnelle** (locale) | `filterAndSortProducts` testé |
| Détail produit | **Opérationnelle** (locale) | `ProductDetailPage` |
| Sélection / panier | **Opérationnelle** (locale) | `SelectionDrawer`, `storageAdapter` |
| Demande personnalisée | **Opérationnelle** (locale) | `submitCustomRequest` |
| Administration | **Opérationnelle** (locale, démo) | `CorbelAdminDashboard` |
| Guide des tailles | **Opérationnelle** (locale) | `sizeGuide.ts` testé |
| Persistance entre sessions | **Simulée** | `localStorage` uniquement |
| Paiement / acompte | **Simulée** | `FinancialRecord` en mémoire |
| Connexion base de données | **Absente** | Aucune référence Supabase |
| URL propres et SEO | **Absente** | Hash routing |
| Authentification réelle | **Absente** | `adminAuth` = démo |

**Conclusion :** le socle est une **application de démonstration complète et
cohérente**, mais **aucune donnée ne quitte le navigateur**.

## A.7 Principales faiblesses

| # | Faiblesse | Gravité |
|---|---|---|
| 1 | Modèle de données SQL orphelin — aucune connexion | **Critique** |
| 2 | Hash routing — SEO inexistant | **Élevé** |
| 3 | `StoreContext` concentre 26 responsabilités | **Élevé** |
| 4 | `.aistudio/` — 15 Mo d’artefacts | **Élevé** |
| 5 | 6 images mortes — 4,8 Mo | **Moyen** |
| 6 | 3 dépendances inutilisées | **Moyen** |
| 7 | Tests non exécutables | **Moyen** |
| 8 | `bun.lock` vs npm | **Moyen** |
| 9 | Provenance tierce non documentée | **Moyen** |
| 10 | Fichiers de 1 000 à 2 148 lignes | **Faible** |

---

# B. Audit Google AI Studio

## B.1 Dossiers et fichiers concernés

| Élément | Fichiers | Taille | Nature |
|---|---:|---:|---|
| **`.aistudio/`** | **118** | **15 Mo** | Artefacts de génération : journaux, médias intermédiaires |
| `public/assets/aistudio/` | 22 | 3,8 Mo | **Mélange** : 17 photos réelles, 1 moodboard, 4 prompts |
| `README.md` | 1 | — | Modèle générique AI Studio |
| `metadata.json` | 1 | — | `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` |
| `.env.example` | 1 | — | `GEMINI_API_KEY`, commentaires AI Studio |
| `vite.config.ts` | 1 | — | Commentaire `DISABLE_HMR` propre à AI Studio |

## B.2 Références détectées dans le code

| Fichier | Occurrence |
|---|---|
| `src/data/seed.ts` | 18 chemins `/assets/aistudio/...` |
| `src/components/admin/AdminProductModal.tsx:310` | Placeholder `/assets/aistudio/...` |
| `src/App.tsx` | Aucune |
| `src/main.tsx` | Aucune |

## B.3 Contenu de `public/assets/aistudio/` — à trier

| Type | Fichiers | Taille | Décision |
|---|---:|---:|---|
| **Photographies réelles de Vina** | **17** | ~1,6 Mo | **Ressource à conserver** |
| Moodboard T2 | 1 | 1,8 Mo | Doublon de `Recherche documentaire/03-marque/moodboards/` |
| **Prompts** (`Paste_...`) | **4** | 339 Ko | **Artefact à supprimer** |

Les 4 fichiers `Paste_...` contiennent :

| Fichier | Contenu |
|---|---|
| `Paste_..._4a437088` | Prompt « Integrate the `<Dock />` component from React Bits » |
| `Paste_..._cbe488d9` | Référence « Corbel — Sales Analytics Dashboard · @codeandchill · 21st.dev » |
| `Paste_..._81653a20` (×2) | « ANBS’ CRÉART — MASTER PROMPT — FULL PRODUCT GENERATION » |

**Ce sont des prompts, pas des ressources applicatives.** Ils ne doivent pas
être servis publiquement.

## B.4 Dépendances liées à AI Studio

| Dépendance | Utilisation dans le projet | Verdict |
|---|---|---|
| `@google/genai` | **0 import** | **À retirer** |
| `express` | **0 import** (3 occurrences = faux positifs : « expressives ») | **À retirer** |
| `dotenv` | **0 import** | **À retirer** |
| `motion` | **8 fichiers** | **Conserver** |
| `lucide-react` | **22 fichiers** | **Conserver** |

> **Vérification effectuée** : les imports ont été cherchés dans `src/`, les
> fichiers de configuration et les scripts. Aucun usage indirect n’a été
> trouvé pour les trois premières.

## B.5 Provenance tierce — point non couvert par le bilan précédent

| Élément | Origine | Preuve |
|---|---|---|
| `CorbelAdminDashboard.tsx` (2 148 l.) | **Corbel**, composant tiers 21st.dev (@codeandchill) | Fichier `Paste_..._cbe488d9` |
| `Dock.tsx` (1 211 l.) | **React Bits** — composant `Dock` | Prompt d’intégration |
| `AtelierMotion.tsx` | **Inspiré** de React Bits (`SplitText`, `ScrollReveal`, `SpotlightCard`) | Commentaires dans le code |

**Risque :** React Bits est sous **MIT + Commons Clause**, qui interdit la
redistribution des composants eux-mêmes. La licence de Corbel n’est pas
documentée. **Aucune notice de licence n’a été trouvée dans le dépôt.**

## B.6 Risques

| Risque | Gravité |
|---|---|
| 15 Mo d’artefacts dans l’historique Git | Élevé |
| Prompts publiés dans `public/` — accessibles publiquement | **Élevé** |
| Licences tierces non documentées | Moyen |
| `GEMINI_API_KEY` dans `.env.example` sans usage | Faible |

---

# C. Audit Supabase

## C.1 État du schéma — qualité

Le schéma est **bien conçu** :

| Élément | Constat |
|---|---|
| Tables | 11 |
| Énumérations | 4 (`role_name`, `creation_kind`, `request_kind`, `request_status`) |
| Index | 12 |
| Politiques RLS | **30** |
| Fonction | `current_role_name()` — `security definer` |
| Triggers | 9 déclencheurs `updated_at` |
| Bonnes pratiques | Soft delete, idempotence, instantanés de prix, refus par défaut |

## C.2 État des migrations

| Fichier | Lignes | Contenu |
|---|---:|---|
| `0001_init.sql` | 272 | Schéma complet |
| `0002_rls.sql` | 257 | 30 politiques RLS |
| `seed.sql` | 59 | Données de démonstration |

## C.3 État des politiques RLS

| Table | Politiques | Lecture publique |
|---|---|---|
| `profiles` | 3 | Non — propre utilisateur ou manager |
| `categories` | 2 | **Oui** — `is_published = true` |
| `creations` | 2 | **Oui** — `is_published = true` |
| `variants` | 2 | **Oui** — via création publiée |
| `media` | 2 | **Oui** — via création publiée |
| `carts` | 4 | Non — propriétaire |
| `cart_items` | 5 | Non — propriétaire |
| `requests` | ≥ 5 | Non — propriétaire |
| `settings` | — | À vérifier |
| `audit_events` | — | À vérifier |

**Le modèle de sécurité est cohérent et défensif.**

## C.4 Compatibilité avec les données frontend — **divergences majeures**

| Domaine | SQL | Frontend | Gravité |
|---|---|---|---|
| Entité produit | `creations` | `Product` | Faible (nommage) |
| **Identifiant catégorie** | `uuid` FK | `CategoryId` = `'tops' \| 'chapeaux' \| 'sacs' \| 'accessoires'` | **Critique** |
| **Prix** | `price_cfa` nullable + `price_is_visible` | `price: number` **obligatoire** | **Critique** |
| **Disponibilité** | `is_available` bool + `quantity_available` int | `availability` enum 3 valeurs | **Critique** |
| **Publication** | `is_published` bool + `deleted_at` | `publicationStatus` enum 2 valeurs | **Élevé** |
| Type de création | `kind` enum 3 valeurs | **absent** | Moyen |
| **Médias** | table `media` (droits, `alt_text`, position) | `images: string[]` | **Élevé** |
| Variantes | `label`, `price_delta_cfa`, `is_available`, `position` | `id`, `label`, `colorHex`, `priceDelta` | Moyen |
| Attributs produit | **absents** | `dimensions`, `materials`, `careInstructions`, `leadTime`, `customizable` | **Élevé** |
| **Type de demande** | `'order' \| 'personalization'` | `'selection' \| 'personnalisee'` | **Critique** |
| **Statuts de demande** | 5 valeurs (`draft`…`cancelled`) | 6 valeurs (`nouvelle`…`annulee`) | **Critique** |
| **Finances** | **absentes** | `FinancialRecord` (prix convenu, acompte, statut) | **Critique** |
| Coordonnées | `contact_name`, `contact_note` | `customerName`, `customerPhone`, `customerEmail`, `city` | **Élevé** (RGPD) |
| Personnalisation | `personalization jsonb` | `customDetails` structuré | Moyen |
| Panier | `carts` + `public_token` | `CartItem[]` sans jeton | Élevé |

### Lecture

**Les deux modèles ne décrivent pas la même chose.**

- Le **SQL** décrit un modèle de **commande en ligne** : panier persistant, jetons opaques, idempotence, minimisation des données personnelles.
- Le **frontend** décrit un **atelier artisanal** : statuts de production, suivi financier, notes internes, personnalisation riche.

Ce n’est pas une simple incompatibilité de noms — c’est **deux conceptions
différentes du métier**.

## C.5 Travaux nécessaires à la connexion

| # | Travail | Prérequis |
|---|---|---|
| 1 | **Trancher le modèle de données cible** | Décision humaine |
| 2 | Aligner les énumérations (statuts, types) | #1 |
| 3 | Ajouter les colonnes manquantes (`dimensions`, `materials`, etc.) | #1 |
| 4 | Résoudre le prix obligatoire vs nullable | Décision Q-102 |
| 5 | Remplacer `images: string[]` par la table `media` | #1 |
| 6 | Créer le client Supabase centralisé | #1 |
| 7 | Écrire un adaptateur `StoreAdapter` connecté | #6 |
| 8 | Conserver le mode démo explicite | #7 |
| 9 | Documenter `.env.example` Supabase | #6 |

---

# D. Audit navigation et SEO

## D.1 Navigation actuelle

| Aspect | Constat |
|---|---|
| Mécanisme | **Hash routing** — `window.location.hash` |
| Routeur | **Aucun** (`react-router-dom` absent) |
| URL partageables | **Oui**, via le hash |
| Bouton retour | **Oui**, le hash change |
| Rechargement direct | **Oui**, `parseCurrentRoute()` relit le hash |

**Correction du constat antérieur** : il existe bien des URL. Le problème
n’est pas l’absence d’URL, mais leur **forme**.

## D.2 Routes manquantes

| Besoin | État |
|---|---|
| Accueil | `#/` |
| Catalogue | `#/catalogue` |
| Détail | `#/produit/{id}` — **par identifiant, pas par slug** |
| Demande personnalisée | `#/sur-mesure` |
| Atelier | `#/atelier` |
| Administration | `/admin` — **seule route en chemin réel** |
| Mentions légales | **Absente** |
| Contact | **Absente** |
| Panier dédié | **Absente** (tiroir) |
| Page 404 | **Absente** — route inconnue → accueil |

## D.3 Besoins en URL

| Exigence | État actuel |
|---|---|
| Compréhensible | Partiel — `#/produit/abc123` |
| Stable | Oui |
| Partageable | Oui |
| **Indexable** | **Non — le hash est ignoré par les moteurs** |
| Compatible SEO | **Non** |

## D.4 État des métadonnées

| Élément | État |
|---|---|
| `<title>` | **Un seul**, global, dans `index.html` |
| `description` | **Une seule**, globale |
| Open Graph | **Global**, identique pour toutes les pages |
| Canonical | **Absent** |
| Balises par page | **Absentes** |
| Hiérarchie des titres | Non vérifiée (pas de rendu) |
| `alt` | Présents dans 8 composants au moins |

## D.5 Besoins d’indexation

| Élément | État |
|---|---|
| `robots.txt` | **Absent** |
| `sitemap.xml` | **Absent** |
| Données structurées Schema.org | **Absentes** |
| Exclusion de `/admin` | **Non traitée** |

---

# E. Audit performance et UX

## E.1 Poids des images — mesuré

| Emplacement | Fichiers | Poids | Dimensions |
|---|---:|---:|---|
| `src/assets/images/` | 6 | **4 797 Ko** | 1200 × 896 (toutes) |
| `public/assets/aistudio/` — photos | 17 | ~1 600 Ko | 540×960 à 1070×1418 |
| `public/assets/aistudio/` — moodboard | 1 | 1 839 Ko | 1248 × 832 |
| `public/assets/aistudio/` — prompts | 4 | 339 Ko | — |
| **Total** | **28** | **~8,6 Mo** | |

## E.2 Constats

| # | Constat | Preuve |
|---|---|---|
| 1 | **6 images de 800 Ko chacune jamais utilisées** | `grep "assets/images" src/` → **aucun résultat** |
| 2 | Aucun format WebP ou AVIF | Inventaire des extensions |
| 3 | Aucune variante responsive | Structure des dossiers |
| 4 | `loading="lazy"` non vérifié | Non contrôlé |
| 5 | Dimensions explicites non vérifiées | Non contrôlé |
| 6 | 2 familles de polices Google Fonts | `index.html` |
| 7 | Motion chargé globalement | `App.tsx` — `MotionConfig` |

## E.3 Problèmes potentiels de fluidité

| Élément | Risque |
|---|---|
| `CorbelAdminDashboard` — 2 148 lignes | Rendu lourd, pas de code splitting |
| `Dock` — 1 211 lignes | Chargé sur toutes les pages |
| Aucun `React.lazy` détecté | Bundle monolithique |
| Images de 800 Ko | LCP dégradé |

## E.4 Interactions à améliorer

Non évaluables sans navigateur. Les fichiers concernés sont identifiés :
`AtelierMotion`, `EditorialMotion`, `Dock`, `SelectionDrawer`, `ToastRegion`.

## E.5 Accessibilité

| Élément | État |
|---|---|
| `alt` | Présents dans 8 composants |
| `MotionConfig reducedMotion="user"` | **Présent** — respecte la préférence |
| `useReducedMotion` | Utilisé dans 6 composants |
| `main id="main-content"` | **Présent** |
| Lien d’évitement | Non vérifié |
| Contrastes | Non mesurés |
| Navigation clavier | Non testée |
| Cibles tactiles | Non mesurées |

**Aucune conformité WCAG ne peut être revendiquée.**

---

# F. Audit des tests

## F.1 Tests existants

| Fichier | Lignes | Tests |
|---|---:|---:|
| `src/utils/logic.test.ts` | 189 | 8 |
| `src/utils/sizeGuide.test.ts` | 88 | 4 |
| `src/utils/adminAuth.test.ts` | 24 | 2 |
| **Total** | **301** | **14** |

## F.2 Couverture

| Domaine | Couvert |
|---|---|
| Formatage des prix | Oui |
| Totaux du panier | Oui |
| Calculs financiers | Oui |
| Filtres et tris | Oui |
| Construction des messages WhatsApp | Oui |
| Validation des formulaires | Oui |
| Slugification | Oui |
| Métriques du tableau de bord | Oui |
| Conversions de mesures | Oui |
| Recommandations de tailles | Oui |

**La logique métier est bien couverte.** Aucun test ne porte sur les
composants, les pages ou la navigation.

## F.3 Tests exécutables

| Élément | État |
|---|---|
| Runner | `node:test` — natif |
| Script `test` dans `package.json` | **Absent** |
| Commande documentée | **Aucune** |
| **Exécutables aujourd’hui** | **Non** — aucune commande ne les lance |

## F.4 Outils présents

| Outil | État |
|---|---|
| Playwright | **Absent** |
| Vitest | **Absent** |
| Testing Library | **Absent** |
| ESLint | **Absent** (seul `tsc --noEmit` en `lint`) |

## F.5 Stratégie recommandée

| Niveau | Outil | Cible |
|---|---|---|
| Unitaire | `node:test` (existant) | Logique métier — **à câbler** |
| Composant | Vitest + Testing Library | À évaluer |
| End-to-end | **Playwright** | Parcours essentiels |

**Contrainte connue :** les CDN de navigateurs sont injoignables dans cet
environnement. Playwright ne pourra pas être installé ni exécuté ici — il
devra l’être en local ou en CI.

---

# G. Architecture cible

Proposition dérivée des besoins observés, **sans sur-ingénierie**.

```text
src/
├── app/                    composition racine, providers
├── pages/                  inchangé
├── components/             inchangé (découpage des gros fichiers)
├── features/               NOUVEAU — logique par domaine
│   ├── catalog/
│   ├── selection/
│   ├── requests/
│   ├── admin/
│   └── size-guide/
├── data/                   NOUVEAU — accès aux données
│   ├── supabase/           client centralisé + repositories
│   └── demo/               adaptateur de démonstration
├── state/                  NOUVEAU — contextes séparés
│   ├── NavigationContext
│   ├── SelectionContext
│   ├── AdminContext
│   └── ToastContext
├── services/               adaptateurs existants
├── types/                  contrat de données aligné sur SQL
└── utils/                  inchangé + tests
```

### Principes

| Principe | Justification |
|---|---|
| Séparer les contextes | `StoreContext` concentre 26 actions |
| Isoler l’accès aux données | Prérequis à la connexion Supabase |
| Conserver `StoreAdapter` | Abstraction pertinente, déjà en place |
| Conserver `pages/` et `components/` | Socle visuel validé |
| Découper les fichiers > 800 lignes | Maintenabilité |

---

# H. Backlog de consolidation

Identifiants `C-xx` — à rattacher au backlog central.

| ID | Chantier | Priorité | Dépend de | Critères d’acceptation |
|---|---|---|---|---|
| **C-01** | Purge `.aistudio/` et règles `.gitignore` | **P0** | — | Dossier absent du dépôt ; `.gitignore` exclut `.aistudio/` ; `git ls-files` ne le remonte plus |
| **C-02** | Tri de `public/assets/aistudio/` | **P0** | C-01 | 17 photos déplacées vers un chemin propre ; 4 prompts supprimés ; moodboard dédupliqué ; `seed.ts` mis à jour |
| **C-03** | Retrait des dépendances inutilisées | **P0** | — | `@google/genai`, `express`, `dotenv` retirés ; build toujours vert |
| **C-04** | Nettoyage des traces AI Studio | **P1** | C-02 | README réécrit ; `metadata.json` absent ou neutre ; `.env.example` sans Gemini ; commentaire `DISABLE_HMR` traité |
| **C-05** | Résolution npm / bun | **P1** | C-03 | `bun.lock` absent ; `package-lock.json` présent ; README cohérent |
| **C-06** | Métadonnées du projet | **P1** | C-05 | `package.json` nommé `anbs-creart` ; version réelle ; README projet |
| **C-07** | Script de test opérationnel | **P1** | — | `npm test` exécute les 14 tests ; résultat documenté |
| **C-08** | **Décision sur le modèle de données** | **P0** | — | **DÉCIDÉ le 26/12 — option 2 : aligner le SQL sur le frontend.** Plan : [`DATA_MODEL_ALIGNMENT_PLAN.md`](DATA_MODEL_ALIGNMENT_PLAN.md) |
| **C-09** | Alignement des types et du schéma | **P1** | C-08 | Énumérations et colonnes concordantes ; tests de contrat |
| **C-10** | Client Supabase centralisé | **P1** | C-08, C-09 | Client unique ; variables d’environnement ; aucune clé `service_role` |
| **C-11** | Adaptateur `StoreAdapter` connecté | **P2** | C-10 | Mode `demo` et mode connecté explicites ; aucun comportement ambigu |
| **C-12** | Navigation par URL propres | **P1** | — | React Router ; routes `/catalogue`, `/produit/{slug}` ; 404 ; rechargement direct |
| **C-13** | SEO de base | **P2** | C-12 | Métadonnées par page ; `robots.txt` ; `sitemap.xml` ; canonical |
| **C-14** | Optimisation des images | **P2** | C-02 | WebP/AVIF ; variantes ; `loading="lazy"` ; dimensions explicites ; qualité préservée |
| **C-15** | Suppression des 6 images mortes | **P1** | — | `src/assets/images/` vide ou supprimé ; build vert |
| **C-16** | Séparation des contextes | **P2** | C-12 | `StoreContext` scindé ; aucune régression fonctionnelle |
| **C-17** | Découpage des gros composants | **P3** | C-16 | Aucun fichier > 800 lignes |
| **C-18** | Documentation des licences tierces | **P1** | — | Notices Corbel et React Bits présentes |
| **C-19** | Tests end-to-end | **P3** | C-07, C-12 | Playwright configuré ; scénarios de navigation et formulaires |
| **C-20** | Documentation technique | **P2** | C-01 à C-19 | README technique ; variables ; commandes ; procédures |

### Ordre recommandé

```text
Vague 1 — Assainissement      C-01, C-02, C-03, C-15
Vague 2 — Cohérence outillage C-05, C-06, C-07, C-18
Vague 3 — Décision de données C-08          ← validation humaine requise
Vague 4 — Connexion           C-09, C-10, C-11
Vague 5 — Navigation et SEO   C-12, C-13, C-14
Vague 6 — Structure           C-16, C-17, C-19, C-20
```

**C-08 est un point d’arrêt obligatoire** : aucune connexion Supabase ne peut
être engagée avant que le modèle de données cible soit tranché.

---

## 9. Ce que cet audit ne couvre pas

- **Le rendu visuel** — aucun navigateur.
- **Les performances réelles** — non mesurées.
- **L’accessibilité** — non testée.
- **La qualité du code ligne par ligne** — seule la structure a été examinée.
- **L’exécution des 14 tests** — aucune commande ne les lance.
- **La licence exacte de Corbel** — non vérifiable ici.

---

## 10. Sources

- `git log`, `git show cd8e021 --stat` — historique
- `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`, `.gitignore`, `.env.example`, `metadata.json` — configurations
- `src/App.tsx`, `src/context/StoreContext.tsx`, `src/types/index.ts`, `src/services/storageAdapter.ts`, `src/data/seed.ts` — cœur applicatif
- `supabase/migrations/0001_init.sql`, `0002_rls.sql` — modèle de données
- `src/utils/*.test.ts` — tests
- Mesure directe des images (dimensions et poids)
- [`NEW_FRONTEND_AUDIT.md`](NEW_FRONTEND_AUDIT.md) — audit précédent, dont un constat est corrigé en §D.1
- [`EXISTING_STATE_AUDIT.md`](../05-EXECUTION/EXISTING_STATE_AUDIT.md) — état du dépôt
