# Suivi centralisé des sprints et des User Stories — ANBS’ Créart

**Version :** 1.0 — phase F
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Plan :** [`SPRINT_PLAN.md`](SPRINT_PLAN.md)
**Roadmap :** [`DEVELOPMENT_ROADMAP.md`](DEVELOPMENT_ROADMAP.md)

> **Règle.** Le Product Backlog reste la source de vérité. Ce document
> référence les identifiants du backlog ; il ne les recopie pas intégralement.
> Une story n’est « validée » qu’après vérification de ses critères **et**
> validation du sprint concerné.

---

## 1. Statuts

| Statut | Définition |
|---|---|
| **À qualifier** | Story identifiée mais critères ou dépendances insuffisamment définis |
| **Prête** | Critères vérifiables et dépendances satisfaites |
| **Planifiée** | Affectée à un sprint |
| **En cours** | Développement commencé |
| **Implémentée** | Code livré, tests passés |
| **En vérification** | Revue en cours (humaine ou automatisée) |
| **Validée** | Critères vérifiés et sprint validé |
| **Bloquée** | Dépendance non résolue |
| **Reportée** | Déplacée vers un sprint ultérieur |
| **Hors MVP** | Exclue du périmètre initial |

> **Ne pas confondre « implémentée » et « validée ».** Une story implémentée
> peut encore être rejetée en revue.

---

## 2. État des sprints

| # | Nom | Statut | Début | Fin | Validation |
|---|---|---|---|---|---|
| 1 | Socle de données et d’authentification | **Implémenté — en attente de validation** | 26 déc. 2026 | 26 déc. 2026 | En attente |
| 2 | Design system et composants | **Implémenté — en attente de validation** | 26 déc. 2026 | 26 déc. 2026 | En attente |
| 3 | Catalogue et médias | **Planifié** | — | — | — |
| 4 | Panier et demande | **Planifié** | — | — | — |
| 5 | Administration | **Planifié** | — | — | — |
| 6 | Transmission WhatsApp | **Planifié** | — | — | — |
| 7 | Exploitation et déploiement | **Planifié** | — | — | — |

---

## 3. État des User Stories du backlog

### 3.1 Stories du backlog validé

| ID | Titre | Sprint | Statut | Blocage | Notes |
|---|---|---|---|---|---|
| P2-B01 | Atelier d’arbitrage | — | **Prérequis satisfait** (D-F05) | — | D-33 à D-43 validés ; pas une story de code |
| P2-B02 | Catalogue, catégories et fiches | 3 | **Planifiée** | Q-101 à Q-106 | Données de démonstration en attendant |
| P2-B03 | Inventaire et manifeste des médias | 3 | **Planifiée** | Q-113 | Placeholders en attendant |
| P2-B04 | Panier serveur et persistance | 4 | **Planifiée** | — | D-34 validé |
| P2-B05 | Formulaire de personnalisation | 4 | **Partiellement implémentée** | Q-107 | Phase D : préparation locale du message |
| P2-B06 | Demande serveur et administration | 4 et 5 | **Planifiée** | Q-205/Q-503, Q-112 | Découpage en deux sprints |
| P2-B07 | Intégration WhatsApp | 6 | **Planifiée** | Q-607 | Click-to-chat en repli |
| P2-B08 | Authentification, rôles et sécurité | 1 | **Planifiée** | Q-110 | Modèle de rôles minimal en attendant |
| P2-B09 | Suivi financier manuel | 5 | **Procédure opérationnelle** (D-F04) | Q-108 | Documentée, pas de code |
| P2-B10 | UX, responsive et accessibilité | Transverse | **Critères transversaux** (D-F02) | — | Appliqués à chaque story, audit final en Sprint 7 |
| P2-B11 | Sauvegardes, export et portabilité | 7 | **Planifiée** | Q-604 | Stratégie documentée |
| P2-B12 | Comparaison d’hébergement | 7 | **Planifiée** | Q-606 | Méthode validée (D-41) |
| P2-B13 | Évolutions après MVP | — | **Hors MVP** | — | D-21, après observation |

### 3.2 Stories techniques intégrées (D-F01 validée)

| ID | Titre | Sprint | Statut | Justification |
|---|---|---|---|---|
| P2-B15 | Modèle de données et migrations | 1 | **Implémentée — en attente de validation** | Aucune story ne porte le schéma ; prérequis bloquant |
| P2-B16 | Couche API | 1 | **Implémentée — en attente de validation** | Aucune story ne spécifie les endpoints ; prérequis bloquant |
| P2-B17 | Environnements et secrets | 1 | **Implémentée — en attente de validation** | Aucune story ne couvre la gestion des secrets |
| P2-B18 | Bibliothèque de composants | 2 | **Implémentée — en attente de validation** | Aucune story ne porte les primitives ; prérequis de cohérence |
| P2-B19 | CI/CD | 7 | **Intégrée — planifiée** | Aucune vérification automatique sur push |
| P2-B20 | Socle SEO | 3 | **Intégrée — planifiée** | Aucune story ne prévoit sitemap, robots, métadonnées |
| P2-B21 | Mentions légales et confidentialité | 7 | **Intégrée — planifiée** | Aucune story ne prévoit les pages légales |

---

## 4. État des dépendances bloquantes

