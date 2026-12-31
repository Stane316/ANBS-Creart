# Vague 3 — Modèle de données métier

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **NON DÉMARRÉE**
**Chantier :** C-08
**Décision :** [ADR-001](../decisions/ADR-001-modele-donnees-metier.md) — **ACCEPTÉE**

---

## 1. Objectifs

Produire un modèle de données **documenté et validé** avant tout branchement.

**Décision acquise :** option 2 — aligner le SQL sur le frontend et sur la
réalité du métier de Vina. Cette décision n’est plus une question ouverte.

---

## 2. Périmètre

| Travail | Contenu |
|---|---|
| Cartographie | Entités métier et relations |
| Comparaison | Types TypeScript ↔ structures SQL |
| Divergences | Résolution au cas par cas |
| Migrations | Conception — **pas application** |
| Relations | Clés étrangères, cardinalités |
| Contraintes | `check`, `unique`, `not null` |
| Statuts | Transitions autorisées |
| Finances | Modélisation des acomptes et soldes |
| Droits | Rôles et politiques RLS |

---

## 3. Fichiers concernés

| Fichier | Rôle |
|---|---|
| `src/types/index.ts` | Référence fonctionnelle |
| `supabase/migrations/0001_init.sql` | Schéma actuel |
| `supabase/migrations/0002_rls.sql` | 30 politiques RLS |
| `supabase/seed.sql` | **Défaut connu** |
| Nouvelles migrations `0003` à `0005` | À concevoir |

---

## 4. Défaut bloquant connu

**`supabase/seed.sql` ne peut pas s’exécuter.**

Il insère la colonne `is_illustrative` dans la table `categories`, colonne qui
n’existe pas dans `0001_init.sql`.

**Correction obligatoire**, indépendante de la décision ADR-001.

---

## 5. Dépendances

| Dépendance | Nature |
|---|---|
| Vague 2 | Forte — tests de contrat |
| **Bloque la vague 4** | **Absolue** |

---

## 6. Travaux prévus

### 6.1 Cartographie des entités

- [ ] Lister chaque entité métier
- [ ] Définir les relations et cardinalités
- [ ] Identifier les entités absentes d’un côté

### 6.2 Comparaison TypeScript ↔ SQL

- [ ] Tableau de correspondance champ par champ
- [ ] Identifier les divergences restantes
- [ ] Trancher chaque divergence

### 6.3 Conception des migrations

- [ ] `0003_align_frontend_model.sql` — colonnes et enums
- [ ] `0004_replace_request_enums.sql` — recréation des enums
- [ ] `0005_fix_seed.sql` — correction du défaut

### 6.4 Statuts et transitions

- [ ] Définir la machine à états des demandes
- [ ] Définir les transitions autorisées
- [ ] Définir qui peut effectuer chaque transition

### 6.5 Données financières

- [ ] Modéliser `FinancialRecord`
- [ ] Définir les contraintes (acompte ≤ prix convenu)
- [ ] Définir les droits d’accès

### 6.6 Politiques RLS

- [ ] Vérifier les 30 politiques existantes
- [ ] Adapter celles touchées par les changements d’enum
- [ ] Ajouter les politiques manquantes

---

## 7. Critères d’acceptation

| # | Critère | Vérification |
|---|---|---|
| 1 | Chaque entité frontend a un équivalent SQL | Tableau |
| 2 | Chaque énumération est alignée | Tableau |
| 3 | Les transitions de statut sont définies | Machine à états |
| 4 | Les données financières sont modélisées | Schéma |
| 5 | Les politiques RLS couvrent chaque table | Matrice |
| 6 | Le défaut `seed.sql` est corrigé | Script exécutable |
| 7 | **Le modèle est validé par l’humain** | **Validation explicite** |

---

## 8. Tests

| Test | Méthode |
|---|---|
| Script SQL exécutable | Exécution sur une base de test |
| Contrat TypeScript ↔ SQL | Tests automatisés (à concevoir) |
| Transitions de statut | Tests unitaires |
| Politiques RLS | Tests avec rôles différents |

**Aucune migration ne sera appliquée à une base réelle sans validation.**

---

## 9. Risques

| Risque | Gravité | Parade |
|---|---|---|
| Modification d’énumérations PostgreSQL | **Élevé** | Fenêtre de maintenance ; sauvegarde |
| Perte de données | Faible | Aucune donnée de production |
| Divergence persistante | Moyen | Tests de contrat |
| RLS à recréer | Moyen | Vérification des 30 politiques |

---

## 10. Validation humaine

**OBLIGATOIRE ET BLOQUANTE.**

| Élément | Statut |
|---|---|
| Quatre exceptions de l’ADR-001 | À valider |
| Correspondance des statuts | À valider |
| Ordre d’exécution des migrations | À valider |
| **Application des migrations** | **À valider — aucune migration destructive sans accord** |

---

## 11. Résultats

*À compléter après exécution.*

---

## 12. Statut de validation

| Élément | État |
|---|---|
| Décision de principe | **Acceptée** |
| Plan détaillé | Produit — [`DATA_MODEL_ALIGNMENT_PLAN.md`](../../03-TECHNICAL/DATA_MODEL_ALIGNMENT_PLAN.md) |
| Exécution | Non démarrée |
| **Passage à la vague 4** | **Non autorisé** |
