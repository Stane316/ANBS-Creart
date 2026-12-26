# PARTIE II — Roadmap et Sprint Planning proposés

**Version :** 1.0 — lancement documentaire du Sprint 01
**Date :** 26 décembre 2026 (UTC) — directive D-52/SRC-108, référence de consolidation proposée
**Statut :** **G2/G3 validés par D-45/SRC-101 ; prompt 01 autorisé en G4 par D-46/SRC-102 ; Sprint 01 documentaire exécuté pour revue par D-52/SRC-108 (référence proposée) ; sprints 02/03 documentaires consolidés pour revue par D-47/SRC-103 ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 ; G5 non autorisée**
**Dépendances :** [Recommandations d’arbitrage](ARBITRAGES_RECOMMANDATIONS.md), [Spécifications et Product Backlog](SPECIFICATIONS_ET_BACKLOG.md) et [source de vérité des décisions](../07-synthese/DECISIONS_ET_DIRECTIVES.md)
**Directive de séquencement :** D-44/SRC-100 ; **validation G2/G3 :** D-45/SRC-101 ; **autorisation G4 du prompt 01 :** D-46/SRC-102 ; **consolidation des sprints 02/03 :** D-47/SRC-103 ; **transition PARTIE III :** D-49/SRC-105 et D-50/SRC-106

> **Limite.** Cette roadmap ne planifie pas l’implémentation. Elle conserve le planning historique de la PARTIE II documentaire, close par D-49/SRC-105, et renvoie au dossier `09-partie-iii/` pour la phase courante. Chaque prompt de sprint doit être examiné et explicitement autorisé séparément en G4. Toute action de code, POC, test, installation, compte réel, intégration réelle, export/restauration réelle ou déploiement exige une autorisation distincte en G5.

> **Clarifications du porteur tracées par D-44/SRC-100.** Ne pas prendre en compte d’éventuelles remises ou leur calcul dans la recherche et la documentation demandées. Le mot « script » désigne ici un **prompt de sprint documentaire en G4**, pas un script de développement. Les trois sprints portent sur la documentation et l’architecture ; le développement reste une étape ultérieure conditionnelle. Les dates ci-dessous sont **indicatives et validées en G3 par D-45/SRC-101**, sans devenir un engagement de production ; leur exécution reste conditionnée à l’autorisation G4 du prompt concerné.

> **État courant — transition PARTIE III (D-49/SRC-105 et D-50/SRC-106) :** la PARTIE II est close. La PARTIE III est ouverte pour l’**audit documentaire de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le gate G6 est limité à cette documentation ; **G5 reste non autorisée**. Q-606 et les autres points ouverts restent tracés. Les formulations antérieures des sections historiques ne représentent pas l’état courant.

## 1. Suite logique et phases restantes