| Référence | Sujet | Bloque | Responsable | État |
|---|---|---|---|---|
| Q-101 | Catégories et volume | P2-B02 | Vina / porteur | **Ouvert** |
| Q-102 | Prix, suppléments, tailles | P2-B02, P2-B04 | Vina | **Ouvert** |
| Q-103 | Variantes utiles | P2-B02, P2-B04 | Vina | **Ouvert** |
| Q-104 | Règle et quantité par article | P2-B02, P2-B04 | Vina | **Ouvert** |
| Q-105 | Réservation, indisponibilité, annulation | P2-B02, P2-B06 | Vina | **Ouvert** |
| Q-106 | Délais et capacité | P2-B02 | Vina | **Ouvert** |
| Q-107 | Champs exacts du formulaire | P2-B05 | Vina | **Ouvert** |
| Q-108 | Paiements hors ligne, acomptes | P2-B09 | Vina | **Ouvert** |
| Q-109 | Livraison, zones, retraits | — | Vina | **Ouvert** (hors site) |
| Q-110 | Personnes administratrices | P2-B08 | Porteur / Vina | **Ouvert** |
| Q-112 | Statuts de demandes | P2-B06 | Vina | **Ouvert** |
| Q-113 | Photos, logo, droits | P2-B02, P2-B03 | Vina / porteur | **Ouvert** |
| Q-205 / Q-503 | Enregistrement de la demande | P2-B06 | Spécifier | **Ouvert** |
| Q-505 | Analyse juridique | Production | Porteur | **Ouvert** |
| Q-604 | Sauvegardes, RPO/RTO | P2-B11 | Porteur / prestataire | **Ouvert** |
| Q-606 | Fournisseur d’hébergement | P2-B12, déploiement | Porteur | **Ouvert** |
| Q-607 | Configuration WhatsApp | P2-B07 | Vina / porteur | **Ouvert** |

---

## 5. Décisions en attente

| # | Décision | Recommandation | Statut |
|---|---|---|---|
| D-F01 | Intégrer les 7 stories techniques proposées | Oui, intégration complète | **Validée** — P2-B15 à P2-B21 intégrées |
| D-F02 | Transformer P2-B10 en critères transversaux | Oui | **Validée** — critères appliqués à chaque story |
| D-F03 | Mettre à jour D-20 pour réintégrer les documents Digital Experience | Oui | **Validée** — systèmes applicables, voir `docs/02-DESIGN/` |
| D-F04 | Traiter P2-B09 comme procédure opérationnelle | Oui | **Validée** — procédure documentée, pas de code |
| D-F05 | Marquer P2-B01 comme prérequis satisfait | Oui | **Validée** — sort du plan de sprints |

---

## 6. Traçabilité

| Story | Besoin | Critères | Dépendances | Sprint | Tests | Décisions |
|---|---|---|---|---|---|---|
| P2-B02 | Catalogue | Q-101 à Q-106 | P2-B03, P2-B08 | 3 | À définir | D-24, D-25, D-35 |
| P2-B03 | Médias | Q-113 | P2-B02 | 3 | À définir | D-40 |
| P2-B04 | Panier | D-34 | P2-B02, P2-B08 | 4 | À définir | D-15, D-34 |
| P2-B05 | Formulaire | Q-107 | P2-B02 | 4 | 17 unitaires + 19 composants | D-36 |
| P2-B06 | Demande/admin | Q-205/Q-503, Q-112 | P2-B04, P2-B08 | 4, 5 | À définir | D-05, D-26, D-39 |
| P2-B07 | WhatsApp | Q-607 | P2-B06 | 6 | À définir | D-30, D-42 |
| P2-B08 | Auth | Q-110 | — | 1 | 12 unitaires | D-27 |
| P2-B09 | Suivi financier | Q-108 | — | 5 | — | D-38 |
| P2-B10 | UX/a11y | Q-602 | — | Transverse | 13 tests de tokens | — |
| P2-B11 | Sauvegardes | Q-604 | P2-B12 | 7 | À définir | — |
| P2-B12 | Hébergement | Q-606 | — | 7 | — | D-41 |

---

## 7. Règles de mise à jour

1. Ce document est mis à jour **à chaque fin de sprint**.
2. Le statut d’une story change uniquement sur la base d’une **preuve** (test, revue, validation).
3. Une story « implémentée » n’est « validée » qu’après validation du sprint.
4. Toute modification du périmètre est tracée dans
   [`PRODUCT_GAP_ANALYSIS.md`](../01-PRODUCT/PRODUCT_GAP_ANALYSIS.md) §8 et
   soumise à validation humaine.
5. Les stories proposées ne sont intégrées au backlog qu’après validation.

---

## 8. Sources

- [`SPRINT_PLAN.md`](SPRINT_PLAN.md) — plan officiel des sprints.
- [`DEVELOPMENT_ROADMAP.md`](DEVELOPMENT_ROADMAP.md) — roadmap.
- [`PRODUCT_BACKLOG_AUDIT.md`](../01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md) — audit du backlog.
- [`PRODUCT_GAP_ANALYSIS.md`](../01-PRODUCT/PRODUCT_GAP_ANALYSIS.md) — analyse des lacunes.
- `Recherche documentaire/00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md` — questions ouvertes.
- `Recherche documentaire/00-pilotage/REGISTRE_DECISIONS.md` — décisions.
