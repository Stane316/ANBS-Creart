# Vague 4 — Intégration Supabase

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **NON DÉMARRÉE**
**Chantiers :** C-09, C-10, C-11

---

## 1. Objectifs

Connecter réellement l’application à Supabase, en conservant une séparation
nette entre l’interface, la logique métier et l’accès aux données.

---

## 2. Périmètre

| Chantier | Contenu |
|---|---|
| **C-09** | Alignement des types et du schéma |
| **C-10** | Client Supabase centralisé |
| **C-11** | Adaptateur connecté |

---

## 3. Fichiers concernés

| Fichier | Action |
|---|---|
| `package.json` | Ajout de `@supabase/supabase-js` |
| `.env.example` | Variables Supabase |
| `src/data/supabase/` | Nouveau — client et repositories |
| `src/services/storageAdapter.ts` | Nouvelle implémentation connectée |
| `src/types/index.ts` | Alignement sur le schéma validé |

---

## 4. Dépendances

| Dépendance | Nature |
|---|---|
| **Vague 3 validée** | **Absolue** |
| Vague 2 | Tests de contrat |

---

## 5. Travaux prévus

### C-09 — Alignement

- [ ] Types TypeScript alignés sur le schéma validé
- [ ] Tests de contrat exécutables

### C-10 — Client centralisé

- [ ] Un seul fichier de client
- [ ] Configuration par variables d’environnement
- [ ] `.env.example` cohérent
- [ ] Gestion explicite des erreurs
- [ ] Repositories par domaine fonctionnel

### C-11 — Adaptateur connecté

- [ ] Implémentation de `StoreAdapter` connectée
- [ ] Mode démo conservé et **explicitement identifiable**
- [ ] Aucun comportement ambigu

---

## 6. Règles de sécurité

| Règle | Vérification |
|---|---|
| **Aucune clé `service_role` côté client** | Revue systématique |
| Clés publiques uniquement | Revue |
| RLS correctement configurée | Tests avec rôles |
| Aucun secret commité | Scan |

---

## 7. Critères d’acceptation

| # | Critère | Vérification |
|---|---|---|
| 1 | Un seul client Supabase | Revue |
| 2 | Configuration par variables d’environnement | `.env.example` |
| 3 | Aucune clé `service_role` côté client | **Revue de code** |
| 4 | Séparation interface / données | Architecture |
| 5 | Mode démo explicite et identifiable | Indicateur visible |
| 6 | Aucun comportement ambigu | Test |
| 7 | Parcours lecture vérifié | Exécution |
| 8 | Parcours écriture vérifié | Exécution |
| 9 | Gestion d’erreurs | Scénarios testés |

---

## 8. Tests

| Test | Méthode |
|---|---|
| Lecture catalogue | Exécution réelle |
| Écriture demande | Exécution réelle |
| Erreur réseau | Simulation |
| Mode démo | Bascule explicite |
| RLS | Tests avec rôles différents |

**Contrainte :** les tests réels exigent un projet Supabase. Ils ne peuvent
pas être exécutés dans cet environnement sans configuration externe.

---

## 9. Risques

| Risque | Gravité | Parade |
|---|---|---|
| **Exposition d’un secret** | **Critique** | Revue systématique ; scan |
| Comportement ambigu démo / connecté | Élevé | Indicateur explicite |
| Divergence avec le schéma | Moyen | Tests de contrat |
| Dépendance à un service externe | Moyen | Mode démo conservé |

---

## 10. Validation humaine

**Requise avant la première connexion réelle.**

---

## 11. Résultats

*À compléter après exécution.*

---

## 12. Statut de validation

| Élément | État |
|---|---|
| Plan | À produire |
| Exécution | Non démarrée |
| **Prérequis vague 3** | **Non satisfait** |
