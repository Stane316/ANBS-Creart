# Vague 2 — Outillage et fiabilisation

**Version :** 1.1
**Date :** 26 décembre 2026 (UTC)
**Statut :** **TERMINÉE — un point bloquant relevé (C-18 / Corbel)**
**Chantiers :** C-05, C-06, C-07, C-18

---

## 1. Objectifs

Rendre le projet **outillé, testable et correctement identifié**.

---

## 2. Périmètre

| Chantier | Élément | État initial |
|---|---|---|
| **C-05** | npm / Bun | `bun.lock` présent, `package-lock.json` absent |
| **C-06** | Métadonnées | `package.json` → `"react-example"`, version `0.0.0` |
| **C-07** | Scripts de test | 14 tests, **aucun script** |
| **C-18** | Licences tierces | Aucune notice |

---

## 3. Fichiers concernés

| Fichier | Action | État |
|---|---|---|
| `bun.lock` | Suppression | Fait |
| `package-lock.json` | Génération via `npm install` | Fait (vague 1) |
| `package.json` | Nom, version, scripts | Fait |
| `README.md` | Réécriture — modèle AI Studio actuel | Fait |
| `LICENSES.md` | Création — notices tierces | Fait |
| `.gitignore` | Règle anti-retour de `bun.lock` | Fait |
| `src/components/ui/Dock.tsx` | Notice de provenance | Fait |

---

## 4. Dépendances

| Dépendance | Nature |
|---|---|
| Vague 1 | Forte — le dépôt doit être nettoyé |
| Prérequis pour la vague 3 | Fort — les tests de contrat exigent un runner |

---

## 5. Travaux prévus

### C-05 — npm

- [x] Supprimer `bun.lock`
- [x] `rm -rf node_modules && npm install`
- [x] Vérifier la génération de `package-lock.json`
- [x] Tester `npm ci` sur une installation propre
- [x] Mettre à jour le README

### C-06 — Métadonnées

- [x] `name` → `anbs-creart`
- [x] `version` → `0.1.0`
- [x] `description` → description du projet
- [x] Scripts cohérents avec les outils installés

### C-07 — Tests

- [x] Comprendre les 14 tests existants **avant** de les modifier
- [x] Documenter leur couverture (§9.3)
- [x] Ajouter un script `test` utilisant `tsx`
- [x] Exécuter et documenter le résultat réel

### C-18 — Licences

- [ ] Identifier la licence de **Corbel** (21st.dev) — **échec, voir §12**
- [x] Documenter **React Bits** — MIT + Commons Clause
- [x] Vérifier la conformité de l’usage de `Dock.tsx`
- [x] Créer le fichier de notices

---

## 6. Critères d’acceptation

| # | Critère | Vérification | Résultat |
|---|---|---|---|
| 1 | `bun.lock` absent | `ls` | **OK** |
| 2 | `package-lock.json` présent | `ls` | **OK** |
| 3 | `npm ci` fonctionne | Exécution | **OK** — 0 vulnérabilité |
| 4 | README prescrit npm uniquement | Lecture | **OK** |
| 5 | `package.json` nommé `anbs-creart` | Lecture | **OK** |
| 6 | Version réelle | Lecture | **OK** — `0.1.0` |
| 7 | `npm test` exécute les 14 tests | **Sortie d’exécution** | **OK** — 14/14 |
| 8 | Couverture documentée | Tableau | **OK** — §9.3 |
| 9 | Aucun test désactivé | Revue | **OK** — aucun `skip` ni `todo` |
| 10 | Notices tierces présentes | Fichier | **Partiel** — Corbel manquant |

---

## 7. Tests

| Test | Méthode | Résultat |
|---|---|---|
| Installation propre | `npm ci` | **OK** |
| Tests unitaires | `npm test` | **14/14** |
| Typecheck | `npm run typecheck` | **OK** — exit 0 |
| Build | `npm run build` | **OK** — 2150 modules |
| Chaîne complète | `npm run verify` | **OK** — exit 0 |

---

## 8. Risques

| Risque | Parade | Constat |
|---|---|---|
| `npm install` échoue sur une version | Vérifier les versions déclarées | Conflit `esbuild` déjà corrigé en vague 1 |
| Les 14 tests échouent | Les documenter tels quels, ne pas les masquer | Ils **passent**, mais exigeaient `tsx` |
| Licence Corbel inconnue | Bloquer C-18 jusqu’à clarification | **Bloquant confirmé** — voir §12 |

---

## 9. Résultats

**Exécutés le 26 décembre 2026.**

