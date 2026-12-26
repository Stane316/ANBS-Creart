# PROMPT DE TRANSFERT INTÉGRAL — ANBS’ CRÉART

**Version :** 0.1 — préparation pour une nouvelle conversation
**Date :** 25 décembre 2026 (Africa/Lagos)
**Statut :** **PRÊT POUR RELECTURE — NON EXÉCUTÉ ; aucune implémentation, aucun accès GitHub et aucune opération Git présumés**
**Directive :** D-51/SRC-107 — adaptation de la mission reçue au projet ANBS’ Créart
**Nature :** prompt documentaire autonome, pas un script de développement

## PARTIE I — État de préparation du transfert

### Ce qui a été reconstruit avec certitude

- Le projet est **ANBS’ Créart**, marque de créations artisanales au crochet portée par Vina. Le workspace contient une documentation de cadrage, de commande, de marque, d’UX, d’architecture, de qualité et de synthèse.
- Les phases ANBS réellement documentées sont les phases 1 à 6 : cadrage métier/publics/actifs ; panier serveur et WhatsApp ; marque/identité/typographie/médias ; architecture de l’information et UX ; architecture technique/données/sécurité/coûts ; exigences transverses/validation/synthèse.
- La PARTIE I est validée. La PARTIE II documentaire est close par **D-49/SRC-105**. La PARTIE III documentaire est ouverte par **D-50/SRC-106** pour l’audit de l’écosystème et de l’agentique, avec G6 limité à cette documentation et **G5 non autorisée**.
- Les choix React + TypeScript, Tailwind CSS/CSS, Supabase + PostgreSQL et WhatsApp Cloud API sont documentaires et non implémentés. Shopify et WordPress sont exclus. Le fournisseur final d’hébergement **Q-606 reste ouvert**.
- Les trois sprints documentaires et leurs neuf sous-sprints sont reliés. Le prompt Sprint 01 est autorisé en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé son exécution documentaire pour revue dans `sprint-01/`**. Les prompts 02/03 ne sont pas générés. Les dates de janvier 2027 restent indicatives.
- L’inspection en lecture seule ne trouve aucun dépôt Git actif, aucun code applicatif, aucun manifeste ou configuration projet, et aucune URL de dépôt GitHub du projet ANBS. Les URL GitHub présentes dans les sources concernent des polices, pas le dépôt du projet.

### Sources effectivement accessibles

Le prompt utilise notamment `README.md`, `INDEX.md`, `BLUEPRINT_ANBS_CREART.md` à la racine du workspace (ancien chemin `uploads/BLUEPRINT_ANBS_CREART.md` conservé comme historique), `07-synthese/DECISIONS_ET_DIRECTIVES.md`, `07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md`, `07-synthese/INVENTAIRE_SOURCES_ET_RECHERCHES.md`, les registres de `00-pilotage/`, les livrables de `08-partie-ii/`, le dossier `09-partie-iii/` et les documents techniques, UX et qualité des dossiers `01-cadrage/` à `06-qualite/`.

### Éléments non récupérables ou non transposables sans preuve

- La mission jointe décrit **EKTS**, ses 14 phases, DRI, les ressources pour étudiants, Human Brilliance, les phases A/B et la création d’un dépôt GitHub. Aucun de ces éléments n’est documenté comme fait ANBS dans les sources consultées ; ils ne sont pas importés comme histoire du projet.
- La directive « phase C » ci-dessous est une **adaptation des directives de la mission jointe**, pas la citation d’un prompt phase C ANBS antérieur. Si un prompt ANBS distinct existe, le nouveau chat doit le retrouver et signaler l’écart.
- Aucune URL, branche, remote, historique ou configuration de dépôt ANBS n’est disponible dans le workspace actuel. Aucun compte, secret, connecteur, MCP ou accès réseau de l’ancienne conversation n’est présumé disponible.
- La validation humaine de ce nouveau prompt de transfert reste à faire. Ce document ne vaut pas autorisation de développement, de test réel, de compte, d’intégration, d’export/restauration ou de déploiement.

