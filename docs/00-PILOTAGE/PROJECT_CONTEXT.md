# PROJECT_CONTEXT — ANBS’ Créart

**Version :** 1.0 — consolidation opérationnelle
**Date :** 26 décembre 2026 (UTC)
**Statut :** contexte opérationnel synthétique ; **G5 non autorisée** ; aucune implémentation
**Source de vérité détaillée :** [`Recherche documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md)

> **Comment lire ce document.** Il résume ce qui est **acté**, ce qui est
> **ouvert** et ce qui est **exclu**. Il ne remplace pas les décisions
> détaillées et ne tranche aucun point. Lorsqu’un libellé diffère, la source
> de vérité fait foi.

## 1. Finalité

ANBS’ Créart est une marque de **créations artisanales au crochet** portée
par **Vina**. L’univers comprend notamment des vêtements et accessoires
faits main : bonnets, robes, pulls, trousses et autres créations crochetées
(cette liste n’est pas exhaustive et le volume réel du catalogue n’est pas
encore fixé).

Le projet consiste à concevoir et réaliser une **expérience numérique de
marque** qui :

- présente la marque et raconte son univers artisanal ;
- met en valeur la singularité des pièces ;
- guide le visiteur vers une **demande** ou une **commande**.

Un ancien site réalisé avec Base44 existe, mais la reprise est envisagée
comme une **reconstruction complète**. Le code source de cet ancien site
n’est pas disponible : il est traité comme une référence à auditer, pas
comme une base de code réutilisable.

**Marché prioritaire :** Bénin. **Langue :** français uniquement.
**Devise :** franc CFA comme seule devise.

## 2. Fonctionnement métier connu

| Aspect | Fonctionnement retenu |
|---|---|
| Catalogue | **Mixte** : créations uniques, reproductibles et adaptées à un client. Chaque article porte une règle et une quantité disponible. Aucun stock générique. |
| Prix | Généralement **fixes et visibles**. Suppléments possibles pour certains lots, tailles ou variantes. Vina peut **masquer ou afficher** le prix depuis l’administration. |
| Panier | **Multi-articles, persisté côté serveur.** Retrouvable après retour ou rechargement selon l’identifiant et les autorisations. |
| Personnalisation | **Formulaire léger** avec données utiles et références **facultatives**. La **photo n’est jamais obligatoire** et reste encadrée avant tout traitement. Sélecteur simple de lots existants, ou aucun choix. |
| Transmission | Demande transmise vers **WhatsApp**, avec un **récapitulatif visuellement fiable**. Cloud API est le canal retenu ; le click-to-chat avec texte prérempli reste un **repli**. Aucun envoi automatique n’est présumé. |
| Confirmation | La confirmation reste **humaine**, faite par Vina. Un clic ou une requête ne prouve ni réception ni confirmation. |
| Paiement et acompte | Gérés par **Vina sur WhatsApp, hors site**. Aucun paiement en ligne. |
| Livraison, zones, retraits, retours | Gérés **manuellement** par Vina. Aucun module de livraison automatisé sur le site. |
| Suivi financier | **Manuel, léger, hors site.** Aucun logiciel comptable complet. |
| Administration | Espace privé pour Vina : gestion des catégories et photos, prix, listes et détails des demandes, statuts. Pas de mini-CRM automatisé complet. |
| Statuts | Distinction entre **demande**, **réception** et **confirmation**. Seules les ventes validées par Vina alimentent un récapitulatif de ventes. |
| Accès | Comptes individuels avec récupération documentée et révocation. |

## 3. Périmètre MVP

Le MVP comprend douze exigences consolidées. Le détail et les critères
observables sont dans [MVP_SCOPE.md](../01-PRODUCT/MVP_SCOPE.md).

| ID | Exigence MVP | Statut |
|---|---|---|
| MVP-01 | Catalogue mixte avec catégories, photos et quantités par article | Principe validé ; taxonomie, actifs et règles par article à documenter |
| MVP-02 | Panier multi-articles persisté côté serveur | Périmètre validé (D-34) ; mécanismes à spécifier |
| MVP-03 | Récapitulatif visuellement fiable et transmission via Cloud API | Canal retenu (D-30) ; articulation et page stable à spécifier |
| MVP-04 | Formulaire léger avec références facultatives et sélecteur simple de lots | Cadre validé (D-36) ; champs exacts à spécifier |
| MVP-05 | Administration : catégories/photos, comptes, listes/détails, statuts | Exigences validées ; taxonomie des statuts à spécifier |
| MVP-06 | Prix fixes et visibles, suppléments possibles, masquage par Vina | Exigence validée (D-25) ; montants et règles à définir |
| MVP-07 | Paiement et acompte hors site via WhatsApp | **Validé** (D-14) |
| MVP-08 | Livraison, zones, retraits et retours manuels | **Validé** |
| MVP-09 | Bénin, français uniquement, franc CFA | **Validé** (D-37) |
| MVP-10 | SEO de base, accessibilité WCAG 2.2 AA, performance mesurée, sécurité serveur | Cibles validées ; aucune mesure réalisée |
| MVP-11 | Sauvegarde de la base et des originaux | Exigence actée ; périmètre complet et RPO/RTO à définir |
| MVP-12 | Journaux minimaux, alertes de quotas/coûts, runbook simple | Principe validé ; choix exact à spécifier |

## 4. Fonctionnalités attendues

### Espace public

- Accueil et présentation de la marque.
- Catalogue avec catégories et fiches produit.
- Fiche produit : description, prix validé ou masqué, disponibilité, variantes utiles, médias autorisés.
- Deux modes de présentation : « créations disponibles » et « créations personnalisées ».
- Panier multi-articles persisté côté serveur.
- Formulaire de personnalisation léger avec références facultatives.
- Page de récapitulatif stable avant transmission WhatsApp.
- Parcours complet avec états **vide, erreur, chargement, succès et indisponible**.

### Espace privé (administration)

- Gestion des catégories et des photos, avec classement.
- Gestion des prix et de leur affichage.
- Listes et détails des demandes, avec possibilité d’annulation.
- Statuts gérés par Vina, distinguant demande, réception et confirmation.
- Récapitulatif des ventes limité aux ventes validées.
- Comptes individuels avec récupération documentée.

### Transverse

- SEO technique et éditorial de base.
- Accessibilité visée WCAG 2.2 AA sur les parcours publics et d’administration.
- Performance mesurée selon les Core Web Vitals.
- Sécurité côté serveur, médias publics et privés séparés.
- Sauvegarde de la base et des originaux.

## 5. Décisions déjà validées

Les décisions sont numérotées et traçées dans
[`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md).
Synthèse des décisions structurantes :

