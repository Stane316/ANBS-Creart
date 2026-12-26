# Exigences du MVP — ANBS’ Créart

**Version :** 0.9 — transition PARTIE III
**Date :** 25 décembre 2026 (Africa/Lagos) — clarification D-50/SRC-106
**Statut :** **synthèse PARTIE I actualisée ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique ; G2/G3 validés, prompt 01 autorisé en G4 ; implémentation non réalisée**
**Base :** décisions D-01 à D-50, directives consolidées dans [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md), sources SRC-95 à SRC-106

> **Validation documentaire, pas validation de solution.** Les choix explicitement actés sont repris ci-dessous, avec SRC-97 et les décisions PARTIE II : Supabase + PostgreSQL D-27, React + TypeScript + Tailwind CSS/CSS D-29, Cloud API D-30, exclusions Shopify/WordPress D-28 et benchmark Netlify/Vercel/Cloudflare D-31. Ils ne valent pas architecture implémentée, test, déploiement ou conformité juridique. Le document [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md) fait foi pour les statuts détaillés et les points encore ouverts ; la PARTIE II documentaire est autorisée par D-32/SRC-98 et **G2/G3 sont validés par D-45/SRC-101**, avec les points ouverts conservés ; les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103.

> **État courant — transition PARTIE III (D-49/SRC-105 et D-50/SRC-106) :** la PARTIE II est close. La PARTIE III est ouverte pour l’**audit documentaire de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le gate G6 est limité à cette documentation ; **G5 reste non autorisée**. Q-606 et les autres points ouverts restent tracés. Les formulations antérieures des sections historiques ne représentent pas l’état courant.

## 1. Périmètre MVP consolidé

| ID | Exigence MVP | Statut documentaire | Lien |
|---|---|---|---|
| MVP-01 | Catalogue mixte de créations uniques, reproductibles et adaptées, avec catégories, photos et quantités par article | Principe validé ; taxonomie, actifs et règles par article à documenter pendant le développement | D-24, Q-101/Q-103/Q-104 |
| MVP-02 | Panier multi-articles **persisté côté serveur** | Panier serveur validé par D-34 ; Supabase + PostgreSQL D-27 ; l’indication SRC-96 sans panier est historique ; aucun schéma ou configuration validée | D-02, D-15, D-27, D-34, Q-204/Q-502, CF-01 |
| MVP-03 | Récapitulatif visuellement fiable et transmission via Cloud API ; click-to-chat avec texte prérempli et photos/liens reste historique/repli, sans envoi automatique présumé | Cloud API retenu D-30 ; articulation avec D-17 encadrée par D-42/Q-607 ; page stable, médias et enregistrement à spécifier | D-03, D-17, D-30, Q-202/Q-203/Q-607 |
| MVP-04 | Formulaire léger avec références facultatives et sélecteur simple de lots existants ou aucun choix | Exigence validée ; champs exacts et mécanisme d’enregistrement à spécifier | D-04, D-21, Q-107/Q-205 |
| MVP-05 | Administration avec gestion des catégories/photos, comptes individuels avec récupération, listes/détails et statuts gérés par Vina | Exigences validées ; taxonomie des statuts et règles de ventes à spécifier | D-05, D-26, Q-110/Q-112/Q-115 |
| MVP-06 | Prix généralement fixes et visibles, avec suppléments possibles selon lot/variante et possibilité pour Vina de masquer/afficher le prix | Exigence validée ; montants et règles de suppléments à définir, aucun total fictif | D-25, Q-102 |
| MVP-07 | Paiement et acompte gérés par Vina sur WhatsApp, hors site ; paiement en ligne exclu du MVP en aucun cas | **Validé** | D-14, Q-108 |
| MVP-08 | Livraison, zones, retraits et retours gérés manuellement par Vina, sans module site à ce stade | Périmètre validé | Q-109 |
| MVP-09 | Bénin, français uniquement et une seule devise, le franc CFA | **Validé** | D-18/D-37, Q-111 |
| MVP-10 | SEO technique/éditorial de base, accessibilité WCAG 2.2 AA visée, performance mesurée et sécurité serveur | Cibles validées comme exigences ; aucune conformité ou mesure acquise | Q-601/Q-602, EXQ-SEC, EXQ-A11Y |
| MVP-11 | Sauvegarde de la base et des originaux ; recommandation d’inclure déclinaisons, manifestes, droits et permissions | Base + originaux actés comme exigence, sans export ni restauration réalisé ; périmètre complet et RPO/RTO à définir | Q-604, EXQ-BCK |
| MVP-12 | Journaux minimaux, alertes de quotas/coûts si nécessaires et runbook simple, sans outil de suivi complexe | Principe validé ; choix exact à spécifier | D-13, Q-605 |

