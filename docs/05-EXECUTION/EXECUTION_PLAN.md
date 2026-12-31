# EXECUTION_PLAN — ANBS’ Créart

**Version :** 1.0 — consolidation opérationnelle
**Date :** 26 décembre 2026 (UTC)
**Statut :** séquencement consolidé ; **G5 non autorisée** ; aucune implémentation
**Sources :** [`ROADMAP_SPRINT_PLANNING.md`](../../Recherche%20documentaire/08-partie-ii/ROADMAP_SPRINT_PLANNING.md), [`SPECIFICATIONS_ET_BACKLOG.md`](../../Recherche%20documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md), [`PONTS_ENTRE_SOUS_SPRINTS.md`](../../Recherche%20documentaire/08-partie-ii/PONTS_ENTRE_SOUS_SPRINTS.md)

> **Limite.** Ce document **ne refait pas le backlog** et ne réécrit pas la
> roadmap. Il les résume pour l’exécution et renvoie aux sources. Les dates
> sont **indicatives**, validées en G3, sans engagement de production.

## 1. Ordre validé

Ordre validé en G3 par D-45/SRC-101 :

> **décisions → socle catalogue et médias → demande et administration →
> intégrations et hébergement → qualité, sécurité et sauvegardes → évolutions**

## 2. Sprints documentaires

Trois sprints de cinq jours ouvrés, trois sous-sprints par sprint, début
indicatif le lundi 4 janvier 2027.

| Sprint | Dates indicatives | Sous-sprints | Éléments de backlog |
|---|---|---|---|
| Sprint 01 — Métier, catalogue, médias et UX | 4 au 8 janvier 2027 | 01.1, 01.2, 01.3 | P2-B01, P2-B02, P2-B03, P2-B05, P2-B09, P2-B10 |
| Sprint 02 — Panier, demande, administration et architecture | 11 au 15 janvier 2027 | 02.1, 02.2, 02.3 | P2-B04, P2-B06, P2-B08 |
| Sprint 03 — Intégrations, qualité et exploitation | 18 au 22 janvier 2027 | 03.1, 03.2, 03.3 | P2-B07, P2-B10, P2-B11, P2-B12 |

**P2-B13** (évolutions après MVP) reste hors de ces trois sprints.

### Détail du Sprint 01

| Sous-sprint | Dates indicatives | Travail attendu |
|---|---|---|
| 01.1 — Règles métier et cadrage | 4 au 5 janvier 2027 | Relecture des règles catalogue, prix, variantes, disponibilité, annulation, personnalisation et suivi financier manuel ; validation ou responsable pour chaque point ouvert |
| 01.2 — Catalogue, actifs et médias | 6 janvier 2027 | Taxonomie et associations proposées ; inventaire des originaux, auteurs, licences, consentements et manquants |
| 01.3 — Personnalisation, UX et revue | 7 au 8 janvier 2027 | Champs du formulaire, sélecteur simple de lots, états UX et critères documentaires ; revue de fin de sprint et bilan des écarts |

**État :** livrables 01.1 à 01.3 et bilan produits dans
[`sprint-01/`](../../Recherche%20documentaire/08-partie-ii/sprint-01/README.md)
pour revue humaine. Aucune validation métier ou technique revendiquée.

## 3. Gates

| Gate | État | Condition |
|---|---|---|
| G0 — PARTIE I et bilan | **Validé** | Validation explicite du 25 décembre 2026 |
| G1 — Recommandations d’arbitrage | **Validé avec réserve Q-606** | D-33 à D-43 |
| G2 — Spécifications | **Validé** | D-45/SRC-101, points ouverts conservés |
| G3 — Backlog et roadmap | **Validé** | D-45/SRC-101, dates indicatives validées |
| G4 — Prompts de sprint | **Prompt 01 autorisé** | D-46/SRC-102 ; chaque prompt examiné séparément |
| G5 — Implémentation | **Non autorisée** | Autorisation explicite et distincte requise |
| G6 — PARTIE III documentaire | **Ouvert, dossier validé** | D-50/SRC-106, D-52/SRC-108 (référence proposée) |

## 4. Séquencement de l’implémentation proposé

La séquence d’ouverture G5 est décrite dans
[G5_TRANSITION_PROPOSAL.md](../00-PILOTAGE/G5_TRANSITION_PROPOSAL.md) §10.
Elle est progressive : amorçage, socle frontend, modèle de données,
authentification et administration, catalogue et panier, tests, intégration,
exploitation, déploiement.

Aucune étape n’implique automatiquement la suivante.

## 5. Définition de terminé

Un élément n’est terminé que si :

- son périmètre est tracé et conforme aux décisions actées ;
- aucun prix, catégorie, variante, quantité, règle ou actif n’a été inventé ;
- les points ouverts restants sont explicités avec un responsable ;
- les contrôles applicables ont été exécutés dans un contexte autorisé ;
- les preuves sont assainies, sans secret ni donnée personnelle réelle ;
- le bilan **problème → recommandation → application → écart** est produit.

## 6. Coordination

| Rôle | Responsabilité |
|---|---|
| Agent de développement | Préparation, traçabilité, production, bilan |
| Vina | Règles métier, actifs, droits, contenus, usages de l’administration |
| Porteur | Arbitrages, périmètre, autorisations, revue finale |
| Conseil compétent | Analyse juridique applicable avant production ou données réelles |

Points de contrôle à la fin de chaque sous-sprint.

## 7. Risques d’exécution

| Risque | Conséquence | Parade |
|---|---|---|
| Informations métier manquantes | Règles inventées par défaut | Marquer ouvert avec responsable ; ne pas combler |
| Droits et photos non fournis | Publication non conforme | Inventaire avant publication |
| Palette ou typographie présumée validée | Retour en arrière coûteux | Conserver les points ouverts explicites |
| Extension vers des évolutions hors MVP | Dérive de périmètre | Rappeler D-21 et l’exclusion de P2-B13 |
| Ajout involontaire d’une remise | Non-conformité au périmètre | Rappeler D-44 |
| Installation non justifiée | Dette technique et coût | Chaque dépendance justifiée par un besoin du MVP |
| Test contre un service réel non autorisé | Exposition et engagement | Autorisation explicite requise |

## 8. Ce que ce document ne fait pas

- Il ne refait pas le backlog.
- Il ne réécrit pas la roadmap.
- Il ne planifie pas l’implémentation au-delà de la proposition G5.
- Il n’autorise aucune opération G5.

## 9. Sources

- [`ROADMAP_SPRINT_PLANNING.md`](../../Recherche%20documentaire/08-partie-ii/ROADMAP_SPRINT_PLANNING.md) — roadmap et planning.
- [`SPECIFICATIONS_ET_BACKLOG.md`](../../Recherche%20documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md) — backlog P2-B01 à P2-B13.
- [`PONTS_ENTRE_SOUS_SPRINTS.md`](../../Recherche%20documentaire/08-partie-ii/PONTS_ENTRE_SOUS_SPRINTS.md) — dépendances entre sous-sprints.
- [`SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md`](../../Recherche%20documentaire/08-partie-ii/SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md) — Sprint 02.
- [`SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md`](../../Recherche%20documentaire/08-partie-ii/SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md) — Sprint 03.
- [`sprint-01/`](../../Recherche%20documentaire/08-partie-ii/sprint-01/README.md) — livrables du Sprint 01.
