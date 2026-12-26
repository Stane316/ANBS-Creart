# MVP_SCOPE — ANBS’ Créart

**Version :** 1.0 — consolidation opérationnelle
**Date :** 26 décembre 2026 (UTC)
**Statut :** périmètre MVP consolidé ; **G5 non autorisée** ; aucune implémentation
**Sources :** [`EXIGENCES_MVP.md`](../../Recherche%20documentaire/07-synthese/EXIGENCES_MVP.md), [`SPECIFICATIONS_ET_BACKLOG.md`](../../Recherche%20documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md), [`sprint-01/`](../../Recherche%20documentaire/08-partie-ii/sprint-01/README.md)

> **Limite.** Ce document consolide le périmètre. Il ne refait pas le backlog
> et ne crée pas de spécifications nouvelles. Les critères observables sont
> des **cibles de vérification future**, pas des résultats.

## 1bis. Périmètre MVP enrichi (phase F — D-F01)

**Décision D-F01 validée :** les 7 stories techniques proposées sont intégrées au périmètre MVP.

| ID | Titre | Sprint | Type | Justification |
|---|---|---|---|---|
| P2-B15 | Modèle de données et migrations | 1 | Technique | Fondation de toutes les données ; aucune story ne la portait |
| P2-B16 | Couche API | 1 | Technique | Contrat stable frontend/backend ; aucune story ne la spécifiait |
| P2-B17 | Environnements et secrets | 1 | Technique | Protection des secrets ; aucune story ne la couvrait |
| P2-B18 | Bibliothèque de composants | 2 | Technique | Réutilisabilité et cohérence ; aucune story ne la portait |
| P2-B19 | CI/CD | 7 | Technique | Vérification automatique ; aucune story ne la prévoyait |
| P2-B20 | Socle SEO | 3 | Technique | Référencement ; aucune story ne le prévoyait |
| P2-B21 | Mentions légales et confidentialité | 7 | Fonctionnel / juridique | Conformité avant production ; aucune story ne le prévoyait |

**Conséquences sur le périmètre :**

- Le Sprint 1 porte désormais 4 stories (P2-B08, P2-B15, P2-B16, P2-B17).
- Le Sprint 2 porte P2-B18 en plus des critères transversaux P2-B10.
- Le Sprint 3 porte P2-B20 en plus de P2-B02 et P2-B03.
- Le Sprint 7 porte P2-B19 et P2-B21 en plus de P2-B11 et P2-B12.
- P2-B10 devient un ensemble de critères transversaux (D-F02).
- P2-B09 devient une procédure opérationnelle (D-F04).
- P2-B01 est un prérequis satisfait (D-F05).

## 1. Périmètre MVP

| ID | Exigence | Statut documentaire | Références |
|---|---|---|---|
| MVP-01 | Catalogue mixte de créations uniques, reproductibles et adaptées, avec catégories, photos et quantités par article | Principe validé ; taxonomie, actifs et règles par article à documenter | D-24, Q-101, Q-103, Q-104 |
| MVP-02 | Panier multi-articles **persisté côté serveur** | Périmètre validé ; mécanismes à spécifier | D-02, D-15, D-27, D-34 |
| MVP-03 | Récapitulatif visuellement fiable et transmission via Cloud API ; click-to-chat comme repli | Canal retenu ; articulation et page stable à spécifier | D-03, D-17, D-30, D-42 |
| MVP-04 | Formulaire léger avec références facultatives et sélecteur simple de lots existants ou aucun choix | Cadre validé ; champs exacts à spécifier | D-04, D-21, D-36 |
| MVP-05 | Administration : catégories/photos, comptes individuels, listes/détails, statuts gérés par Vina | Exigences validées ; taxonomie des statuts à spécifier | D-05, D-26 |
| MVP-06 | Prix généralement fixes et visibles, suppléments possibles, masquage par Vina | Exigence validée ; montants et règles à définir | D-25, Q-102 |
| MVP-07 | Paiement et acompte gérés par Vina sur WhatsApp, hors site | **Validé** | D-14 |
| MVP-08 | Livraison, zones, retraits et retours manuels | **Validé** | Q-109 |
| MVP-09 | Bénin, français uniquement, franc CFA | **Validé** | D-18, D-37 |
| MVP-10 | SEO de base, accessibilité WCAG 2.2 AA, performance mesurée, sécurité serveur | Cibles validées ; aucune mesure réalisée | Q-601, Q-602 |
| MVP-11 | Sauvegarde de la base et des originaux | Exigence actée ; périmètre complet et RPO/RTO à définir | Q-604 |
| MVP-12 | Journaux minimaux, alertes de quotas/coûts, runbook simple | Principe validé ; choix exact à spécifier | D-13, Q-605 |

## 2. Hors périmètre

| Élément | Raison | Référence |
|---|---|---|
| Paiement en ligne | Exclu **en aucun cas** au MVP | D-14 |
| Module de livraison ou calcul de zones | Gestion manuelle par Vina | Q-109 |
| CRM automatisé complet | Suivi manuel léger hors site | D-38, D-39 |
| Outil de suivi complexe | Socle MVP simple | D-13 |
| Multilingue | Français uniquement | D-18, D-37 |
| Multi-devises | Franc CFA comme seule devise | D-18, D-37 |
| Remises et calcul de remise | Non pris en compte | D-44 |
| Copie de Marvin Cream Shop ou de `malvis-glam-shop.base44.app` | Exclusion explicite | D-06 |
| Documents Digital Experience | Mis de côté | D-20 |
| Shopify et WordPress | Exclus | D-28 |
| Comptes clients et historique | **Après** le MVP | D-21 |
| Filtres avancés, recherche complète, favoris, alertes de stock | Évolutions à séquencer, hors MVP | D-21 |
| P2-B13 | Exclu explicitement du Sprint 01 | D-52 |