### 9.1 C-05 — npm

| Action | Détail |
|---|---|
| `bun.lock` supprimé | `git rm` — fichier absent du disque et de l’index |
| Règle `.gitignore` | `bun.lock` et `bun.lockb` ajoutés pour empêcher le retour |
| `package-lock.json` | Présent et suivi par Git |
| `npm ci` | **Exécuté avec succès** — 63 paquets, 0 vulnérabilité |

### 9.2 C-06 — Métadonnées

`package.json` avant / après :

| Champ | Avant | Après |
|---|---|---|
| `name` | `react-example` | `anbs-creart` |
| `version` | `0.0.0` | `0.1.0` |
| `description` | *absente* | Description de l’atelier |
| `scripts` | 5 | 8 |

**Scripts après modification :**

| Script | Commande | Remarque |
|---|---|---|
| `dev` | `vite --port=3000 --host=0.0.0.0` | Inchangé |
| `build` | `vite build` | Inchangé |
| `preview` | `vite preview` | Inchangé |
| `clean` | `rm -rf dist` | **Corrigé** — référençait `server.js`, fichier inexistant |
| `lint` | `tsc --noEmit` | Conservé par compatibilité |
| `typecheck` | `tsc --noEmit` | **Nouveau** — nom exact de l’opération |
| `test` | `tsx --test "src/**/*.test.ts"` | **Nouveau** |
| `verify` | `typecheck && test && build` | **Nouveau** |

> **`lint` n’est pas un linter.** Il exécute `tsc --noEmit`. Aucun linter
> (ESLint) n’est installé. Le nom est conservé pour ne rien casser ;
> `typecheck` est le nom exact. Voir §12, point 6.

### 9.3 C-07 — Tests

**Constat initial :** les 14 tests existaient mais **n’étaient jamais
exécutables** — aucun script ne les lançait.

**Cause racine identifiée :** les fichiers de test importent des modules
TypeScript **sans extension** :

```ts
// src/utils/sizeGuide.test.ts
import { cmToIn, formatMeasure } from './sizeGuide';
```

`node --test` seul échoue sur ces imports :

```text
Error [ERR_MODULE_NOT_FOUND]: Cannot find module
'/home/user/ANBS-Creart/src/utils/sizeGuide'
imported from .../src/utils/sizeGuide.test.ts
```

Le runner `tsx`, déjà présent en dépendance de développement, résout ces
imports. C’est donc `tsx --test` qui a été retenu.

**Aucun test n’a été modifié, désactivé ou sauté.** Aucun `skip`, aucun `todo`.

**Couverture — 14 tests, 20 fonctions :**

| Fichier | Tests | Ce qui est couvert |
|---|---:|---|
| `src/utils/logic.test.ts` | 8 | Prix FCFA, totaux du panier, solde financier, statut de paiement, filtrage et tri du catalogue, URL et messages WhatsApp, validation des formulaires, métriques du tableau de bord |
| `src/utils/sizeGuide.test.ts` | 4 | Conversions cm / pouces, recommandation de taille haut, bonnet et jupe |
| `src/utils/adminAuth.test.ts` | 2 | Connexion démo : identifiants valides, refus avec message en français |

**Fonctions testées :** `buildCustomRequestWhatsAppMessage`,
`buildSelectionWhatsAppMessage`, `buildWhatsAppUrl`, `calculateCartTotals`,
`calculateFinancialBalance`, `cmToIn`, `computeDashboardMetrics`,
`derivePaymentStatus`, `filterAndSortProducts`, `formatMeasure`, `formatPrice`,
`formatRange`, `inToCm`, `recommendHatSize`, `recommendSkirtSize`,
`recommendTopSize`, `slugify`, `validateCustomRequestForm`,
`validateDemoAdminLogin`, `validateProductForm`.

**Résultat :**

```text
# tests 14
# pass 14
# fail 0
# skipped 0
# todo 0
```

> **Couverture restreinte.** Les tests portent sur la logique métier pure.
> **Aucun composant React, aucune page, aucune navigation n’est couverte.**
> Les tests end-to-end sont planifiés en vague 6 (C-19).

### 9.4 C-18 — Licences

Création de `LICENSES.md` à la racine.

**Code tiers intégré au dépôt :**

| Composant | Source | Volume | Licence |
|---|---|---:|---|
| Dock | React Bits | 1 734 l. | MIT + Commons Clause |
| Corbel | 21st.dev, @codeandchill | 3 691 l. | **Non identifiée** |

**Licences npm — lues dans les paquets installés, pas déduites :**

