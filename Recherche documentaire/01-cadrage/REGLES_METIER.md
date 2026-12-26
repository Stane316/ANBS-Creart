# Règles métier — ANBS’ Créart

**Version :** 0.8 — Sprint 01 documentaire à relire
**Date :** 26 décembre 2026 (UTC)
**Statut :** principes actés distingués des règles commerciales encore à écrire avec Vina ; Sprint 01 documentaire préparé pour revue ; implémentation non réalisée
**Source de vérité :** [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md)
**Livrable Sprint 01 :** [01_1_REGLES_METIER.md](../08-partie-ii/sprint-01/01_1_REGLES_METIER.md)


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Objectif et limites

Ce document consolide les règles métier connues et les inconnues restantes. Il ne constitue pas un cahier des charges commercial définitif. Aucune règle absente des directives n’est inventée, et aucune validation documentaire ne vaut test, conformité ou autorisation de production.

Sources utilisées : blueprint ANBS’ Créart v0.1, prompt maître v1.0, arbitrages Q-01 à Q-04, validations documentaires D-12/SRC-83 et directives consolidées D-13 à D-26/SRC-95.

## 2. Décisions de cadrage enregistrées

| ID | Décision ou directive | Statut actuel |
|---|---|---|
| D-01 | Le plan directeur de recherche est validé. | Validé historiquement le 25 décembre 2026 |
| D-02 | Le panier multi-articles est inclus au MVP initial. | Validé ; persistance serveur D-15 confirmée par D-34 |
| D-03 | Un récapitulatif visuellement fiable est exigé. | Exigence conservée ; Cloud API D-30 retenu, click-to-chat D-17 historique/repli encadré D-42/Q-607, sans envoi automatique présumé |
| D-04 | La personnalisation suit un parcours formulaire léger + WhatsApp. | Parcours validé ; formulaire minimal, références facultatives et sélecteur simple de lots existants ou aucun choix ; champs exacts à préciser |
| D-05 | L’administration doit fournir liste et détail des demandes. | Besoin validé ; la demande doit apparaître et pouvoir être annulée ; statuts à spécifier |
| D-06 | Marvin Cream Shop et `malvis-glam-shop.base44.app` sont exclus de l’audit de conception. | Directive appliquée ; ne pas reprendre leur identité ou leurs contenus |
| D-07 | Le violet est une préférence à explorer, sans palette validée. | Complété par D-19 : T2 préféré, palette finale ouverte |
| D-08 | Le bilan de phase 1 est validé et seule la phase 2 était autorisée à cette date. | Validation historique datée |
| D-09 | La phase 3 documentaire était explicitement autorisée. | Autorisation historique, sans validation créative ni clôture automatique |
| D-10 | La phase 4 documentaire était tracée comme autorisée. | Autorisation historique, sans validation des phases précédentes |
| D-11 | La phase 5 documentaire était autorisée. | Autorisation historique, sans architecture complète validée |
| D-12 | Les bilans fournis étaient validés et la phase 6 documentaire autorisée. | Validation documentaire limitée, sans clôture automatique |
| D-13 | Socle MVP simple, confirmation humaine, 3D optionnelle et aucun outil de suivi complexe. | Validé |
| D-14 | Aucun paiement en ligne dans le MVP, en aucun cas ; paiement et acomptes par Vina sur WhatsApp, hors site. | Validé ; formulation absolue qui remplace « exclu par défaut » |
| D-15 | Le panier est persisté côté serveur. | Validé ; panier uniquement local non retenu |
| D-16 | Supabase est la piste principale pour la base, l’authentification et la persistance serveur. | Choix historique ; précisé par D-27/SRC-97 |
| D-17 | Click-to-chat avec texte prérempli et récapitulatif stable, photos/liens possibles, sans envoi automatique. | Validé historiquement ; repli encadré D-42/Q-607 ; Cloud API D-30 retenu après consentement/configuration |
| D-18 | Français uniquement et une seule devise, le franc CFA. | Validé ; lancement au Bénin confirmé par D-37 |
| D-19 | T2 — Violet d’Atelier est la direction créative préférée. | Préférence validée ; palette finale ouverte, violet non imposé sur tout le site |
| D-20 | Les documents Digital Experience sont mis de côté pour le périmètre actuel. | Validé/reporté ; Q-114/Q-306 résolues pour ce périmètre seulement |
| D-21 | Comptes clients/historique après MVP ; filtres avancés, recherche complète, favoris et alertes de stock demandés avec séquencement à définir. | Évolutions demandées ; sélecteur simple de lots conservé dans le MVP |
| D-22 | Implémentation directe et spécifications, sans environnement fictif séparé pour le moment. | Directive historique/subordonnée à SRC-96 ; PARTIE II documentaire autorisée par D-32, mais tests, comptes réels, intégrations et déploiement à autoriser explicitement |
| D-23 | En cas de problème : recommandation motivée, implémentation autorisée dans les livrables, puis bilan problème → recommandation → implémentation → écart/reste à faire. | Mode de travail validé ; pas de blocage systématique sur les choix actés |
| D-24 | Catalogue mixte : créations uniques, reproductibles et adaptées à un client, avec règle et quantité par article. | Principe validé ; règles par article à documenter |
| D-25 | Prix généralement fixes et visibles, suppléments possibles pour lots/tailles/variantes ; Vina peut masquer/afficher le prix. | Exigence validée ; montants et règles de suppléments à définir |
| D-26 | Administration : catégories/photos, comptes individuels avec récupération, statuts de demandes/commandes et récapitulatif des ventes validées par Vina. | Exigences validées ; taxonomie et règles à spécifier, sans CRM automatisé complet |