| ID | Décision | Portée |
|---|---|---|
| D-13 | Socle MVP simple, confirmation humaine, 3D optionnelle, aucun outil de suivi complexe | Périmètre |
| D-14 | **Aucun paiement en ligne au MVP, en aucun cas** | Exclusion |
| D-15 / D-34 | Panier persisté côté serveur, confirmé pour le MVP | Architecture |
| D-18 / D-37 | Français uniquement, franc CFA, lancement au Bénin | Marché |
| D-19 | T2 — Violet d’Atelier comme direction créative préférée, sans violet imposé partout | Design |
| D-20 | Documents Digital Experience mis de côté | Report |
| D-21 | Comptes clients et historique **après** le MVP ; filtres avancés, recherche complète, favoris et alertes à séquencer | Évolution |
| D-24 | Catalogue mixte unique / reproductible / adapté, avec règle et quantité par article | Métier |
| D-25 | Prix généralement fixes et visibles, suppléments possibles, masquage par Vina | Métier |
| D-26 | Administration : catégories/photos, comptes individuels, statuts, ventes validées | Métier |
| D-27 | **Supabase avec PostgreSQL** pour base, authentification et persistance serveur | Stack |
| D-28 | **Shopify et WordPress exclus** | Exclusion |
| D-29 | **React, TypeScript, Tailwind CSS/CSS** pour le frontend | Stack |
| D-30 | **WhatsApp Cloud API** retenu pour l’intégration | Stack |
| D-31 / D-41 | Netlify/Vercel privilégiés pour le benchmark, Cloudflare comparateur ; **fournisseur final ouvert** | Stack |
| D-35 | Deux modes de présentation reliés aux règles D-24 | Cadre |
| D-36 | Formulaire minimal, références facultatives, photo jamais obligatoire | Cadre |
| D-38 | Suivi financier manuel léger hors site | Cadre |
| D-39 | MVP limité aux tâches D-05/D-26, sans mini-CRM | Cadre |
| D-40 | Audit d’identité limité aux actifs réellement fournis et à leurs droits | Cadre |
| D-42 | Récapitulatif stable, action explicite, click-to-chat comme repli, Cloud API après consentement et configuration | Cadre |
| D-43 | Tailwind CSS pour les utilitaires, CSS pour les tokens globaux, l’accessibilité et les adaptations | Convention |
| D-45 | G2 (spécifications) et G3 (backlog, roadmap, dates indicatives) validés | Gouvernance |
| D-46 | Prompt Sprint 01 autorisé en G4 | Gouvernance |
| D-49 | PARTIE II close comme phase documentaire | Gouvernance |
| D-50 | PARTIE III limitée à l’audit documentaire de l’écosystème et de l’agentique | Gouvernance |
| D-52 | Sprint 01 exécuté en documentation pour revue (référence proposée) | Gouvernance |