Deux licences sortent du lot habituel et auraient été fausses si elles
avaient été supposées MIT :

| Paquet | Licence réelle |
|---|---|
| `lucide-react` | **ISC** |
| `typescript` | **Apache-2.0** |

Les douze autres paquets sont sous MIT.

**Action de conformité réalisée :** une notice de provenance a été ajoutée en
tête de `src/components/ui/Dock.tsx` (source, copyright, licence, ce qui est
autorisé et interdit). Le fichier n’en portait **aucune**.

**Distinction importante :** `src/components/ui/AtelierMotion.tsx` est
**inspiré** de React Bits mais **réécrit nativement** — le commentaire du
fichier le précise. Aucun code de React Bits n’y est présent, aucune notice
n’y est due.

---

## 10. Statut de validation

| Élément | État |
|---|---|
| Plan | **Validé et exécuté** |
| Exécution | **Terminée** — 3 chantiers sur 4 |
| Build | **Vert** |
| Typecheck | **Vert** |
| Tests | **14/14** |
| `npm ci` | **Vert** |
| C-18 | **Partiel** — licence Corbel non identifiée |
| Bilan | Produit (§9) |
| **Passage à la vague 3** | **Non autorisé** — validation requise |

---

## 11. Ce qui a été délibérément non fait

Ces points sont **hors du périmètre C-05/C-06/C-07/C-18**. Ils sont signalés
pour décision, pas corrigés.

| # | Point | Pourquoi pas corrigé |
|---|---|---|
| 1 | Plugin mort dans `vite.config.ts` | Voir §12 |
| 2 | `.env.example` obsolète | Voir §12 |
| 3 | `metadata.json` obsolète | Voir §12 |
| 4 | `autoprefixer` inutilisé | Voir §12 |
| 5 | Outils de build en `dependencies` | Voir §12 |
| 6 | Aucun linter installé | Voir §12 |

---

## 12. Points signalés — nécessitant une décision

| # | Point | Gravité | Détail |
|---|---|---|---|
| 1 | **Licence de Corbel inconnue** | **Élevée** | 3 691 lignes de code tiers sans licence identifiable. Recherche GitHub sur `@codeandchill` : 9 dépôts, aucun nommé Corbel. `21st.dev` injoignable. **Bloque la clôture de C-18.** |
| 2 | **Aucun fichier `LICENSE` à la racine** | Moyenne | Décision à prendre : propriétaire, open source, ou aucun. Nécessite validation humaine. |
| 3 | Plugin mort dans `vite.config.ts` | Faible | `copy-unbundled-src-assets` copie `src/assets/` vers `dist/`. **Ce dossier a été supprimé en vague 1.** Le `fs.existsSync` le rend inoffensif mais mort. Le commentaire dit « Do not remove ». |
| 4 | `.env.example` obsolète | Faible | Mentionne `GEMINI_API_KEY`, sans effet depuis le retrait de `@google/genai`, et `APP_URL`. Le code source n’utilise **aucune** variable d’environnement. |
| 5 | `metadata.json` obsolète | Faible | Déclare `MAJOR_CAPABILITY_SERVER_SIDE_GEMINI_API` — capacité supprimée. |
| 6 | `autoprefixer` inutilisé | Faible | Aucun `postcss.config`, et Tailwind v4 gère les préfixes via `@tailwindcss/vite`. Aucune référence ailleurs. |
| 7 | Outils de build en `dependencies` | Faible | `vite`, `@vitejs/plugin-react`, `@tailwindcss/vite`, `tailwindcss` sont des outils de build. Aucun déploiement n’existant, le déplacement est sans risque immédiat — mais c’est un choix à assumer. |
| 8 | Aucun linter installé | Faible | `npm run lint` exécute `tsc --noEmit`. ESLint n’est pas installé. |
| 9 | Bundle JS de 653 Ko | Moyenne | gzip 195 Ko. Reporté à C-14 (vague 5). |
| 10 | Rendu visuel non vérifié | **Élevée** | Aucun navigateur disponible. Revue humaine requise. |

---

## 13. Prochaine vague

**Vague 3 — Modèle de données (C-08).**

> **Point d’arrêt obligatoire.** La décision C-08 est déjà validée —
> **option 2** : aligner le SQL sur le frontend, avec quatre exceptions
> documentées dans `decisions/ADR-001-modele-donnees-metier.md`.
>
> La vague 3 **modifie le schéma PostgreSQL**. Elle exige une sauvegarde et
> une fenêtre de maintenance. **Ne pas démarrer sans validation explicite.**