## 3. Types d’offre à distinguer

| Type d’offre | Description consolidée | Parcours de travail |
|---|---|---|
| Création disponible | Pièce déjà réalisée et proposée à la vente, avec une règle et une quantité disponibles par article | Catalogue → fiche → sélection éventuelle dans le panier serveur → demande globale → échange WhatsApp → confirmation humaine |
| Création reproductible | Création pouvant être reproduite selon la quantité et les règles validées par Vina | Catalogue → règle/quantité par article → sélection → demande → étude/confirmation humaine |
| Création adaptée à un client | Création personnalisée ou adaptée à une demande ; elle peut aboutir à une pièce unique | Formulaire léger + WhatsApp → étude humaine de faisabilité, prix et délai → confirmation |

**Statut :** le catalogue mixte unique/reproductible/adapté est acté par D-24. Les règles exactes par article, les catégories et le volume restent à documenter avec Vina.

## 4. Cycle de vie et états conceptuels

### 4.1 Création

Publication, disponibilité, réservation et confirmation restent quatre notions distinctes. Les noms exacts des états et les règles de transitions seront spécifiés avec Vina ; ils ne sont pas réduits à un booléen.

| État conceptuel | Conséquence à spécifier |
|---|---|
| Brouillon | Non visible publiquement ; contenu en préparation |
| Publié | Visible, sans signifier automatiquement disponible ou réservée |
| Disponible | Peut être demandée selon la règle et la quantité de l’article |
| Sur commande / adapté | Nécessite une étude ou une confirmation humaine selon le cas |
| Indisponible | Ne pas présenter la pièce comme commandable ; préserver les autres lignes du panier |
| Archivé | Non visible publiquement ; archivage/réattribution privilégié plutôt que suppression destructive si possible |

### 4.2 Demande et commande

Les statuts doivent permettre à Vina de distinguer demande, réception et confirmation. Les commandes lancées, en cours et annulées sont également distinguées ; seul un récapitulatif des ventes validées par Vina alimente le résumé des ventes. Une redirection WhatsApp ne crée automatiquement aucun de ces statuts.

## 5. Sémantique de la commande assistée

1. **Sélection dans le panier serveur :** articles choisis et persistés côté serveur.
2. **Demande :** recommandation technique à valider en G2 : enregistrement côté serveur à la soumission, avant redirection WhatsApp ; la demande doit être visible et annulable dans l’administration, sans implémentation automatique.
3. **Échange WhatsApp :** Cloud API retenu D-30 avec récapitulatif stable ; click-to-chat D-17 historique/repli encadré D-42/Q-607, sans envoi automatique présumé.
4. **Confirmation humaine :** Vina confirme disponibilité, prix et modalités selon les règles écrites ; aucun délai n’est confirmé avant validation de la capacité de production.
5. **Paiement et acompte :** gérés par Vina sur WhatsApp, hors site ; aucun paiement en ligne au MVP.
6. **Livraison, zones, retraits et retours :** gérés manuellement par Vina, sans module site au MVP.

## 6. Informations initiales et leur statut actuel