> **Lecture.** Une décision actée pour un périmètre ne vaut pas validation
> technique, test, conformité ou autorisation de production. Les choix de
> stack sont **documentaires** : aucun service n’est installé, configuré ou
> testé.

## 6. Éléments qui restent à arbitrer

### 6.1 Bloquants pour l’ouverture de G5

| Référence | Point | Pourquoi c’est bloquant | Responsable proposé |
|---|---|---|---|
| PI3-F-01 | Aucun code, aucun environnement, aucun dépôt applicatif | La faisabilité technique réelle ne peut pas être affirmée ; G5 part de zéro | Porteur |
| Q-606 | Fournisseur d’hébergement final | Coûts, quotas, propriété et portabilité non arbitrés | Porteur |
| Q-607 | Configuration Cloud API : compte, numéro, consentement, jetons, webhooks, quotas, coûts | Aucune intégration réelle possible sans ces éléments | Vina / porteur |
| Q-505 | Analyse juridique applicable (APDP, bases légales, conservation, transferts) | Collecte de données et production peuvent être non conformes | Vina / conseil compétent |
| Q-604 | Périmètre complet des sauvegardes, RPO/RTO, test de restauration | Perte possible de données, médias, relations ou droits | Porteur / prestataire |
| Q-205 / Q-503 | Mécanisme d’enregistrement de la demande côté serveur avant redirection | Une demande peut ne pas apparaître dans l’administration | Vina / porteur |

### 6.2 Bloquants pour la mise en production

| Référence | Point | Responsable proposé |
|---|---|---|
| Q-101 à Q-115 | Catégories et volume, prix et suppléments, variantes, quantités par article, annulation, capacité, champs de personnalisation, informations pratiques, statuts | Vina |
| Q-113 / Q-304 / Q-307 | Photos, logo, vidéos, droits, licences et consentements | Vina / porteur |
| Q-201 | Compte WhatsApp Business et responsable | Vina / porteur |
| Q-110 | Personnes administratrices, propriété et transfert des accès | Porteur / Vina |
| Q-301 à Q-305 | Positionnement, promesse, palette finale, typographie, usages prioritaires | Vina / porteur |
| Q-501 | Niveau d’architecture et d’autonomie retenu | Porteur |
| Q-504 | Budget mensuel, plafond de dépense, taxes | Porteur |
| Q-601 | Budgets de performance et conditions de mesure | Vina / porteur |
| Q-605 | Observabilité, alertes de quotas et de coûts, rétention | Porteur / prestataire |

### 6.3 Points à spécifier pendant le développement, sans bloquer la conception

- Taxonomie exacte des catégories et comportement de suppression (privilégier l’archivage ou la réattribution).
- Règles de suppléments de prix et liste finale des variantes.
- Règles d’annulation et validation de la capacité avant toute promesse de délai.
- Taxonomie des statuts et règles du récapitulatif de ventes.
- Convention Tailwind CSS / CSS (D-43) à documenter avant implémentation.
- Périmètre complet des sauvegardes, journaux et maintenance.

## 7. Documents de référence selon le besoin