| Phase | Gate et état actuel | Travail restant | Résultat attendu et autorisation |
|---|---|---|---|
| 1. Figer les spécifications | **G2 — validé par le porteur le 26 décembre 2026 (UTC) (D-45/SRC-101), points ouverts conservés** | Suivre les points ouverts avec responsables ; ne pas les présenter comme résolus sans validation. | Dossier de spécifications validé en G2 ; aucune implémentation automatique. |
| 2. Valider le backlog et la séquence | **G3 — validé par le porteur le 26 décembre 2026 (UTC) (D-45/SRC-101), dates indicatives validées** | Exécuter la séquence validée et conserver P2-B13 après le MVP ; ajuster uniquement par un nouvel arbitrage. | Backlog, dépendances, trois sprints et calendrier indicatifs validés. |
| 3. Préparer les prompts un par un | **G4 — prompt 01 autorisé par D-46/SRC-102 ; sprints 02/03 continués en documentation par D-47/SRC-103** | Exécuter le prompt 01 selon le planning et les validations disponibles ; produire directement les livrables documentaires des sprints 02/03 sans générer leurs prompts dans cette passe. | Un prompt à la fois lorsqu’il est utilisé, avec autorisation explicite du porteur. |
| 4. Exécuter la documentation des trois sprints | **Sprint 01 documentaire exécuté pour revue par D-52/SRC-108 (référence proposée) ; Sprint 02/03 documentaires consolidés pour revue par D-47/SRC-103** | Relier les sous-sprints, produire les livrables documentaires, actualiser les registres et le journal, puis présenter la revue humaine. | Documentation associée et propositions d’architecture ; bilan problème → recommandation → action → écart/reste à faire. |
| 5. Clôturer la PARTIE II | **Close par D-49/SRC-105** | Conserver les livrables et les points ouverts, notamment Q-606 ; ne pas rouvrir implicitement la phase. | Clôture documentaire tracée ; validations humaines restantes selon leur sujet. |
| 6. Développement et exploitation — conditionnels | **G5 — non autorisée** | Définir séparément l’environnement, les scripts de code, POC, tests, comptes, intégrations, exports/restaurations et déploiement uniquement si le porteur l’autorise. | Aucune date, aucun nombre et aucun nom de script de code à ce stade. Autorisation distincte nécessaire. |
| 7. PARTIE III — audit documentaire | **G6 documentaire ouvert par D-49/SRC-105 et D-50/SRC-106 ; dossier de synthèse validé par le porteur le 26 décembre 2026 (UTC), D-52/SRC-108 (référence proposée)** | Audit de l’écosystème et de l’agentique dans `09-partie-iii/`, sans implémentation ni clôture technique revendiquée. | Documentation d’audit, constats et recommandations ; points ouverts restants ; G5 reste non autorisée. |

### Points ouverts à traiter sans les inventer

- **Catalogue et règles métier :** taxonomie et volume, prix et suppléments, variantes, quantité par article, réservation/indisponibilité/annulation, capacité et délais, champs de personnalisation, informations pratiques, tâches d’administration et inventaire des actifs/droits — notamment Q-101 à Q-113 et Q-115.
- **Marque et UX :** positionnement, promesse, palette/typographie finales, droits et prises de vue — notamment Q-301 à Q-305, Q-307 et Q-402.
- **Panier, demande et WhatsApp :** mécanisme de demande serveur, listes/détails, statuts et annulation, page stable, consentement, compte, quotas, coûts, webhooks et tests — notamment Q-201 à Q-208, Q-205/Q-503 et Q-606/Q-607.
- **Architecture et exploitation :** permissions, sécurité, budget, analyse juridique avant production/données réelles, performance, sauvegardes/RPO/RTO, maintenance et tests autorisés — notamment Q-501 à Q-506 et Q-601 à Q-605. Q-606 reste ouvert pour le fournisseur final.

## 2. Inventaire des prompts planifiés

**Trois prompts documentaires au total, un par sprint.** Chaque prompt contient les trois sous-sprints de son sprint ; il n’y a pas de prompt distinct par sous-sprint. Le prompt 01 est **autorisé pour utilisation en G4 par D-46/SRC-102**. La passe D-47/SRC-103 produit directement les livrables documentaires des sprints 02/03 et un prompt de transfert workspace ; elle ne génère pas les prompts 02/03.

| Unité | Nom proposé du prompt | Sprint couvert | Statut |
|---|---|---|---|
| Prompt 01 | [PROMPT_SPRINT_01_METIER_CATALOGUE_UX.md](prompts/PROMPT_SPRINT_01_METIER_CATALOGUE_UX.md) | Sprint 01 — métier, catalogue, médias et UX | **Autorisé en G4 — D-46/SRC-102 ; exécution documentaire pour revue par D-52/SRC-108 (référence proposée)** |
| Prompt 02 | **PROMPT_SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md** | Sprint 02 — panier, demande, administration et architecture | Planifié ; non généré, à examiner et autoriser séparément en G4 |
| Prompt 03 | **PROMPT_SPRINT_03_INTEGRATION_QUALITE_EXPLOITATION.md** | Sprint 03 — intégrations, hébergement, qualité et exploitation | Planifié ; non généré, à examiner et autoriser séparément en G4 |