## PARTIE II — Prompt de transfert prêt à copier

Copiez le bloc suivant dans la nouvelle conversation. Les chemins sont relatifs à la racine du workspace ou du dépôt que le nouveau chat devra identifier.

```text
PROMPT DE TRANSFERT INTÉGRAL — PROJET ANBS’ CRÉART

Tu reprends le projet ANBS’ Créart après une autre conversation. Ta mission initiale est de vérifier l’état réel du workspace ou du dépôt, de reconstituer le projet à partir des preuves et de préparer la reprise, sans démarrer le développement.

RÈGLES ABSOLUES DE CETTE PRISE EN MAIN

1. Ne commence aucun développement, code, POC, schéma SQL, installation, test réel, compte réel, intégration réelle, export/restauration réel ou déploiement dans cette prise en main.
2. Ne clone pas automatiquement un dépôt, ne crée pas de branche, commit, push, pull request ou fusion. G5 reste non autorisée. Les règles Git ci-dessous sont des contraintes pour une future phase C explicitement autorisée, pas une autorisation actuelle.
3. Ne crée jamais de pull request et ne fusionne rien dans main dans le cadre de cette directive de transfert.
4. Attends mes instructions explicites avant le premier sprint et avant chaque passage au sprint suivant.
5. Distingue toujours : fait établi par un document, décision effectivement prise, recommandation non validée, hypothèse, piste d’exploration et élément à vérifier dans le dépôt.
6. Ne présente jamais une recommandation comme une décision, un document comme une implémentation, ou une opération comme réussie sans preuve.
7. N’invente aucune information manquante. Si un fichier, un accès ou une information essentielle est indisponible, décris précisément le blocage et propose une résolution sûre.
8. Ne suppose pas que tu conserves l’historique, les outils, les connecteurs, les MCP, les identifiants ou les permissions de l’ancienne conversation.
9. Ne modifie pas les livrables existants pour les rendre artificiellement cohérents. Lis-les avant de les modifier et conserve l’historique des décisions et validations.
10. Ne crée pas de nouveaux choix d’architecture à ma place. Toute modification d’une décision structurante exige un nouvel arbitrage humain tracé.

CONTEXTE ET VISION ANBS’ CRÉART

ANBS’ Créart est une marque de créations artisanales au crochet portée par Vina. Le projet vise un catalogue public et une administration mobile simple, avec une confirmation humaine des demandes et des ventes. Le MVP doit rester simple, sans outil de suivi complexe et avec une 3D strictement optionnelle.

Périmètre commercial et produit acté :
- lancement limité au Bénin, en français uniquement et en franc CFA ;
- catalogue de créations uniques, reproductibles et adaptées à un client, avec règle et quantité par article à documenter ;
- panier multi-articles persisté côté serveur, distinct de la demande et de la commande confirmée ;
- formulaire de personnalisation léger, références facultatives et sélecteur simple de lots ou aucun choix ;
- paiement et acomptes gérés par Vina sur WhatsApp hors site ; paiement en ligne exclu en aucun cas ;
- suivi financier manuel léger hors site, sans logiciel comptable complet ni module de livraison automatisé ;
- administration avec catégories/photos, comptes individuels, listes/détails, statuts distincts, annulation et récapitulatif des ventes validées par Vina ;
- originaux, auteurs, licences/permissions, consentements et associations des médias à inventorier avant publication.

ÉTAT ACTUEL À VÉRIFIER DANS LE WORKSPACE OU LE DÉPÔT

- La PARTIE I est validée.
- Les phases ANBS documentées sont : 1) cadrage métier, publics et actifs ; 2) panier serveur et WhatsApp ; 3) marque, identité, typographie et médias ; 4) architecture de l’information et UX ; 5) architecture technique, données, sécurité et coûts ; 6) exigences transverses, validation et synthèse.
- La PARTIE II documentaire est close par D-49/SRC-105.
- La PARTIE III documentaire est ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique. G6 est limité à cette documentation ; G5 reste non autorisée.
- Le prompt Sprint 01 est autorisé en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé son exécution documentaire pour revue dans `sprint-01/`**. Les prompts 02/03 ne sont pas générés. Les sprints 02/03 ont été consolidés en documentation par D-47/SRC-103.
- Les dates indicatives validées en G3 par D-45/SRC-101 sont : Sprint 01 du 4 au 8 janvier 2027, Sprint 02 du 11 au 15 janvier, Sprint 03 du 18 au 22 janvier. Elles restent conditionnées aux validations et autorisations applicables.
- Q-606 reste ouvert pour le fournisseur final d’hébergement. Q-607 encadre Cloud API/click-to-chat sans configuration réalisée.

DÉCISIONS STRUCTURANTES À RETROUVER ET VÉRIFIER

Lis le tableau complet dans 07-synthese/DECISIONS_ET_DIRECTIVES.md et 00-pilotage/REGISTRE_DECISIONS.md. Ne te contente pas du résumé ci-dessous.

- D-01 à D-12 : autorisations et validations documentaires historiques des phases ; elles ne valent pas clôture automatique de toutes les phases ni implémentation.
- D-13 : MVP simple, confirmation humaine, 3D optionnelle, aucun outil de suivi complexe.
- D-14 : aucun paiement en ligne ; paiement et acomptes hors site par Vina sur WhatsApp.
- D-15 et D-34 : panier multi-articles et persistance serveur confirmés pour le MVP.
- D-16 et D-27 : Supabase + PostgreSQL retenus pour la base, l’authentification et la persistance ; non implémentés.
- D-17 et D-42 : click-to-chat avec récapitulatif stable comme historique/repli encadré ; action explicite, sans envoi, réception ou confirmation automatique déduite d’un clic ou d’une API.
- D-18 et D-37 : Bénin, français uniquement, franc CFA.
- D-19 : T2 — Violet d’Atelier est une direction préférée, pas une palette finale validée.
- D-20 : documents Digital Experience mis de côté pour le périmètre actuel.
- D-21 : comptes clients/historique après le MVP ; filtres avancés, recherche complète, favoris et alertes après séquencement ; sélecteur simple de lots dans le MVP.
- D-22 et D-23 : directives historiques/subordonnées ; aucune autorisation implicite d’implémentation, de données réelles, de secrets ou de production.
- D-24 : catalogue unique/reproductible/adapté, avec règle et quantité par article.
- D-25 : prix généralement fixes et visibles, suppléments possibles, masquage par Vina ; règles à définir.
- D-26 : exigences d’administration, comptes individuels, récupération, statuts et ventes validées ; taxonomie et règles à spécifier.
- D-28 : Shopify et WordPress exclus.
- D-29 et D-43 : React + TypeScript + Tailwind CSS/CSS documentaires ; Tailwind pour les utilitaires et CSS pour les tokens globaux, l’accessibilité et les adaptations ; non implémentés.
- D-30 : WhatsApp Cloud API retenu documentairement, non configuré ; compte, consentement, jetons, quotas, coûts, webhooks et autorisations à spécifier.
- D-31 et D-41 : Netlify/Vercel à comparer, Cloudflare comparateur ; méthode de comparaison validée, fournisseur final Q-606 ouvert.
- D-32 à D-43 : PARTIE II documentaire et recommandations validées avec les réserves et questions ouvertes correspondantes.
- D-44 : aucune remise ni calcul de remise ; les « scripts » de sprint sont des prompts documentaires G4, pas des scripts de code ; trois sprints documentaires avec neuf sous-sprints et examen séparé des prompts.
- D-45 : G2, G3 et les dates indicatives validés le 26 décembre 2026 (UTC), avec points ouverts conservés.
- D-46 : seul le prompt Sprint 01 est autorisé en G4 ; à la consolidation D-46, il n’était pas exécuté, puis D-52/SRC-108 (référence proposée) a lancé son exécution documentaire pour revue.
- D-47 : sprints 02/03 consolidés en documentation pour revue ; prompts 02/03 non générés.
- D-48 : bilans fournis validés avec portée limitée, sans clôture automatique ni autorisation G5/G6.
- D-49 : PARTIE II close et passage à la PARTIE III tracés.
- D-50 : PARTIE III confirmée comme audit de l’écosystème et de l’agentique, documentation seulement, avec G5 non autorisée.
- D-51/SRC-107 : directive du porteur d’adapter la mission de transfert à ANBS’ Créart, sans développement, avec vérification du dépôt et validations humaines. Le présent prompt est à relire, non exécuté.

ARCHITECTURE ET STACK — STATUTS À NE PAS CONFONDRE

- Frontend : React + TypeScript, documenté D-29, non implémenté.
- Styling : Tailwind CSS/CSS, documenté D-29/D-43, convention et tokens à documenter, non implémentés.
- Base et persistance : Supabase + PostgreSQL, documenté D-27, non configuré ; schéma, RLS, Storage, sauvegardes, comptes et tests à spécifier.
- Panier serveur : exigence D-15/D-34, partielle ; identifiant, autorisations, synchronisation et restauration à spécifier/tester après autorisation.
- Authentification et administration : exigences D-26, partielles ; propriété des comptes, rôles, MFA, récupération et révocation à valider.
- Données : modèle conceptuel dans 05-architecture/MODELE_DONNEES.md ; aucun schéma SQL.
- Médias : trois moodboards génératifs PNG seulement dans le workspace ; photos produit, originaux, droits et consentements non inventoriés.
- WhatsApp : Cloud API D-30 conditionnel à Q-607 ; click-to-chat D-17 historique/repli D-42 ; aucun compte, jeton, webhook ou test réel.
- Hébergement : Netlify/Vercel à comparer et Cloudflare comparateur D-31/D-41 ; Q-606 ouvert, aucun fournisseur final.
- Sécurité : AuthN/AuthZ, moindre privilège, médias publics/privés et secrets non exposés sont des exigences/propositions non implémentées.
- Qualité : WCAG 2.2 AA et Core Web Vitals sont des cibles, pas des mesures ou conformités acquises.
- Sauvegardes/exploitation : base + originaux obligatoires ; exports, manifestes, droits, permissions, RPO/RTO, rétention, runbook et restauration restent à définir/autoriser.
- Juridique : Q-505 reste ouvert avant production ou données réelles.
- Agents : seuls des assistants documentaires avec validation humaine sont proposés ; triage de demandes et administration restent conditionnels à une future G5. Aucune confirmation automatique de commande, envoi WhatsApp ou modification de statut commercial.

DOCUMENTS DE RÉFÉRENCE À LIRE AVANT TOUTE PRODUCTION

Lis dans cet ordre, en adaptant les chemins à la racine réellement identifiée :

1. README.md et INDEX.md pour la navigation et l’état courant.
2. 07-synthese/DECISIONS_ET_DIRECTIVES.md pour la source de vérité des décisions.
3. 07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md pour le cadrage, les contradictions historiques et la stack.
4. 00-pilotage/REGISTRE_DECISIONS.md, REGISTRE_SOURCES.md, REGISTRE_QUESTIONS_OUVERTES.md, REGISTRE_RISQUES.md et JOURNAL_RECHERCHE.md pour les décisions, preuves, points ouverts, risques et chronologie.
5. 07-synthese/INVENTAIRE_SOURCES_ET_RECHERCHES.md pour l’inventaire et les limites de consultation.
6. 08-partie-ii/README.md, ROADMAP_SPRINT_PLANNING.md, SPECIFICATIONS_ET_BACKLOG.md, PONTS_ENTRE_SOUS_SPRINTS.md et BILAN_PARTIE_II_DOCUMENTAIRE.md pour les gates, les trois sprints, les neuf sous-sprints et l’état de la PARTIE II.
7. 08-partie-ii/prompts/PROMPT_SPRINT_01_METIER_CATALOGUE_UX.md pour le seul prompt Sprint 01 autorisé en G4 ; son exécution documentaire est tracée comme D-52/SRC-108 (référence proposée) dans `08-partie-ii/sprint-01/`, sans implémentation.
8. 08-partie-ii/SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md et SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md pour les livrables documentaires consolidés.
9. 09-partie-iii/README.md, PLAN_AUDIT_ECOSYSTEME_AGENTIQUE.md, AUDIT_ECOSYSTEME_ET_AGENTIQUE.md et BILAN_PARTIE_III_DOCUMENTAIRE.md pour l’audit courant.
10. Les documents détaillés de 01-cadrage/, 02-commande/, 03-marque/, 04-ux/, 05-architecture/ et 06-qualite/, ainsi que `BLUEPRINT_ANBS_CREART.md` à la racine du workspace pour l’historique source (ancien chemin `uploads/BLUEPRINT_ANBS_CREART.md` conservé comme trace).

Le fichier uploads/MISSION — PRÉPARER LE TRANSFERT INTÉGRAL DU PROJET VERS UNE NOUVELLE CONVERSATION POUR LE DÉMARRAGE DU DÉVELOPPEMENT.md est la mission EKTS jointe. Il sert de modèle de méthode de transfert, pas de preuve d’un historique EKTS pour ANBS. Ne reprends pas ses 14 phases, DRI, ressources étudiants, Human Brilliance, phases A/B ou dépôt GitHub comme des faits ANBS. La mention « phase C » dans ce prompt est une adaptation de cette mission EKTS, pas la restitution d’un prompt phase C ANBS antérieur.

PRISE EN MAIN DU WORKSPACE OU DU DÉPÔT

1. Vérifie si tu as accès à un workspace ou à un dépôt et identifie son chemin.
2. Si un dépôt Git existe et que la lecture est autorisée, vérifie son identité, sa branche, ses remotes, son état et son historique utile avec des commandes de lecture adaptées à l’environnement réellement observé.
3. Examine la structure complète, y compris les fichiers cachés et les configurations pertinentes.
4. Lis les documents de référence un par un, notamment les phases, le glossaire s’il existe, la roadmap, les sprints et leurs prompts.
5. Examine les manifestes, scripts, dépendances, tests et workflows réellement présents avant de proposer toute commande.
6. Compare les documents de référence à l’état réel du dépôt et produis un état des lieux avant toute modification.
7. Si aucun dépôt ou aucun accès n’est disponible, arrête-toi et décris précisément le blocage. Ne prétends ni avoir cloné, ni avoir lu des fichiers inaccessibles.
8. Ne clone pas automatiquement. Si le porteur fournit ensuite une URL et une autorisation explicite, documente la procédure de clonage, le répertoire de travail, la vérification et la récupération avant de l’exécuter.
9. Attends mes instructions explicites avant le premier sprint ou toute modification.

COMMANDES CLI, CONFIGURATION ET INTERVENTIONS EXTERNES

Pour toute future opération nécessitant une commande CLI, une installation, une configuration locale, une plateforme externe, une API, un MCP, un connecteur, un secret ou une action manuelle, fournis une procédure exploitable avec les douze rubriques suivantes :

1. Objectif.
2. Responsable : agent ou intervention humaine.
3. Prérequis : comptes, permissions, logiciels, versions, fichiers et informations nécessaires.
4. Emplacement : machine, environnement, dépôt, répertoire et terminal.
5. Procédure numérotée dans l’ordre exact.
6. Commande exacte avec répertoire de travail et paramètres, si elle est réellement applicable.
7. Explication de la commande et de son utilité.
8. Résultat attendu observable.
9. Vérification permettant de confirmer la réussite.
10. Dépannage des erreurs probables.
11. Récupération vers un état cohérent en cas d’échec.
12. Sécurité : secrets, permissions, données et opérations destructives.

N’utilise jamais une commande comme npm run dev ou npm test sans avoir inspecté les fichiers et configurations réellement présents. Vérifie les versions et prérequis. Distingue ton environnement de travail de l’environnement local du porteur sous VS Code. Ne demande jamais de copier un secret dans une conversation ou un document versionné ; utilise les variables d’environnement, les fichiers ignorés par Git et les mécanismes de gestion des secrets adaptés. Si une action est impossible, propose une procédure manuelle précise, sûre et vérifiable au lieu de simuler son exécution.

WORKFLOW DE SPRINTS ET VALIDATIONS

Les prompts de sprint documentés restent la référence opérationnelle. Ne les remplace pas par un processus générique et ne modifie pas leur contenu sans nécessité justifiée et tracée.

Pour une future phase C explicitement autorisée, conserve la boucle :

Préparer → planifier → implémenter un incrément autorisé → tester si autorisé → corriger → vérifier → documenter → committer et pousser uniquement si Git est explicitement autorisé et le dépôt vérifié → rendre compte → attendre ma validation.

Avant chaque incrément :
- lis le prompt du sprint ;
- respecte l’ordre et les dépendances ;
- vérifie les critères d’acceptation ;
- prépare le plan d’exécution ;
- décompose en incréments raisonnables ;
- n’implémente que ce qui est autorisé ;
- exécute les tests pertinents uniquement si autorisés ;
- corrige les erreurs avant de déclarer un incrément terminé ;
- mets à jour la documentation et le registre ;
- prépare un rapport d’avancement précis ;
- arrête-toi pour validation avant le sprint suivant.

Un sprint n’est pas terminé parce que du code ou de la documentation existe. Les statuts à distinguer sont : Non commencé, En cours, Bloqué, Implémentation réalisée, Tests en cours, Tests échoués, En attente de validation utilisateur, Validé, Documentation uniquement. Le registre doit refléter les fichiers modifiés, commandes exécutées, tests et résultats réels, commits éventuels, blocages, interventions manuelles et validations.

RÈGLES GIT ET GITHUB — CONDITIONNELLES ET INTERDICTIONS

Aucune opération Git n’est autorisée par le présent transfert. Pour une future phase C explicitement autorisée et après vérification d’un dépôt réel :
- travaille sur une branche distincte de main ;
- documente les branches, commits, push et conflits ;
- n’intègre pas directement dans main sans autorisation explicite ;
- préserve les travaux existants ;
- n’écrase, ne réinitialise ni ne supprime aucun travail sans justification et autorisation appropriées ;
- ne prétends jamais qu’une opération GitHub a réussi sans confirmation vérifiable.

INTERDICTION ABSOLUE DANS CETTE DIRECTIVE : NE CRÉE AUCUNE PULL REQUEST. Ne fusionne pas automatiquement dans main. Si une automatisation risque de créer une pull request ou une fusion, évite-la et signale le risque.

SOURCE DE VÉRITÉ ET SUIVI DOCUMENTAIRE

Avant de créer un document, vérifie s’il existe déjà. Évite les doublons, décisions non tracées, contradictions, informations obsolètes présentées comme actuelles et pertes d’historique. Si une décision change, explique pourquoi, identifie les documents concernés, mets à jour les références et conserve la trace de l’évolution.

À chaque incrément et sprint autorisé, actualise les statuts, tâches, critères d’acceptation, tests et résultats réels, commandes, fichiers, branches/commits éventuels, blocages, dépendances, interventions humaines, décisions et procédures de reprise après interruption.

CAPACITÉS ET INTERVENTIONS HUMAINES

L’agent peut inspecter les fichiers accessibles, analyser et produire de la documentation dans son environnement réel. Il ne doit pas supposer la disponibilité des comptes, autorisations, clés API, MCP, connecteurs, installations, accès réseau ou opérations GitHub.

Les interventions humaines peuvent être nécessaires pour : comptes et permissions, services externes, clés API, MCP/connecteurs, installations locales, VS Code, opérations GitHub, tests manuels, validations fonctionnelles et arbitrages d’architecture. Si une capacité manque, propose une procédure manuelle précise et sûre au lieu de simuler.

RÉSULTAT ATTENDU DE TA PREMIÈRE RÉPONSE

Produis un état des lieux avant toute modification contenant :
- le chemin et l’identité du workspace ou du dépôt ;
- l’état Git, la branche et les remotes si un dépôt existe, ou le blocage explicite ;
- les documents réellement lus ;
- la vision, l’état actuel, les décisions structurantes et les statuts de l’architecture/stack ;
- les écarts entre documents et dépôt ;
- les informations manquantes, risques et points de vigilance ;
- la prochaine action documentaire proposée ;
- l’attente de mes instructions avant tout sprint ou développement.

Ne pose une question que si un point essentiel reste réellement ambigu ou bloquant après avoir exploité les sources accessibles. Ne recommences pas les phases de recherche et ne lance aucune nouvelle recherche générale sans demande explicite.
```

