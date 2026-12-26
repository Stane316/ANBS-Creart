# Roadmap de développement — ANBS’ Créart

**Version :** 1.0 — phase F
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Prérequis :** [`PRODUCT_BACKLOG_AUDIT.md`](../01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md), [`PRODUCT_GAP_ANALYSIS.md`](../01-PRODUCT/PRODUCT_GAP_ANALYSIS.md)
**Plan détaillé :** [`SPRINT_PLAN.md`](SPRINT_PLAN.md)

> **Règle.** Cette roadmap organise l’exécution. Elle ne modifie pas le
> périmètre du Product Backlog. Les propositions de changement de périmètre
> sont dans
> [`PRODUCT_GAP_ANALYSIS.md`](../01-PRODUCT/PRODUCT_GAP_ANALYSIS.md) §8 et
> attendent une validation humaine.

---

## 1. Vision d’ensemble

### 1.1 Où nous en sommes

| Couche | État |
|---|---|
| Socle technique | **Amorcé** — Vite, TypeScript, React, Tailwind, ESLint, vitest (phase D) |
| Formulaire de personnalisation | **Partiel** — préparation locale du message (P2-B05) |
| Modèle de données | **Conceptuel** — aucune migration, aucun schéma réel |
| Authentification | **Absent** |
| Catalogue | **Absent** |
| Panier | **Absent** |
| Demande serveur | **Absent** |
| Administration | **Absent** |
| WhatsApp | **Absent** — lien désactivé faute de destination |
| Qualité | **Partielle** — 36 tests, mais aucun test visuel, E2E ou d’intégration |
| Exploitation | **Absent** |

### 1.2 Ce que la MVP doit permettre

Un visiteur doit pouvoir :

1. **Découvrir** la marque et comprendre l’offre.
2. **Explorer** les créations disponibles.
3. **Consulter** le détail d’une création.
4. **Sélectionner** plusieurs créations.
5. **Préparer** une demande commerciale.
6. **Transmettre** la demande via WhatsApp.
7. **Soumettre** une demande de création personnalisée.

Vina doit pouvoir :

8. **Administrer** le catalogue et les médias.
9. **Consulter** et **suivre** les demandes.
10. **Mettre à jour** les statuts de traitement.

### 1.3 Principe directeur

**Construire la structure complète avec des données de démonstration clairement marquées, et prévoir des points de configuration explicites pour les contenus réels.**

Ce principe permet de :

- Avancer sans attendre que Vina fournisse toutes les règles métier.
- Vérifier chaque incrément par des tests.
- Remplacer les données de démonstration par les données réelles sans ré-architecturer.
- Ne jamais présenter du contenu fictif comme réel.

---

## 2. Priorité métier vs ordre technique

### 2.1 Ordre validé en G3 (priorité métier)

```text
décisions → socle catalogue et médias → demande et administration
→ intégrations et hébergement → qualité, sécurité et sauvegardes → évolutions
```

Cet ordre est **documentaire**. Il dit quoi spécifier en premier.

### 2.2 Ordre technique proposé

```text
socle de données et d'authentification
→ design system et composants
→ catalogue et médias
→ panier et demande
→ administration
→ transmission WhatsApp
→ exploitation et déploiement
```

Cet ordre est **d’exécution**. Il dit quoi construire en premier.

### 2.3 Pourquoi l’ordre diffère

| Écart | Raison |
|---|---|
| Le socle technique précède le catalogue | Le catalogue a besoin d’un modèle de données, d’une API et de composants. Sans eux, il n’y a rien à afficher. |
| L’authentification précède l’administration | L’administration exige des rôles et des permissions (P2-B08). |
| Le panier précède la demande | La demande est un instantané du panier (D-34). |
| La qualité accompagne chaque story | Elle n’est pas un sprint final (P2-B10 transformée en critères transversaux). |
| L’hébergement précède le déploiement | Q-606 doit être résolu avant de déployer. |

### 2.4 Ce qui ne change pas

- Les décisions D-13 à D-52 restent applicables.
- Les questions ouvertes Q-101 à Q-115 restent ouvertes.
- P2-B13 reste exclu.
- Aucune règle métier n’est inventée.

---

## 3. Graphe de dépendances d’exécution