Dossier des prompts : 08-partie-ii/prompts/ — seul le prompt 01 y est créé et autorisé G4 pour le moment. Le dossier d’exécution documentaire est [sprint-01/README.md](sprint-01/README.md) ; il est préparé pour revue par D-52/SRC-108 (référence proposée). Les livrables de consolidation D-47/SRC-103 sont dans `08-partie-ii/`. Le nombre de scripts de développement ne fait pas partie de cet inventaire : il sera défini uniquement dans une phase G5 explicitement autorisée.

## 2bis. Livrables de consolidation D-47/SRC-103

- [Bilan de consolidation documentaire](BILAN_PARTIE_II_DOCUMENTAIRE.md)
- [Ponts entre les sous-sprints](PONTS_ENTRE_SOUS_SPRINTS.md)
- [Sprint 02 — panier, demande et architecture](SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md)
- [Sprint 03 — intégrations, qualité et exploitation](SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md)
- [Prompt de transfert vers le workspace](PROMPT_TRANSFERT_DOCUMENTATION_WORKSPACE.md)

## 3. Planning global indicatif

Hypothèses de planification validées en G3 par D-45/SRC-101 : début le lundi 4 janvier 2027, trois sprints de cinq jours ouvrés, trois sous-sprints par sprint, sans jour férié ni weekend compté. La consolidation documentaire D-47/SRC-103 est datée du 25 décembre 2026 ; les dates de janvier restent indicatives pour les validations et actions futures. L’exécution technique reste conditionnée aux autorisations applicables et à la disponibilité de Vina/le porteur.

| Sprint | Dates indicatives | Durée | Sous-sprints | Éléments du backlog principalement concernés |
|---|---|---:|---|---|
| Sprint 01 — Métier, catalogue, médias et UX | 4 au 8 janvier 2027 | 5 jours ouvrés | 01.1, 01.2, 01.3 | P2-B01, P2-B02, P2-B03, P2-B05, P2-B09, P2-B10 |
| Sprint 02 — Panier, demande, administration et architecture | 11 au 15 janvier 2027 | 5 jours ouvrés | 02.1, 02.2, 02.3 | P2-B04, P2-B06, P2-B08 |
| Sprint 03 — Intégrations, qualité et exploitation | 18 au 22 janvier 2027 | 5 jours ouvrés | 03.1, 03.2, 03.3 | P2-B07, P2-B10, P2-B11, P2-B12 |

P2-B13 — évolutions après MVP — reste hors de ces trois sprints tant que l’observation de Vina et une validation du backlog ne l’ont pas prévu.

## 4. Structure détaillée des trois sprints

### Sprint 01 — Métier, catalogue, médias et UX