## 2. Classification proposée et décisions d’évolution

### MVP — socle à conserver

- Catalogue, catégories et administration des photos, avec originaux et associations à documenter.
- Panier multi-articles persisté côté serveur selon D-15 et confirmé par D-34.
- Récapitulatif stable avec photos/liens et transmission Cloud API retenue D-30 ; click-to-chat D-17 reste historique/repli encadré D-42/Q-607, sans envoi automatique présumé.
- Formulaire minimal avec références facultatives et sélecteur simple de lots existants ou aucun choix.
- Administration privée : catégories, photos, prix, listes/détails, comptes individuels et statuts gérés par Vina.
- Récapitulatif de ventes limité aux éléments validés comme commandes confirmées par Vina.
- Paiement/acompte hors site via WhatsApp ; aucune livraison automatisée ou CRM complet.
- Bénin, français uniquement et franc CFA comme seule devise (D-37).
- SEO de base, accessibilité, sécurité, performance mesurée et sauvegarde base + originaux.

### Évolutions demandées ou optionnelles

- **Comptes clients et historique :** intégration possible après le MVP, comme souhaité par le porteur.
- **Filtres avancés, recherche complète, favoris et alertes de stock :** fonctions demandées pour une évolution ; leur séquencement exact reste à définir. Elles ne doivent pas être confondues avec le sélecteur simple de lots nécessaire au MVP.
- **3D :** optionnelle et non imposée ; à réexaminer seulement si une valeur réelle et un budget sont démontrés.
- **Multi-langues ou multi-devises :** non retenus dans le périmètre actuel, contrairement à une éventuelle évolution future explicitement demandée.

### Hors périmètre ou reporté

- Paiement en ligne au MVP, en aucun cas.
- Module de livraison/calcul de zones sur le site à ce stade.
- CRM automatisé complet et outil de suivi complexe.
- Documents Digital Experience mis de côté pour le périmètre actuel.
- Copie de Marvin Cream Shop ou de `malvis-glam-shop.base44.app`.
- Roadmap de sprints, prompts d’implémentation et code final dans ce document.

## 3. Critères de réussite du MVP