## 3. Évolutions demandées ou optionnelles

| Évolution | Statut |
|---|---|
| Comptes clients et historique | Après le MVP |
| Filtres avancés, recherche complète, favoris, alertes de stock | Séquencement à définir |
| 3D | Optionnelle, non imposée ; à réexaminer si valeur et budget démontrés |
| Multi-langues ou multi-devises | Non retenus dans le périmètre actuel |

## 4. Règles métier connues

| Sujet | Règle connue | Référence |
|---|---|---|
| Types de création | Unique, reproductible, adapté à un client | D-24 |
| Quantité | Une quantité disponible par article ; aucune règle de stock générique | D-24 |
| Prix | Généralement fixes et visibles ; suppléments possibles ; masquage par Vina | D-25 |
| Panier | Multi-articles, persisté côté serveur | D-15, D-34 |
| Formulaire | Minimal, données utiles, références facultatives, photo jamais obligatoire | D-36 |
| Sélecteur de lots | Simple, choix d’un lot existant proche ou aucun choix | D-21, D-36 |
| Transmission | Récapitulatif stable, action explicite, Cloud API retenu, click-to-chat en repli | D-42 |
| Confirmation | Humaine, par Vina ; un clic ne prouve ni réception ni confirmation | D-42 |
| Paiement | Hors site, via WhatsApp, géré par Vina | D-14 |
| Livraison | Manuelle, gérée par Vina | Q-109 |
| Suivi financier | Manuel, léger, hors site | D-38 |
| Statuts | Demande, réception, confirmation distinctes ; ventes validées séparées | D-26 |
| Langue et devise | Français, franc CFA, Bénin | D-18, D-37 |

## 5. Règles métier encore ouvertes

Ces éléments ne doivent **pas** être inventés. Ils sont à obtenir de Vina ou
du porteur.

| Référence | Point ouvert | Responsable |
|---|---|---|
| Q-101 | Catégories et volume de créations prêts à publier | Vina / porteur |
| Q-102 | Suppléments de prix, tailles, lots et règles d’affichage | Vina |
| Q-103 | Variantes réellement utiles par article | Vina |
| Q-104 | Règle et quantité par article | Vina |
| Q-105 | Réservation, indisponibilité, annulation | Vina |
| Q-106 | Délais et capacité de production | Vina |
| Q-107 | Champs exacts du formulaire et consentement photo | Vina |
| Q-108 | Paiements hors ligne et règles d’acompte | Vina |
| Q-109 | Livraison, zones, retraits, retours | Vina |
| Q-110 | Personnes administratrices et récupération des accès | Porteur / Vina |
| Q-111 | Informations pratiques restantes | Vina / porteur |
| Q-112 | Noms des statuts et règles de récapitulatif | Vina |
| Q-113 | Photos, logo, droits et consentements | Vina / porteur |
| Q-115 | Tâches d’administration prioritaires | Vina |

## 6. Critères de réussite du MVP

Ces critères sont des **cibles de vérification future**. Aucun n’a été
vérifié.

| Critère | Preuve attendue lors d’une étape autorisée | État |
|---|---|---|
| Vina gère catégories, photos et associations depuis l’administration | Scénarios d’administration vérifiés | Non implémenté |
| Le catalogue distingue pièces uniques, reproductibles et adaptations | Règles par article et quantités validées | Principe validé, règles à documenter |
| Le client voit un prix cohérent ou peut le masquer selon Vina | Vérification des prix et de l’affichage administration | Non testé |
| Le panier conserve plusieurs articles après rechargement | Vérification de la persistance serveur | Non testé |
| Le formulaire permet de choisir un lot proche ou aucun lot | Vérification du sélecteur et du formulaire | Non testé |
| La demande est enregistrée sans prétendre que WhatsApp a été contacté | Vérification de la création serveur avant redirection | Non implémenté |
| Vina suit et annule les demandes/commandes avec des étiquettes | Vérification des statuts et de la séparation demande/commande | Non implémenté |
| Le récapitulatif de ventes ne comprend que les ventes validées | Vérification des montants et statuts confirmés | Non implémenté |
| Les photos/vidéos et leurs droits sont documentés avant publication | Inventaire des originaux, associations, licences et consentements | Inventaire en attente |
| Les parcours respectent la cible WCAG 2.2 AA | Évaluation automatisée et manuelle | Non évalué |
| La base et les originaux peuvent être sauvegardés et restaurés | Test de sauvegarde/restauration dans un environnement autorisé | Non réalisé |
| Aucun paiement en ligne ni livraison automatisée n’est ajouté | Revue du périmètre | Documentaire seulement |

## 7. Sources

- [`EXIGENCES_MVP.md`](../../Recherche%20documentaire/07-synthese/EXIGENCES_MVP.md) — périmètre MVP consolidé.
- [`SPECIFICATIONS_ET_BACKLOG.md`](../../Recherche%20documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md) — spécifications fonctionnelles et backlog.
- [`sprint-01/01_1_REGLES_METIER.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_1_REGLES_METIER.md) — règles métier et suivi manuel.
- [`sprint-01/01_2_CATALOGUE.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_2_CATALOGUE.md) — catalogue.
- [`sprint-01/01_3_PERSONNALISATION_UX.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md) — formulaire, lots, états UX.
- [`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md) — source de vérité.
