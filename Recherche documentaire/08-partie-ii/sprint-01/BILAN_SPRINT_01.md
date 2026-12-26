# Bilan du Sprint 01 — Métier, catalogue, médias et UX

**Version :** 0.1 — bilan pour revue humaine  
**Date :** 26 décembre 2026 (UTC)  
**Statut :** **DOSSIER DOCUMENTAIRE PRÉPARÉ POUR REVUE ; NON VALIDÉ ; AUCUNE IMPLÉMENTATION OU CONFORMITÉ REVENDIQUÉE**  
**Autorisation de base :** D-46/SRC-102  
**Directive récente :** D-52/SRC-108 — référence de consolidation proposée, à confirmer par le porteur  
**Périmètre :** P2-B01, P2-B02, P2-B03, P2-B05, P2-B09 et P2-B10 ; P2-B13 exclu

## 1. Résultat synthétique

Le Sprint 01 a produit un dossier de règles, de structures catalogue, de manifeste média et de propositions UX. Les cadres déjà validés sont appliqués sans les rouvrir. Les informations absentes sont marquées ouvertes avec un responsable proposé. Le dossier ne contient ni catalogue réel, ni prix, ni médias produit, ni formulaire fonctionnel, ni test.

Le lancement récent du porteur remplace l’ancien état courant « Sprint 01 non exécuté » pour la présente passe documentaire. Les formulations historiques conservées dans les documents décrivent l’état antérieur et ne doivent pas être lues comme une interdiction de la présente revue.

## 2. Livrables produits

| Livrable | Résultat | Limite |
|---|---|---|
| [Règles métier](01_1_REGLES_METIER.md) | Cadres D-13 à D-45, trame d’article, règles ouvertes et suivi financier manuel externe. | R-01 à R-11 et les valeurs métier restent à valider. |
| [Catalogue et fiches](01_2_CATALOGUE.md) | Deux modes de présentation, trois règles d’offre, fiche conceptuelle et états. | Aucune catégorie, création, prix ou variante réel. |
| [Manifeste des médias](01_2_MANIFESTE_MEDIAS.md) | Quatre fichiers présents identifiés, empreintes, droits/consentements et manquants. | Aucun média produit, logo, vidéo ou droit réel transmis. |
| [Personnalisation et UX](01_3_PERSONNALISATION_UX.md) | Champs proposés, lots simples, états, responsive et accessibilité. | Aucun champ, parcours ou choix visuel validé ; aucun test. |
| [README du Sprint 01](README.md) | Navigation, périmètre, exclusions et demande de revue. | La revue humaine reste nécessaire. |

## 3. Bilan problème → recommandation → action → écart

| Problème | Recommandation choisie | Action documentaire réalisée | Écart ou reste à faire |
|---|---|---|---|
| Les statuts disaient encore « prompt 01 autorisé mais sprint 01 non exécuté ». | Consigner la demande récente du porteur comme **D-52/SRC-108, référence proposée**, et distinguer l’exécution documentaire de la validation humaine. | Ajout du dossier Sprint 01, mise à jour des registres et de la navigation. | Le porteur confirme ou corrige la référence et la portée lors de la revue. |
| Les règles métier critiques restent incomplètes. | Ne pas inventer ; conserver les cadres et exposer chaque valeur manquante avec un responsable. | [01_1_REGLES_METIER.md](01_1_REGLES_METIER.md), registre des questions et risques actualisé. | Vina valide catégories, prix, suppléments, variantes, quantités, annulation, capacité et informations pratiques. |
| Le catalogue n’a pas de taxonomie ni de contenu réel. | Fournir une trame de fiche et des règles d’affichage sans créer d’articles fictifs. | [01_2_CATALOGUE.md](01_2_CATALOGUE.md). | Q-101 à Q-106 restent ouverts ; aucune publication possible sur cette base seule. |
| Aucun média produit réel n’est disponible et les droits sont inconnus. | Inventorier seulement les quatre fichiers présents et marquer tous les autres comme manquants ou non établis. | [01_2_MANIFESTE_MEDIAS.md](01_2_MANIFESTE_MEDIAS.md) et mise à jour de l’inventaire. | Vina fournit originaux, associations, auteurs, licences et consentements ; aucun actif n’est prêt à publier. |
| Le formulaire et le sélecteur de lots risquent de devenir trop larges. | Garder un formulaire minimal, une photo facultative et un choix simple parmi les lots existants ou aucun lot. | [01_3_PERSONNALISATION_UX.md](01_3_PERSONNALISATION_UX.md). | Champs exacts, consentement, traitement photo et lots réels à valider. |
| Le suivi financier pourrait introduire un paiement en ligne ou un outil complexe. | Maintenir un registre manuel léger hors site, sans paiement en ligne ni logiciel comptable complet. | Section 6 du document 01.1. | Rubriques, corrections, accès, conservation et règles d’acompte à valider avec Vina. |
| Les états UX et l’accessibilité pourraient être présentés comme acquis. | Documenter les états et les critères WCAG 2.2 AA comme cibles futures. | Sections 5 à 8 du document 01.3. | Aucun test, audit, mesure ou conformité réalisé ; tests à autoriser plus tard. |
| Le travail pouvait dériver vers P2-B13 ou vers une architecture cible. | Rappeler les exclusions et ne créer ni comptes clients/historique, ni filtres avancés, ni recherche complète, ni favoris/alertes, ni `ARCHITECTURE_CIBLE.md`. | Périmètre du README, des quatre livrables et des registres. | Aucun élément P2-B13 n’est traité ; G5 reste non autorisée. |
| La traçabilité des sources contenait des écarts de version et de chemin. | Corriger les chemins effectifs et distinguer les références documentaires des sources indépendantes. | Registre des sources, inventaire et navigation actualisés. | La revue doit vérifier les références et confirmer D-52/SRC-108. |

