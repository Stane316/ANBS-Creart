# Vague 2 — Outillage et fiabilisation

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **NON DÉMARRÉE**
**Chantiers :** C-05, C-06, C-07, C-18

---

## 1. Objectifs

Rendre le projet **outillé, testable et correctement identifié**.

---

## 2. Périmètre

| Chantier | Élément | État actuel |
|---|---|---|
| **C-05** | npm / Bun | `bun.lock` présent, `package-lock.json` absent |
| **C-06** | Métadonnées | `package.json` → `"react-example"`, version `0.0.0` |
| **C-07** | Scripts de test | 14 tests, **aucun script** |
| **C-18** | Licences tierces | Aucune notice |

---

## 3. Fichiers concernés

| Fichier | Action |
|---|---|
| `bun.lock` | Suppression |
| `package-lock.json` | Génération via `npm install` |
| `package.json` | Nom, version, scripts |
| `README.md` | Réécriture — modèle AI Studio actuel |
| `LICENSES.md` ou équivalent | Création — notices tierces |

---

## 4. Dépendances

| Dépendance | Nature |
|---|---|
| Vague 1 | Forte — le dépôt doit être nettoyé |
| Prérequis pour la vague 3 | Fort — les tests de contrat exigent un runner |

---

## 5. Travaux prévus

### C-05 — npm

- [ ] Supprimer `bun.lock`
- [ ] `rm -rf node_modules && npm install`
- [ ] Vérifier la génération de `package-lock.json`
- [ ] Tester `npm ci` sur un clone propre
- [ ] Mettre à jour le README

### C-06 — Métadonnées

- [ ] `name` → `anbs-creart`
- [ ] `version` → valeur réelle
- [ ] `description` → description du projet
- [ ] Scripts cohérents avec les outils installés

### C-07 — Tests

- [ ] Comprendre les 14 tests existants **avant** de les modifier
- [ ] Documenter leur couverture
- [ ] Ajouter un script `test` utilisant `node:test`
- [ ] Exécuter et documenter le résultat réel

### C-18 — Licences

- [ ] Identifier la licence de **Corbel** (21st.dev)
- [ ] Documenter **React Bits** — MIT + Commons Clause
- [ ] Vérifier la conformité de l’usage de `Dock.tsx`
- [ ] Créer le fichier de notices

---

## 6. Critères d’acceptation

| # | Critère | Vérification |
|---|---|---|
| 1 | `bun.lock` absent | `ls` |
| 2 | `package-lock.json` présent | `ls` |
| 3 | `npm ci` fonctionne | Exécution |
| 4 | README prescrit npm uniquement | Lecture |
| 5 | `package.json` nommé `anbs-creart` | Lecture |
| 6 | Version réelle | Lecture |
| 7 | `npm test` exécute les 14 tests | **Sortie d’exécution** |
| 8 | Couverture documentée | Tableau |
| 9 | Aucun test désactivé | Revue |
| 10 | Notices tierces présentes | Fichier |

---

## 7. Tests

| Test | Méthode |
|---|---|
| Installation propre | `npm ci` |
| Tests unitaires | `npm test` |
| Build | `npm run build` |

---

## 8. Risques

| Risque | Parade |
|---|---|
| `npm install` échoue sur une version | Vérifier les versions déclarées |
| Les 14 tests échouent | Les documenter tels quels, ne pas les masquer |
| Licence Corbel inconnue | Bloquer C-18 jusqu’à clarification |

---

## 9. Résultats

*À compléter après exécution.*

---

## 10. Statut de validation

| Élément | État |
|---|---|
| Plan | À produire |
| Exécution | Non démarrée |
| Passage à la vague 3 | Non autorisé |