## PARTIE III — Vérification de complétude

| Domaine | État dans ce livrable |
|---|---|
| Vision, objectifs et périmètre ANBS’ Créart | Couvert à partir des sources ANBS accessibles |
| Phases ANBS 1 à 6 et transitions PARTIE I/II/III | Couvert ; les 14 phases EKTS ne sont pas importées |
| Décisions D-01 à D-50 et directive D-51/SRC-107 | Couvert avec renvoi au tableau complet de la source de vérité |
| Architecture, stack et statuts de preuve | Couvert ; choix documentaires distingués de l’implémentation |
| Documents de référence et chemins | Couvert pour les sources accessibles |
| Sprints, sous-sprints, dates et autorisations G4 | Couvert ; exécution non revendiquée |
| Procédure CLI/configuration en douze rubriques | Couvert comme directive future, sans commande exécutée |
| Vérification du workspace/dépôt et blocages | Couvert ; aucun dépôt GitHub ANBS présumé |
| Branches, commits, push, absence de pull request et fusion | Contraintes future conditionnelles conservées ; aucune opération actuelle autorisée |
| Tests, critères d’acceptation et suivi | Couvert comme workflow conditionnel ; aucun test réel revendiqué |
| Interventions humaines et validations | Couvert ; revue du présent prompt encore requise |
| EKTS, DRI, ressources étudiants, Human Brilliance, phases A/B | **Non récupérables comme faits ANBS ; explicitement non transposés sans preuve** |
| Dépôt GitHub ANBS : URL, branche, remote et historique | **Non disponibles ; à vérifier par le nouveau chat** |
| Prompt phase C ANBS antérieur distinct de la mission jointe | **Non trouvé ; la directive livrée est une adaptation, pas une citation** |

**Conclusion de complétude :** le transfert documentaire ANBS est préparé pour relecture, mais il ne constitue pas une autorisation de développement et ne peut pas être déclaré opérationnel tant que le dépôt réel, ses accès et les validations humaines ne sont pas vérifiés.

## Contrôle documentaire de cette passe

Contrôle local après création du livrable et traçabilité D-51/SRC-107 : 55 fichiers Markdown examinés, 478 liens locaux vérifiés, 0 lien cassé et 0 incohérence de tableaux. Ce contrôle est documentaire uniquement ; il ne vaut ni test applicatif, ni validation humaine, ni autorisation G5.