## 4. Décisions, questions et risques

### Décisions et références

- D-46/SRC-102 reste l’autorisation de base du prompt Sprint 01 en G4.
- D-52/SRC-108 est ajouté comme **référence de consolidation proposée** pour la directive récente de lancement ; il n’est pas présenté comme une nouvelle validation métier.
- D-49/SRC-105 et D-50/SRC-106 restent inchangés : PARTIE II close comme phase documentaire, PARTIE III documentaire ouverte pour son audit.
- Aucune décision nouvelle sur les prix, les catégories, les médias, les droits, le formulaire, le fournisseur d’hébergement ou la production n’est créée.

### Questions maintenues ouvertes

- Q-101 à Q-115 : taxonomie, prix, variantes, quantités, disponibilité, annulation, capacité, formulaire, paiements hors ligne, informations pratiques, accès, statuts, médias et tâches d’administration.
- Q-205/Q-503 : enregistrement de la demande et distinction entre clic, réception et confirmation.
- Q-505/Q-506 : analyse juridique, conservation et autorisations futures.
- Q-601 à Q-605 : performance, accessibilité, tests, sauvegardes et observabilité.
- Q-606 à Q-608 : fournisseur final, configuration WhatsApp et convention CSS ; seuls les cadres déjà validés sont appliqués.

### Risques maintenus

Les risques RSK-01 (règles métier), RSK-02 (médias et droits), RSK-08 (données personnelles), RSK-13 (UX non testée), RSK-18 (cibles prises pour des résultats), RSK-19 (autorisation technique) et RSK-21 (demande non enregistrée) restent ouverts. Le dossier Sprint 01 réduit l’ambiguïté documentaire mais ne ferme aucun risque par une affirmation non prouvée.

## 5. Demande explicite de revue du porteur

Merci de relire le dossier et d’indiquer, pour chaque point, **validé**, **à corriger** ou **à compléter** :

- [ ] la référence D-52/SRC-108 et le lancement ciblé du Sprint 01 ;
- [ ] les règles métier et les responsables proposés dans `01_1_REGLES_METIER.md` ;
- [ ] la structure catalogue et les informations à obtenir dans `01_2_CATALOGUE.md` ;
- [ ] le manifeste média et les preuves de droits/consentements dans `01_2_MANIFESTE_MEDIAS.md` ;
- [ ] les champs du formulaire, le consentement photo et le sélecteur de lots dans `01_3_PERSONNALISATION_UX.md` ;
- [ ] la trame du suivi financier manuel ;
- [ ] les critères UX, responsive et accessibilité à conserver pour les futures évaluations.

**Aucune validation n’est présumée par cette demande.** La revue peut conduire à des corrections ou à des ajouts d’informations ouvertes. Aucun passage à G5, aucun test réel, aucune intégration, aucun export, aucune restauration et aucun déploiement ne sont autorisés par ce bilan.