| Champ | Contenu prévu |
|---|---|
| Dates et durée | 4 au 8 janvier 2027, cinq jours ouvrés, dates indicatives validées en G3 ; utilisation conditionnée à l’autorisation G4 du prompt 01. |
| Objectif et périmètre | Figer les règles métier et les spécifications du catalogue, des actifs/médias, de la personnalisation et des parcours UX. Traiter P2-B01, P2-B02, P2-B03, P2-B05, P2-B09 et P2-B10 sans développer de fonctionnalité. |
| Décisions prises et prérequises | Conserver D-13, D-18, D-19, D-20, D-24, D-25, D-35, D-36, D-37, D-38, D-39 et D-40. Confirmer avec Vina les règles encore ouvertes plutôt que les inventer. |
| Contraintes techniques | Documentation et architecture de l’information seulement ; React/TypeScript et Tailwind CSS/CSS restent des choix documentaires D-29/D-43, sans code. Supabase/PostgreSQL reste conceptuel. Français uniquement, Bénin et franc CFA selon D-37. Aucune remise ni calcul de remise. |
| Critères observables | Chaque règle critique est validée ou explicitement ouverte avec responsable ; les actifs et droits sont inventoriés ou marqués manquants ; les champs et états UX sont documentés ; aucune photo n’est supposée disponible ; aucun test n’est revendiqué. |
| Environnement et données | Workspace documentaire, documents existants et informations fournies par Vina. Aucun compte, API, donnée personnelle réelle ou actif non autorisé. Exemples fictifs uniquement s’ils sont nécessaires et identifiés comme tels. |
| Risques et points d’alerte | Informations métier manquantes, droits/photos non fournis, palette ou typographie présumée validée, extension vers des évolutions hors MVP, ou ajout involontaire d’une remise. Arrêt et arbitrage si un point critique change le périmètre. |
| Autorisation | D-32 autorise la documentation, D-45/SRC-101 a validé G2/G3 et **D-46/SRC-102 autorise le prompt 01 pour utilisation en G4**. **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire pour revue** ; le dossier `sprint-01/` reste soumis à validation humaine. Code, tests, comptes et intégrations exigent G5. |
| Bilan attendu | Règles métier et inventaire des actifs actualisés, propositions UX/personnalisation relues, décisions et questions mises à jour, et journal avec le bilan et les écarts. |
| Planning et coordination | Agent : préparation et traçabilité. Vina : règles métier, actifs et validations métier. Porteur : G2/G3 validés, autorisation G4 du prompt 01 et revue de fin de sprint. Points de contrôle à la fin de chaque sous-sprint. |

| Sous-sprint | Date indicative | Travail et résultat attendu |
|---|---|---|
| 01.1 — Règles métier et cadrage | 4 au 5 janvier 2027 | Atelier de relecture des règles catalogue, prix, variantes, disponibilité, annulation, personnalisation et suivi financier manuel ; validation ou responsable pour chaque point ouvert. |
| 01.2 — Catalogue, actifs et médias | 6 janvier 2027 | Taxonomie et associations proposées ; inventaire des originaux, auteurs, licences/consentements et manquants ; aucune association supposée. |
| 01.3 — Personnalisation, UX et revue | 7 au 8 janvier 2027 | Champs du formulaire, sélecteur simple de lots, états UX et critères documentaires ; revue de fin de sprint et bilan des écarts. |

### Sprint 02 — Panier, demande, administration et architecture

| Champ | Contenu prévu |
|---|---|
| Dates et durée | 11 au 15 janvier 2027, cinq jours ouvrés, dates indicatives conditionnées à la revue du Sprint 01. |
| Objectif et périmètre | Spécifier le panier serveur, la demande et son instantané, l’administration mobile, les permissions et le modèle de données conceptuel. Traiter P2-B04, P2-B06 et P2-B08. |
| Décisions prises et prérequises | Conserver D-05, D-15, D-26, D-27, D-34, D-36, D-38 et D-39. G2 est validé pour le dossier (D-45/SRC-101) ; le mécanisme de création serveur avant transmission reste à confirmer/spécifier avant toute implémentation ; Q-205/Q-503 restent tracés. |
| Contraintes techniques | Panier serveur obligatoire ; identifiants stables, instantanés et séparation panier/demande/commande confirmée. Autorisations serveur, médias publics/privés et secrets non exposés. Aucun schéma SQL, code ou configuration réelle. |
| Critères observables | Les trois concepts panier, demande et commande confirmée sont distincts ; la matrice de permissions est documentée ; les listes/détails, statuts et annulation sont spécifiés ; les règles du suivi financier manuel sont validées ou ouvertes ; aucun statut n’est déduit d’un clic ou d’une API. |
| Environnement et données | Documents et entités fictives uniquement pour illustrer le modèle. Aucun accès à une base réelle, à un compte administrateur ou à des données clients. |
| Risques et points d’alerte | Doublons de demande, exposition de données privées, confusion entre réception et confirmation, taxonomie des statuts non validée, ou création prématurée du fichier ARCHITECTURE_CIBLE.md. |
| Autorisation | Documentation et propositions conceptuelles consolidées par D-47/SRC-103, sans générer le prompt 02 dans cette passe. La création du fichier ARCHITECTURE_CIBLE.md exige une validation humaine explicite séparée ; code, tests et comptes exigent G5. |
| Bilan attendu | Panier/demande/administration actualisés, modèle de données et matrice de sécurité relus, architecture proposée sans schéma réel, questions et risques actualisés. |
| Planning et coordination | Agent : spécification et traçabilité. Vina : statuts, annulation et tâches administration. Porteur : validation des points techniques et revue de fin de sprint. |