```text
┌─────────────────────────────────────────────────────────────┐
│ SPRINT 1 — Socle de données et d'authentification           │
│ Modèle de données · Auth · Rôles · API · Environnements     │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ SPRINT 2 — Design system et composants                      │
│ Tokens · Primitives · États · Accessibilité intégrée        │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ SPRINT 3 — Catalogue et médias                              │
│ Catégories · Fiches · Médias · États vides · SEO de base    │
└──────────────────────────┬──────────────────────────────────┘
                           │
              ┌────────────┴────────────┐
              ▼                         ▼
┌──────────────────────┐   ┌──────────────────────────────┐
│ SPRINT 4 — Panier    │   │ (parallèle possible)         │
│ et demande           │   │                              │
└──────────┬───────────┘   └──────────────────────────────┘
           │
           ▼
┌─────────────────────────────────────────────────────────────┐
│ SPRINT 5 — Administration                                   │
│ Listes · Détails · Statuts · Gestion catalogue/médias       │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ SPRINT 6 — Transmission WhatsApp                            │
│ Récapitulatif stable · Click-to-chat · Cloud API (si Q-607) │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────┐
│ SPRINT 7 — Exploitation et déploiement                      │
│ Sauvegardes · Runbook · Performance · A11y · Déploiement    │
└─────────────────────────────────────────────────────────────┘
```

---

## 4. Les sept sprints proposés

### Vue synthétique

| # | Nom | Objectif en une phrase | Stories principales | Bloquant externe |
|---|---|---|---|---|
| 1 | Socle de données et d’authentification | Avoir une base de données, une authentification et une API fonctionnelles | P2-B08, P2-B15, P2-B16, P2-B17 | Q-110 (rôles) |
| 2 | Design system et composants | Avoir une bibliothèque de composants réutilisables et accessibles | P2-B18 + critères transversaux P2-B10 | — |
| 3 | Catalogue et médias | Afficher des créations avec catégories, fiches et médias | P2-B02, P2-B03, P2-B20 | Q-101 à Q-106, Q-113 |
| 4 | Panier et demande | Permettre de sélectionner et de préparer une demande | P2-B04, P2-B05, P2-B06 (partielle) | Q-205/Q-503 |
| 5 | Administration | Permettre à Vina de gérer catalogue, médias et demandes | P2-B06 (reste) + procédure P2-B09 | Q-112, Q-108 |
| 6 | Transmission WhatsApp | Transmettre une demande via WhatsApp | P2-B07 | Q-607 |
| 7 | Exploitation et déploiement | Mettre en production de manière sûre et maintenable | P2-B11, P2-B12, P2-B19, P2-B21 | Q-604, Q-606 |

### Pourquoi sept et pas trois

La roadmap documentaire prévoit trois sprints (01, 02, 03). Ils portent sur la **spécification**, pas sur l’**implémentation**. Une fois la spécification faite, l’implémentation révèle des prérequis techniques que la spécification ne portait pas :

- Le modèle de données (aucune story ne le porte explicitement).
- La couche API (aucune story ne la spécifie).
- La bibliothèque de composants (aucune story ne la prévoit).

Ces trois prérequis représentent à eux seuls deux sprints. Les cinq autres correspondent aux capacités fonctionnelles du produit.

**Le nombre n’est pas un dogme.** Il peut être ajusté après validation du plan.

---

## 5. Ce qui peut être construit maintenant

### 5.1 Sans dépendance externe

| Capacité | Pourquoi c’est possible |
|---|---|
| Modèle de données | Le schéma conceptuel existe ; les migrations peuvent être écrites |
| Authentification | Supabase Auth est retenu (D-27) ; la configuration locale est possible |
| Composants UI | Le Design System définit les principes ; les primitives peuvent être créées |
| Structure catalogue | Les catégories et fiches peuvent être construites avec des données de démonstration |
| Panier | La persistance serveur est validée (D-34) ; le mécanisme peut être implémenté |
| Formulaire | P2-B05 est partiellement fait ; il peut être complété |
| Administration | La structure peut être construite avec des données de démonstration |
| Tests et qualité | Les outils sont en place ; ils peuvent être étendus |

### 5.2 Avec des données de démonstration marquées

| Contenu | Marquage |
|---|---|
| Catégories | `illustrative: true` + mention visible |
| Créations | `illustrative: true` + mention visible |
| Prix | Aucun prix affiché tant que Q-102 n’est pas résolu |
| Lots | `illustrative: true` (déjà en place) |
| Médias | Aucun média réel ; placeholders explicites |