| Information initiale | Statut après SRC-95 |
|---|---|
| Catalogue mixte de pièces uniques et créations reproductibles | Complété par D-24 avec les adaptations à un client ; règles et quantités par article à documenter |
| Prix variables ou sur devis | Remplacé pour le MVP par D-25 : prix généralement fixes et visibles, suppléments à définir, masquage possible par Vina |
| Finalisation selon les cas | Paiement/acompte sur WhatsApp par Vina (D-14), livraison manuelle (Q-109), annulation à écrire avec Vina |
| Priorité administrative : catalogue et photos | Confirmé ; prix et liste/détail des demandes sont également prioritaires, autres tâches après observation |

## 7. Règles commerciales à confirmer

| ID | Question | Statut consolidé | Responsable proposé | Impact |
|---|---|---|---|---|
| R-01 | Quelles catégories et quel volume de créations sont prêts à être publiés ? | Partiel : catégories/volume à définir pendant le développement | Vina / porteur | Navigation et catalogue |
| R-02 | Quels prix, suppléments et masquages s’appliquent par article ? | Partiel : prix généralement fixes et visibles (D-25) ; suppléments à définir | Vina | Fiches, panier et demande |
| R-03 | Quelles variantes existent réellement ? | Partiel : modèle flexible et limité à une utilité réelle | Vina | Fiches et récapitulatif |
| R-04 | Quelle règle et quelle quantité pour chaque création unique, reproductible ou adaptée ? | Partiel : principe D-24 acté, règles par article ouvertes | Vina | Disponibilité et quantités |
| R-05 | Comment fonctionnent disponibilité, réservation et annulation ? | Partiel : états séparés actés, règles d’annulation à écrire | Vina | Panier et confirmation |
| R-06 | Quels délais et quelle capacité de production Vina peut-elle garantir ? | Contrainte actée : aucun délai promis avant validation ; capacité ouverte | Vina | Personnalisation et promesses |
| R-07 | Quels champs et références sont nécessaires à la personnalisation ? | Partiel : formulaire minimal, références facultatives et sélecteur simple de lots ; champs exacts ouverts | Vina | Formulaire et demandes |
| R-08 | Quels paiements et règles d’acompte Vina gère-t-elle sur WhatsApp ? | Canal acté par D-14 ; règles commerciales ouvertes | Vina | Confirmation de commande |
| R-09 | Quelles zones, livraisons, retraits et retours Vina propose-t-elle manuellement ? | Gestion manuelle actée ; informations pratiques ouvertes | Vina | Informations client |
| R-10 | Qui administra le site et comment les accès sont-ils récupérés/transférés ? | Comptes individuels et récupération exigés ; personnes/propriété/transfert ouverts | Porteur / Vina | Permissions et accès |
| R-11 | Quelles informations pratiques et quelles langues sont nécessaires ? | Français et franc CFA actés (D-18) ; informations pratiques ouvertes | Vina / porteur | Contenus et parcours |

Aucune de ces règles ne doit être déduite d’une préférence graphique ou d’un exemple de site.

## 8. Concepts de données à examiner, sans schéma technique

- création, catégorie, type d’offre, règle et quantité disponibles ;
- variantes réellement utiles et suppléments à définir ;
- panier serveur avec identifiant opaque et autorisations ;
- demande, réception, confirmation, commandes lancées/en cours/annulées et ventes validées ;
- photos et vidéos avec originaux, associations, manifeste, droits et consentements ;
- comptes individuels, récupération/révocation et permissions ;
- instantanés de prix et de lignes pour garder l’historique compréhensible.

Le modèle conceptuel ne préjuge pas d’un schéma SQL, d’un CMS ou d’une architecture implémentée. Supabase + PostgreSQL est retenu pour la base, l’authentification et la persistance (D-27/SRC-97), sans configuration validée.

## 9. Critères de complétude et prochaine étape

- Les types d’offre et leurs parcours sont décrits sans inventer de règle commerciale.
- Les décisions actées sont distinguées des propositions et des points ouverts.
- Publication, disponibilité, réservation, demande, réception et confirmation ne sont pas confondues.
- Les tâches d’administration sont cartographiées dans `PROFILS_SCENARIOS.md` et `../04-ux/ADMINISTRATION_MOBILE.md`.
- Les actifs et droits sont à inventorier dans `INVENTAIRE_ACTIFS.md`, sans association supposée image/produit.

**Prochaine étape :** revue humaine du dossier Sprint 01 et validation des points R-01 à R-11 avec Vina, selon D-52/SRC-108 (référence proposée). Ne pas bloquer sur les choix déjà actés ; aucune implémentation, donnée réelle, secret, test ou production n’est autorisé par cette actualisation.
