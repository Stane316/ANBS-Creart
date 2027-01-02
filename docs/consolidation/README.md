# Programme de consolidation — ANBS’ Créart

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit de référence :** `ac9a6e0`

---

## Objet

Ce dossier organise la **consolidation du socle frontend** en six vagues de
développement contrôlées.

Il part d’un constat établi : le socle visuel est **validé et conforme à la
direction T2**, mais l’application est **entièrement locale** — aucune donnée
ne quitte le navigateur, aucune URL n’est indexable, et le modèle de données
SQL n’est pas connecté.

L’objectif n’est pas de reconstruire l’interface. Il est de la rendre
**solide, fiable et exploitable**.

---

## Navigation

| Document | Contenu |
|---|---|
| [`00-programme-consolidation.md`](00-programme-consolidation.md) | Le programme : six vagues, dépendances, critères, risques |
| [`01-audit-etat-initial.md`](01-audit-etat-initial.md) | Vérification de la cohérence entre le bilan et le dépôt |
| [`vagues/`](vagues/) | Un document par vague |
| [`vagues/vague-03-modele-donnees.md`](vagues/vague-03-modele-donnees.md) | C-08 — modèle de données (livré) |
| [`vagues/vague-04-supabase.md`](vagues/vague-04-supabase.md) | C-09 à C-11 — Supabase (livré, 2 points ouverts) |
| [`decisions/`](decisions/) | Décisions techniques archivées (ADR) |
| [`suivi/backlog-consolidation.md`](suivi/backlog-consolidation.md) | Backlog des 20 chantiers |
| [`suivi/journal-interventions.md`](suivi/journal-interventions.md) | Journal chronologique des interventions |

---

## Documents liés, hors de ce dossier

Ces documents existent déjà et **ne sont pas déplacés** :

| Document | Rôle |
|---|---|
| [`../03-TECHNICAL/CONSOLIDATION_AUDIT.md`](../03-TECHNICAL/CONSOLIDATION_AUDIT.md) | Audit initial du socle |
| [`../03-TECHNICAL/NEW_FRONTEND_AUDIT.md`](../03-TECHNICAL/NEW_FRONTEND_AUDIT.md) | Premier audit, dont un constat est corrigé |
| [`../03-TECHNICAL/DATA_MODEL_ALIGNMENT_PLAN.md`](../03-TECHNICAL/DATA_MODEL_ALIGNMENT_PLAN.md) | Plan d’alignement du modèle de données |
| [`../05-EXECUTION/EXISTING_STATE_AUDIT.md`](../05-EXECUTION/EXISTING_STATE_AUDIT.md) | État du dépôt après nettoyage |
| [`../05-EXECUTION/REPOSITORY_CLEANUP_LOG.md`](../05-EXECUTION/REPOSITORY_CLEANUP_LOG.md) | Journal du nettoyage |

---

## Règles du programme

1. **Une vague à la fois.** Aucune vague suivante n’est lancée sans bilan et validation.
2. **Le socle visuel est préservé.** Aucune modification esthétique arbitraire.
3. **`main` est intouchable.** Aucun commit, aucun merge, aucun push.
4. **npm est le seul gestionnaire de paquets.**
5. **Aucune migration destructive sans validation.**
6. **Aucun test déclaré réussi sans exécution réelle.**
7. **Aucune fonctionnalité déclarée terminée sans preuve.**

---

## État d’avancement

| Vague | Statut |
|---|---|
| 1 — Assainissement | **Terminée** — build et typecheck verts, **revue visuelle requise** |
| 2 — Outillage et fiabilisation | **Terminée** — `npm ci`, 14/14 tests, build verts. C-18 clos par D-18.1 et D-18.2 |
| 3 — Modèle de données métier | **Décidé** — 13 points validés, migrations `0003` à `0007` écrites. **Exécution en attente** (§16) |
| 4 — Intégration Supabase | Non démarrée |
| 5 — Navigation, SEO et performance | Non démarrée |
| 6 — Structure et renforcement | Non démarrée |

> Ce tableau est la seule source d’état. Il est mis à jour à chaque bilan de
> vague, jamais à l’anticipation.