| Sous-sprint | Date indicative | Travail et résultat attendu |
|---|---|---|
| 02.1 — Panier serveur et modèle de données | 11 au 12 janvier 2027 | Lignes, variantes, quantités, identifiants, instantanés et relations conceptuelles selon D-34/D-27 ; aucune implémentation. |
| 02.2 — Demande, administration et suivi manuel | 13 janvier 2027 | Demande visible/annulable, listes/détails, statuts, ventes validées et rubriques du suivi financier manuel ; mécanisme de création serveur avant transmission à confirmer/spécifier, sans implémentation. |
| 02.3 — Sécurité et revue architecture | 14 au 15 janvier 2027 | Matrice des rôles/permissions, médias publics/privés, révocation, risques et proposition d’architecture ; revue de fin de sprint. |

### Sprint 03 — Intégrations, qualité et exploitation

| Champ | Contenu prévu |
|---|---|
| Dates et durée | 18 au 22 janvier 2027, cinq jours ouvrés, dates indicatives conditionnées à la revue du Sprint 02. |
| Objectif et périmètre | Documenter WhatsApp, comparer les hébergeurs sans choisir le fournisseur, et consolider qualité, sécurité, sauvegardes et exploitation. Traiter P2-B07, P2-B10, P2-B11 et P2-B12. |
| Décisions prises et prérequises | Conserver D-13, D-27 à D-31, D-41, D-42 et D-43. Q-606 reste ouvert ; Cloud API reste conditionné au consentement et à la configuration ; le click-to-chat reste le repli encadré par D-42. |
| Contraintes techniques | Cloud API sans envoi automatique présumé ; Netlify/Vercel comparés avec Cloudflare selon D-41 ; WCAG 2.2 AA et Core Web Vitals sont des cibles, pas des résultats ; sauvegarde minimale base + originaux. Aucun outil de suivi complexe. |
| Critères observables | Le parcours WhatsApp distingue action, envoi, réception et confirmation ; la comparaison d’hébergement contient compatibilités, quotas, coûts datés, portabilité et propriété des comptes ; les exigences qualité/sauvegarde/runbook sont relues ; Q-606 reste explicitement ouvert. |
| Environnement et données | Sources documentaires et exemples fictifs seulement. Aucun numéro réel recopié, jeton, compte, intégration, export, restauration ou déploiement. |
| Risques et points d’alerte | Choix prématuré de Q-606, secrets ou numéro WhatsApp exposés, consentement/coûts non documentés, tests présentés comme exécutés, ou entrée de P2-B13 dans le MVP. |
| Autorisation | Documentation seulement consolidée par D-47/SRC-103, sans générer le prompt 03 dans cette passe. Le fournisseur final, tout compte réel, toute intégration, tout test ou toute restauration exigent une autorisation distincte ; G5 n’est pas autorisée ; la PARTIE III documentaire est ouverte séparément par D-49/D-50. |
| Bilan attendu | Étude WhatsApp, comparaison d’hébergement, plan de validation et runbook actualisés ; dossier PARTIE II consolidé pour revue et bilan des écarts. |
| Planning et coordination | Agent : documentation et consolidation. Vina/porteur : validation des règles d’intégration et d’exploitation. Porteur : revue finale de la PARTIE II et décision séparée sur Q-606. |