| Besoin | Document à consulter |
|---|---|
| Décisions validées et directives | [`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md) — **source de vérité** |
| Périmètre MVP détaillé | [`EXIGENCES_MVP.md`](../../Recherche%20documentaire/07-synthese/EXIGENCES_MVP.md) |
| Spécifications fonctionnelles et backlog | [`SPECIFICATIONS_ET_BACKLOG.md`](../../Recherche%20documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md) |
| Règles métier | [`REGLES_METIER.md`](../../Recherche%20documentaire/01-cadrage/REGLES_METIER.md) et [`sprint-01/01_1_REGLES_METIER.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_1_REGLES_METIER.md) |
| Catalogue | [`sprint-01/01_2_CATALOGUE.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_2_CATALOGUE.md) |
| Médias et droits | [`STRATEGIE_MEDIAS.md`](../../Recherche%20documentaire/03-marque/STRATEGIE_MEDIAS.md) et [`sprint-01/01_2_MANIFESTE_MEDIAS.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_2_MANIFESTE_MEDIAS.md) |
| Personnalisation et UX | [`sprint-01/01_3_PERSONNALISATION_UX.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md) |
| Panier et commande | [`SPECIFICATION_PANIER.md`](../../Recherche%20documentaire/02-commande/SPECIFICATION_PANIER.md), [`SCENARIOS_PANIER.md`](../../Recherche%20documentaire/02-commande/SCENARIOS_PANIER.md) |
| WhatsApp | [`ETUDE_WHATSAPP.md`](../../Recherche%20documentaire/02-commande/ETUDE_WHATSAPP.md) |
| Marque et direction créative | [`PLATEFORME_MARQUE.md`](../../Recherche%20documentaire/03-marque/PLATEFORME_MARQUE.md), [`TERRITOIRES_CREATIFS.md`](../../Recherche%20documentaire/03-marque/TERRITOIRES_CREATIFS.md), [`ETUDE_TYPOGRAPHIE.md`](../../Recherche%20documentaire/03-marque/ETUDE_TYPOGRAPHIE.md) |
| Architecture de l’information | [`ARCHITECTURE_INFORMATION.md`](../../Recherche%20documentaire/04-ux/ARCHITECTURE_INFORMATION.md) |
| Parcours utilisateurs | [`PARCOURS_UTILISATEURS.md`](../../Recherche%20documentaire/04-ux/PARCOURS_UTILISATEURS.md) |
| Administration mobile | [`ADMINISTRATION_MOBILE.md`](../../Recherche%20documentaire/04-ux/ADMINISTRATION_MOBILE.md) |
| Modèle de données conceptuel | [`MODELE_DONNEES.md`](../../Recherche%20documentaire/05-architecture/MODELE_DONNEES.md) |
| Sécurité et confidentialité | [`SECURITE_CONFIDENTIALITE.md`](../../Recherche%20documentaire/05-architecture/SECURITE_CONFIDENTIALITE.md) |
| Coûts, quotas et dépendances | [`COUTS_DEPENDENCIES.md`](../../Recherche%20documentaire/05-architecture/COUTS_DEPENDENCIES.md) |
| Options techniques comparées | [`ETUDE_OPTIONS.md`](../../Recherche%20documentaire/05-architecture/ETUDE_OPTIONS.md) |
| Exigences transverses (perf, SEO, a11y, sécurité) | [`EXIGENCES_TRANSVERSES.md`](../../Recherche%20documentaire/06-qualite/EXIGENCES_TRANSVERSES.md) |
| Plan de validation | [`PLAN_VALIDATION.md`](../../Recherche%20documentaire/06-qualite/PLAN_VALIDATION.md) |
| Roadmap et sprint planning | [`ROADMAP_SPRINT_PLANNING.md`](../../Recherche%20documentaire/08-partie-ii/ROADMAP_SPRINT_PLANNING.md) |
| Audit de l’écosystème et de l’agentique | [`AUDIT_ECOSYSTEME_ET_AGENTIQUE.md`](../../Recherche%20documentaire/09-partie-iii/AUDIT_ECOSYSTEME_ET_AGENTIQUE.md) |
| Questions ouvertes détaillées | [`REGISTRE_QUESTIONS_OUVERTES.md`](../../Recherche%20documentaire/00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md) |
| Registre des décisions | [`REGISTRE_DECISIONS.md`](../../Recherche%20documentaire/00-pilotage/REGISTRE_DECISIONS.md) |
| Registre des risques | [`REGISTRE_RISQUES.md`](../../Recherche%20documentaire/00-pilotage/REGISTRE_RISQUES.md) |
| Sources et recherches | [`REGISTRE_SOURCES.md`](../../Recherche%20documentaire/00-pilotage/REGISTRE_SOURCES.md) |
| Cadrage initial | [`BLUEPRINT_ANBS_CREART.md`](../../BLUEPRINT_ANBS_CREART.md) |

## 8. Ce que ce document ne fait pas

- Il ne crée pas d’architecture cible.
- Il ne choisit pas de fournisseur d’hébergement.
- Il ne fixe aucun prix, aucune catégorie, aucune variante, aucune quantité.
- Il n’invente aucune règle commerciale, aucun délai, aucune condition de livraison.
- Il n’autorise aucune opération G5.