### 5.3 Bloqué jusqu’à résolution externe

| Élément | Bloquant | Ce qui est prêt en attendant |
|---|---|---|
| Contenu réel du catalogue | Q-101 à Q-106 | Structure + données de démonstration |
| Médias réels | Q-113 | Placeholders + stratégie de médias |
| Champs exacts du formulaire | Q-107 | Champs proposés (déjà en place) |
| WhatsApp réel | Q-607 | Click-to-chat + lien désactivé |
| Hébergement final | Q-606 | Configuration prête, fournisseur à choisir |
| Sauvegardes | Q-604 | Stratégie documentée, configuration à faire |

---

## 6. Risques de la roadmap

| # | Risque | Probabilité | Impact | Mitigation |
|---|---|---|---|---|
| RK-01 | Vina ne fournit pas les règles métier à temps | Moyenne | Élevé | Construire avec des données de démonstration ; ne pas bloquer les sprints techniques |
| RK-02 | Le modèle de données doit être revu après les règles métier | Moyenne | Moyen | Concevoir le schéma de manière évolutive ; prévoir des migrations |
| RK-03 | Q-606 (hébergement) reste ouvert longtemps | Moyenne | Moyen | Préparer la configuration pour plusieurs fournisseurs ; ne pas déployer avant résolution |
| RK-04 | Q-607 (WhatsApp) reste ouvert | Moyenne | Moyen | Livrer le click-to-chat comme repli ; Cloud API en option |
| RK-05 | L’environnement sans navigateur limite la vérification visuelle | Élevée | Moyen | Tests de composants + documentation des limites ; audit visuel dans un environnement dédié |
| RK-06 | Les sept sprints sont trop longs pour l’utilisateur | Faible | Moyen | Livrer des incréments vérifiables à chaque sprint ; ajuster après validation |
| RK-07 | Le périmètre dérive (P2-B13, fonctionnalités non prévues) | Moyenne | Élevé | Rappeler les exclusions ; validation humaine pour tout changement |

---

## 7. Jalons

| Jalon | Condition | Sprint |
|---|---|---|
| **J1 — Socle prêt** | Base de données, authentification, API fonctionnelles | 1 |
| **J2 — Composants prêts** | Bibliothèque de composants réutilisables et accessibles | 2 |
| **J3 — Catalogue visible** | Créations affichées avec catégories, fiches et médias | 3 |
| **J4 — Parcours de demande complet** | Sélection → panier → demande → récapitulatif | 4 |
| **J5 — Administration opérationnelle** | Vina peut gérer catalogue, médias et demandes | 5 |
| **J6 — Transmission opérationnelle** | Demande transmise via WhatsApp (click-to-chat au minimum) | 6 |
| **J7 — Production prête** | Sauvegardes, runbook, performance, accessibilité, déploiement | 7 |

---

## 8. Ce qui est explicitement hors roadmap

| Élément | Raison |
|---|---|
| P2-B13 (comptes clients, filtres, recherche, favoris, alertes) | Exclu — D-21, après observation |
| Paiement en ligne | Exclu en aucun cas — D-14 |
| Module de livraison automatisé | Exclu — Q-109, gestion manuelle |
| Multilingue | Exclu — D-37 |
| Multi-devises | Exclu — D-37 |
| CRM complet | Exclu — D-38, D-39 |
| Remises et calcul de remise | Exclu — D-44 |
| 3D avancée | Optionnelle, non imposée ; à réexaminer si valeur démontrée |

---

## 9. Sources

- [`PRODUCT_BACKLOG_AUDIT.md`](../01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md) — audit du backlog.
- [`PRODUCT_GAP_ANALYSIS.md`](../01-PRODUCT/PRODUCT_GAP_ANALYSIS.md) — analyse des lacunes.
- [`MVP_SCOPE.md`](../01-PRODUCT/MVP_SCOPE.md) — périmètre MVP.
- [`SPRINT_PLAN.md`](SPRINT_PLAN.md) — plan détaillé des sprints.
- [`SPRINT_TRACKING.md`](SPRINT_TRACKING.md) — suivi centralisé.
- `Recherche documentaire/08-partie-ii/ROADMAP_SPRINT_PLANNING.md` — roadmap documentaire (G3).
- `Recherche documentaire/00-pilotage/REGISTRE_DECISIONS.md` — décisions D-13 à D-52.