| Sous-sprint | Date indicative | Travail et résultat attendu |
|---|---|---|
| 03.1 — WhatsApp et hébergement | 18 au 19 janvier 2027 | Parcours Cloud API/click-to-chat, consentement, médias, webhooks, quotas/coûts ; comparaison Netlify/Vercel/Cloudflare sans choix final. |
| 03.2 — Qualité, sauvegardes et exploitation | 20 janvier 2027 | Exigences accessibilité/performance, permissions, sauvegarde base + originaux, RPO/RTO, rétention et runbook minimal ; aucun test exécuté. |
| 03.3 — Consolidation et revue PARTIE II | 21 au 22 janvier 2027 | Mise à jour des spécifications, backlog, roadmap, registres et journal ; bilan final et liste des validations restantes. |

## 5. Coordination et contrôles en action

| Moment | Responsable proposé | Action et preuve attendue |
|---|---|---|
| G2 — validé le 26 décembre 2026 (UTC) | Porteur avec Vina | Dossier de spécifications validé avec points ouverts conservés ; aucune implémentation automatique. |
| G3 — validé le 26 décembre 2026 (UTC) | Porteur | Backlog, dépendances, trois sprints et dates indicatives validés. |
| G4 — prompt 01 autorisé | Porteur | Autorisation explicite « Autorisé pour utilisation » reçue et consolidée comme D-46/SRC-102 ; Sprint 01 documentaire exécuté pour revue par D-52/SRC-108 (référence proposée) ; revue humaine restante. |
| Consolidation D-47/SRC-103 | Porteur / Vina selon le sujet | Sprints 02/03 documentaires consolidés et prompt de transfert workspace préparé ; revue humaine et points ouverts conservés. |
| Avant l’utilisation des prompts 02/03 | Agent puis porteur | Présenter un seul prompt préparé, vérifier D-13 à D-50 et les exigences, puis attendre une autorisation G4 individuelle ; les prompts 02/03 ne sont pas générés. |
| Fin de chaque sous-sprint | Agent, avec Vina/porteur selon le sujet | Consigner problème → recommandation choisie → action documentaire → écart ou point restant ; obtenir un point de contrôle. |
| Fin de chaque sprint | Porteur | Relire le bilan attendu, les livrables et les risques ; décider de la poursuite ou d’un ajustement. |
| Après Sprint 03 | Porteur | PARTIE II close par D-49/SRC-105 ; examiner le dossier PARTIE III documentaire ouvert par D-50/SRC-106 ; Q-606 reste ouvert et G5 reste non autorisée. |

## 6. Limites et exclusions

- Aucune remise, aucun calcul de remise et aucune règle de réduction ne sont ajoutés à la recherche ou à la documentation demandée.
- Les trois prompts sont des livrables documentaires planifiés, non des scripts de code. Aucun script applicatif n’est généré ou compté à ce stade.
- Aucun code, POC, test applicatif, compte réel, intégration réelle, export/restauration réelle, déploiement ou production n’est autorisé par cette roadmap. La PARTIE III documentaire est tracée séparément par D-49/D-50.
- Q-606 reste ouvert pour le fournisseur final. Les évolutions avancées P2-B13 restent après le MVP et hors des trois sprints.
- Les dates et durées sont indicatives et ont été validées en G3 par D-45/SRC-101 ; elles restent conditionnées à l’autorisation G4 du prompt concerné et peuvent être ajustées par un nouvel arbitrage.

## 7. Critères de sortie de cette étape

- G2 et G3 sont validés explicitement par D-45/SRC-101, avec les points ouverts tracés avec responsables.
- Le prompt 01 est autorisé pour utilisation en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire du Sprint 01 pour revue** ; les sprints 02/03 sont documentaires consolidés par D-47/SRC-103 et leurs prompts ne sont pas générés.
- Chaque sprint produit son bilan, ses documents actualisés et ses points de validation ; aucun test réel n’est revendiqué.
- La PARTIE II est close par D-49/SRC-105 ; les points ouverts restent tracés.
- La PARTIE III documentaire est ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique ; G5 reste non autorisée et la clôture PARTIE III exige une revue humaine.
