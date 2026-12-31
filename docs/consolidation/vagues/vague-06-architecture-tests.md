# Vague 6 — Structure et renforcement

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **NON DÉMARRÉE**
**Chantiers :** C-16, C-17, C-19, C-20

---

## 1. Objectifs

Renforcer la **maintenabilité, la testabilité et la lisibilité** du système.

---

## 2. Périmètre

| Chantier | Contenu |
|---|---|
| **C-16** | Séparation des contextes |
| **C-17** | Découpage des gros composants |
| **C-19** | Tests end-to-end |
| **C-20** | Documentation technique |

---

## 3. État actuel

| Élément | Constat |
|---|---|
| `StoreContext` | **630 lignes, 26 actions** |
| `CorbelAdminDashboard.tsx` | **2 148 lignes** |
| `SizeGuideDiagram.tsx` | 1 353 lignes |
| `Dock.tsx` | 1 211 lignes |
| `SizeGuideModal.tsx` | 1 025 lignes |
| Tests E2E | Aucun |
| Documentation technique | Absente |

---

## 4. Fichiers concernés

| Fichier | Action |
|---|---|
| `src/context/StoreContext.tsx` | Scission en contextes séparés |
| `src/components/admin/CorbelAdminDashboard.tsx` | Découpage |
| `src/components/size-guide/SizeGuideDiagram.tsx` | Découpage |
| `src/components/ui/Dock.tsx` | Découpage |
| `src/components/size-guide/SizeGuideModal.tsx` | Découpage |
| `playwright.config.ts` | Création |
| `tests/e2e/` | Création |
| `README.md` | Documentation technique |

---

## 5. Dépendances

| Dépendance | Nature |
|---|---|
| Vague 4 | Forte — la couche de données doit être stable |
| Vague 5 | Forte — la navigation doit être figée |

---

## 6. Travaux prévus

### C-16 — Contextes

- [ ] `NavigationContext`
- [ ] `SelectionContext`
- [ ] `AdminContext`
- [ ] `ToastContext`
- [ ] `SizeGuideContext`
- [ ] Aucune régression fonctionnelle

### C-17 — Découpage

- [ ] Aucun fichier > 800 lignes
- [ ] Préserver le comportement
- [ ] Préserver `StoreAdapter`

### C-19 — Tests E2E

- [ ] Installer Playwright avec npm
- [ ] Configurer
- [ ] Scénarios de navigation
- [ ] Scénarios de formulaires
- [ ] Scénarios de sélection

### C-20 — Documentation

- [ ] Structure du repository
- [ ] Prérequis
- [ ] Installation npm
- [ ] Variables d’environnement
- [ ] Configuration Supabase
- [ ] Mode démo
- [ ] Routes
- [ ] Scripts
- [ ] Tests
- [ ] Procédures de validation

---

## 7. Critères d’acceptation

| # | Critère | Vérification |
|---|---|---|
| 1 | `StoreContext` scindé | Revue |
| 2 | Aucune régression fonctionnelle | Tests |
| 3 | Aucun fichier > 800 lignes | `wc -l` |
| 4 | `StoreAdapter` préservé | Revue |
| 5 | Playwright configuré | Fichier |
| 6 | Scénarios de navigation exécutés | Sortie réelle |
| 7 | Scénarios de formulaires exécutés | Sortie réelle |
| 8 | Documentation technique complète | Document |

---

## 8. Contrainte connue

**Les CDN de navigateurs sont injoignables dans cet environnement.**

Playwright ne pourra pas être installé ni exécuté ici. Il devra l’être :
- en local, ou
- en intégration continue.

**Aucun test E2E ne sera déclaré réussi sans exécution réelle.**

---

## 9. Risques

| Risque | Gravité | Parade |
|---|---|---|
| Régression lors du découpage | **Élevé** | Tests avant/après |
| Sur-ingénierie | Moyen | Justification par problème observé |
| Perte de la logique existante | Moyen | Préserver les abstractions |
| Playwright non installable | Élevé | Documenter la contrainte |

---

## 10. Règle de préservation

**Préserver les abstractions pertinentes existantes, notamment
`StoreAdapter`.** Aucune couche supplémentaire sans besoin réel.

---

## 11. Résultats

*À compléter après exécution.*

---

## 12. Statut de validation

| Élément | État |
|---|---|
| Plan | À produire |
| Exécution | Non démarrée |
| Clôture du programme | Non autorisée |