| Critère | Preuve à produire lors d’une étape future autorisée | État actuel |
|---|---|---|
| Vina peut gérer catégories, photos et associations depuis l’administration | Scénarios d’administration à spécifier puis vérifier | Exigence validée, non implémentée |
| Le catalogue distingue pièces uniques, reproductibles et adaptations | Règles par article et quantité validées | Principe validé, règles à documenter |
| Le client voit un prix cohérent ou peut le masquer selon le choix de Vina | Vérification des prix fixes/suppléments et de l’affichage admin | Exigence validée, non testée |
| Le panier conserve plusieurs articles après rechargement grâce à la persistance serveur | Spécifier puis tester selon D-34 après implémentation et autorisation | Non testé ; panier serveur validé D-34 |
| Le formulaire permet de choisir un lot proche ou aucun lot | Vérification du sélecteur simple et du formulaire minimal | Exigence validée, non testée |
| La demande est enregistrée sans prétendre que WhatsApp a été contacté | Vérification de la création serveur avant redirection et des statuts admin | Recommandation technique du dossier G2 à confirmer/spécifier, non implémentée ; autorisation G5 requise |
| Vina peut suivre et annuler les demandes/commandes avec des étiquettes | Vérification des statuts et de la séparation demande/commande | Exigence validée, taxonomie à spécifier |
| Le récapitulatif de ventes ne comprend que les ventes validées | Vérification des montants et statuts confirmés | Exigence validée, règles à spécifier |
| Les photos/vidéos et leurs droits sont documentés avant publication | Inventaire des originaux, associations, licences et consentements | Inventaire en attente |
| Les parcours publics/admin respectent la cible WCAG 2.2 AA | Évaluation automatisée et manuelle après implémentation | Cible validée, non évalué |
| La base et les originaux peuvent être sauvegardés et restaurés | Test de sauvegarde/restauration dans un environnement autorisé | Non réalisé |
| Aucun paiement en ligne ou module de livraison automatisé n’est ajouté | Revue du périmètre | Documentaire seulement |

## 4. Points restant à spécifier

Les statuts actualisés de toutes les questions sont dans [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md). Les points importants restant ouverts sont :
- Panier serveur : périmètre validé par D-34 ; identifiants, autorisations et persistance à spécifier ;
- Q-606 : méthode de comparaison validée par D-41 ; fournisseur final d’hébergement encore ouvert ;
- Q-607 : cadre D-42 validé ; compte, consentement, quotas, coûts, webhooks et médias à spécifier ;
- Q-608 : règle D-43 validée ; convention Tailwind/CSS à documenter ;

- taxonomie exacte des catégories et comportement de suppression ;
- règles de suppléments de prix et liste finale des variantes ;
- règles d’annulation et capacité de production ;
- mécanisme d’enregistrement fiable de la demande avant redirection WhatsApp à confirmer/spécifier, sans implémentation sans autorisation G5 ;
- taxonomie des statuts et règles du récapitulatif de ventes ;
- inventaire des photos/vidéos, droits et consentements ;
- palette finale et polices après rendu avec les actifs réels ;
- propriétaire et transfert du domaine/hébergement/comptes ;
- périmètre complet des sauvegardes, RPO/RTO, journaux et maintenance ;
- analyse applicable avant production ou collecte de données réelles.

Les questions Q-601 à Q-605 ne sont pas toutes équivalentes : Q-602 est résolue comme cible WCAG 2.2 AA ; Q-601 conserve les Core Web Vitals comme référence avec budgets à fixer ; Q-603 à Q-605 restent partielles. Se référer au document de directives pour éviter toute lecture globale erronée.

## 5. Préparation à la conception et mode de travail

Cette phase fournit les exigences fonctionnelles et les choix documentaires. La PARTIE II est close par D-49/SRC-105 et **G2/G3 ainsi que les dates indicatives sont validés par D-45/SRC-101**. Le prompt Sprint 01 est autorisé en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire du Sprint 01 pour revue dans `08-partie-ii/sprint-01/`**. Les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103. D-50/SRC-106 ouvre la PARTIE III documentaire pour l’audit de l’écosystème et de l’agentique. Ce document ne crée pas de schéma SQL et ne produit pas de code. Toute implémentation exige une autorisation explicite distincte en G5, qui reste non autorisée.

Pour les prompts et sprints ultérieurs, le mode de travail historique D-23 reste : **problème → recommandation motivée → implémentation autorisée → bilan de l’écart et du résultat**. Il ne vaut pas autorisation actuelle : SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-98 autorise la PARTIE II documentaire, et les actions avec données réelles, secrets, comptes, intégrations, tests ou production restent soumises à autorisation explicite.

**Non réalisé :** POC, architecture complète finale, code, tests, export réel, test de restauration ou déploiement.
