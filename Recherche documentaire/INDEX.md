# Index documentaire — ANBS’ Créart

**Version :** 2.4 — lancement documentaire du Sprint 01
**Date :** 26 décembre 2026 (UTC) — directive D-52/SRC-108, référence de consolidation proposée
**État :** **PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 et dossier de synthèse validé par le porteur le 26 décembre 2026 (UTC), D-52/SRC-108 (référence proposée) ; Sprint 01 documentaire exécuté pour revue par D-52/SRC-108 (référence proposée) ; prompt de transfert integral ANBS prêt pour relecture par D-51/SRC-107, non exécuté ; G6 limité à la documentation et G5 non autorisée.** Q-606 ouvert ; aucun code, test ou déploiement réalisé. Les phases antérieures restent tracées comme historique.

> **Point d’entrée Partie I :** [Référentiel global](07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md) et [inventaire des sources](07-synthese/INVENTAIRE_SOURCES_ET_RECHERCHES.md). La directive stack est tracée comme SRC-97/D-27 à D-31. À la date SRC-96, les contradictions, divergences et points à vérifier avec le nouveau prompt sont exposés comme CF-01 à CF-08 ; leurs statuts courants sont actualisés dans les sections PARTIE II et PARTIE III ci-dessous.
>
> **Source de vérité :** [Décisions et directives validées](07-synthese/DECISIONS_ET_DIRECTIVES.md). Les directives D-13 à D-52 y sont distinguées des préférences, recommandations techniques et points ouverts. Supabase + PostgreSQL, React + TypeScript + Tailwind CSS/CSS et WhatsApp Cloud API sont retenus (D-27 à D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Fournisseur final Q-606 encore ouvert ; articulation Cloud API/click-to-chat encadrée par D-42 et règle Tailwind CSS/CSS validée par D-43. `ARCHITECTURE_CIBLE.md` reste absent.

> **Point d’entrée PARTIE II :** [Dossier PARTIE II](08-partie-ii/README.md), [recommandations et décisions](08-partie-ii/ARBITRAGES_RECOMMANDATIONS.md), [spécifications et backlog](08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md), [roadmap/Sprint Planning](08-partie-ii/ROADMAP_SPRINT_PLANNING.md), [bilan de consolidation](08-partie-ii/BILAN_PARTIE_II_DOCUMENTAIRE.md), [dossier Sprint 01](08-partie-ii/sprint-01/README.md) et [prompt Sprint 01](08-partie-ii/prompts/PROMPT_SPRINT_01_METIER_CATALOGUE_UX.md). **G2/G3 et les dates indicatives sont validés par D-45/SRC-101** ; le prompt 01 est autorisé en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire du Sprint 01 pour revue** ; les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103 et leurs prompts ne sont pas générés ; les bilans fournis sont validés par D-48/SRC-104 ; la PARTIE II est close par D-49/SRC-105 ; D-50/SRC-106 ouvre ensuite la PARTIE III documentaire pour l’audit de l’écosystème et de l’agentique.

> **Point d’entrée PARTIE III :** [README de l’audit](09-partie-iii/README.md), [plan d’audit](09-partie-iii/PLAN_AUDIT_ECOSYSTEME_AGENTIQUE.md), [audit initial](09-partie-iii/AUDIT_ECOSYSTEME_ET_AGENTIQUE.md) et [bilan documentaire](09-partie-iii/BILAN_PARTIE_III_DOCUMENTAIRE.md). **D-50/SRC-106** confirme le périmètre et la portée strictement documentaire ; **D-52/SRC-108, référence proposée, trace la validation du dossier de synthèse par le porteur le 26 décembre 2026 (UTC)**. Les points ouverts et la clôture technique restent à traiter selon leur sujet.

## Pilotage

| Document | Responsabilité | État actuel |
|---|---|---|
| [Plan directeur](00-pilotage/PLAN_DIRECTEUR_RECHERCHE.md) | Programme, phases et critères | v2.4 ; PARTIE II close, PARTIE III documentaire ouverte D-50 |
| [Audit de cadrage](00-pilotage/AUDIT_CADRAGE_ANBS_CREART.md) | Sources, vision, contradictions et hypothèses | v1.8 ; historique D-13 à D-26 + stack D-27 à D-31/SRC-97, transition PARTIE II tracée |
| [Registre des décisions](00-pilotage/REGISTRE_DECISIONS.md) | Décisions, autorisations et propositions | v2.4 ; D-01 à D-52 tracées, Sprint 01 documentaire pour revue par D-52/SRC-108 (référence proposée) |
| [Registre des questions ouvertes](00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md) | Questions critiques, importantes et secondaires | v2.5 ; points ouverts et Sprint 01 documentaire actualisés, PARTIE III ouverte D-50 |
| [Registre des risques](00-pilotage/REGISTRE_RISQUES.md) | Risques, signaux et mesures de réduction | v1.6 ; RSK-01 à RSK-21 tracés, Sprint 01 documentaire actualisé, G5 requis pour implémentation |
| [Registre des sources](00-pilotage/REGISTRE_SOURCES.md) | Sources réellement consultées et limites | v1.13 ; SRC-01 à SRC-108 tracées, SRC-108 proposée pour consolidation |
| [Journal de recherche](00-pilotage/JOURNAL_RECHERCHE.md) | Travaux réellement réalisés | v2.3 ; Sprint 01 documentaire et bilan consignés |

## Phase 1 — Cadrage métier, publics et actifs

| Document | Responsabilité | État actuel |
|---|---|---|
| [Règles métier](01-cadrage/REGLES_METIER.md) | Types d’offre, états et règles à confirmer | v0.8 ; Sprint 01 documentaire à relire, règles restantes ouvertes |
| [Profils et scénarios](01-cadrage/PROFILS_SCENARIOS.md) | Profils, parcours clients et tâches d’administration | v0.4 ; scénarios actualisés avec SRC-97, tests non réalisés |
| [Inventaire des actifs](01-cadrage/INVENTAIRE_ACTIFS.md) | Fichiers accessibles, actifs manquants, droits et références génératives | v0.5 ; manifeste Sprint 01 partiel, originaux photos/vidéos et droits à inventorier |
| [Bilan de la phase 1](01-cadrage/BILAN_PHASE_1.md) | Résultats, critères, inconnues et condition historique de passage | v0.3 ; validation historique + note SRC-97, ne vaut pas validation technique |

## Phase 2 — Panier serveur et WhatsApp

| Document | Responsabilité | État actuel |
|---|---|---|
| [Spécification du panier](02-commande/SPECIFICATION_PANIER.md) | Sélection, règles, persistance serveur et cycle de demande | v0.5 ; panier serveur D-34, repli D-42, aucune implémentation |
| [Étude WhatsApp](02-commande/ETUDE_WHATSAPP.md) | Options, sources, limites et stratégies | v0.5 ; Cloud API D-30, click-to-chat D-17 repli encadré D-42 |
| [Scénarios du panier](02-commande/SCENARIOS_PANIER.md) | Cas nominaux, erreurs, persistance et tests futurs | v0.6 ; SRC-97 intégré, aucun test exécuté |

Aucun dossier `02-commande/poc/` et aucun `BILAN_PHASE_2.md` n’ont été créés. La demande doit apparaître dans l’administration et pouvoir être annulée ; G2 est validé pour le dossier (D-45/SRC-101), mais le mécanisme de création serveur avant redirection reste à confirmer/spécifier, puis à implémenter/vérifier après autorisation G5.

## Phase 3 — Marque, identité, typographie et médias

| Document | Responsabilité | État actuel |
|---|---|---|
| [Plateforme de marque](03-marque/PLATEFORME_MARQUE.md) | Positionnement, personnalité, promesse et tokens proposés | v0.2 ; atelier Vina requis, histoire authentique sans promesse inventée |
| [Territoires créatifs](03-marque/TERRITOIRES_CREATIFS.md) | T1, T2, T3, palettes, contrastes et moodboards | v0.2 ; T2 préféré D-19, palette finale ouverte |
| [Étude typographique](03-marque/ETUDE_TYPOGRAPHIE.md) | Candidats, usages, licences et limites de poids | v0.2 ; aucun fichier téléchargé ou poids mesuré |
| [Stratégie médias](03-marque/STRATEGIE_MEDIAS.md) | Direction photo/vidéo, narration, droits et optimisation | v0.5 ; manifeste Sprint 01 partiel, originaux/droits à inventorier |

### Moodboards génératifs — références de recherche uniquement

- [T1 — Fil & Terre](03-marque/moodboards/T1_FIL_ET_TERRE.png)
- [T2 — Violet d’Atelier](03-marque/moodboards/T2_VIOLET_D_ATELIER.png)
- [T3 — Lin & Encre](03-marque/moodboards/T3_LIN_ET_ENCRE.png)

Ces images ne sont pas des photos de créations ANBS’ Créart, des logos ou des actifs produit validés. Les documents Digital Experience sont mis de côté pour le périmètre actuel (D-20).

## Phase 4 — Architecture de l’information et UX

| Document | Responsabilité | État actuel |
|---|---|---|
| [Architecture de l’information](04-ux/ARCHITECTURE_INFORMATION.md) | Arborescence, hiérarchie, taxonomie et états | v0.7 ; Sprint 01 documentaire à relire, arborescence et taxonomie à valider |
| [Parcours utilisateurs](04-ux/PARCOURS_UTILISATEURS.md) | Quatre parcours critiques et replis | v0.7 ; Sprint 01 documentaire à relire, tests non réalisés |
| [Spécifications des pages](04-ux/SPECIFICATIONS_PAGES.md) | Pages, cartes, fiches, galeries, panier et matrice d’états | v0.7 ; Sprint 01 documentaire à relire, non implémenté |
| [Personnalisation](04-ux/PERSONNALISATION.md) | Formulaire minimal, lots existants et aperçu WhatsApp | v0.7 ; Sprint 01 documentaire à relire, champs exacts ouverts |
| [Administration mobile](04-ux/ADMINISTRATION_MOBILE.md) | Tâches de Vina, listes/détails, statuts et annulation | v0.6 ; D-26 + Supabase D-27, taxonomie et tests à spécifier |
| [Motion et interactions](04-ux/MOTION_ET_INTERACTIONS.md) | Interactions, mouvement réduit et évaluation de la 3D | v0.4 ; 3D strictement optionnelle D-13 |

## Phase 5 — Architecture technique, données, sécurité et coûts

| Document | Responsabilité | État actuel |
|---|---|---|
| [Étude des options techniques](05-architecture/ETUDE_OPTIONS.md) | Cinq familles comparées sur sept scénarios | v0.6 ; options historiques + D-27/D-29/D-30/D-31, exclusions D-28 |
| [Modèle de données](05-architecture/MODELE_DONNEES.md) | Produits, variantes, médias, panier serveur, demandes et exports | v0.6 ; D-15/D-27/D-24 à D-26, panier serveur D-34, aucun schéma SQL |
| [Sécurité et confidentialité](05-architecture/SECURITE_CONFIDENTIALITE.md) | AuthN/AuthZ, médias, secrets, sauvegarde et obligations | v0.6 ; Supabase D-27/Cloud API D-30, contrôles non implémentés/testés |
| [Coûts et dépendances](05-architecture/COUTS_DEPENDENCIES.md) | Tarifs datés, quotas, exemples et coûts de sortie | v0.6 ; benchmark D-31/Q-606, budget reporté, aucun devis |

`05-architecture/ARCHITECTURE_CIBLE.md` est absent et ne sera créé qu’après validation humaine explicite.

## Phase 6 — Exigences transverses, validation et synthèse

| Document | Responsabilité | État actuel |
|---|---|---|
| [Exigences transverses](06-qualite/EXIGENCES_TRANSVERSES.md) | Performance, médias, SEO, accessibilité, sécurité, tests, observabilité et sauvegardes | v0.5 ; SRC-97 intégré, CWV/WCAG cibles, aucune mesure |
| [Plan de validation](06-qualite/PLAN_VALIDATION.md) | Scénarios fonctionnels, visuels, responsive, accessibilité, performance, sécurité, SEO, observabilité et restauration | v0.5 ; **aucun test**, historique PARTIE I, D-22 historique |
| [Exigences du MVP](07-synthese/EXIGENCES_MVP.md) | Classification MVP/évolutions et critères de réussite | v0.9 ; PARTIE II close, PARTIE III ouverte, Sprint 01 documentaire pour revue |
| [Bilan du programme](07-synthese/BILAN_PROGRAMME.md) | Bilan des phases, risques, exercice et préparation à l’implémentation | v1.8 ; PARTIE II close, PARTIE III documentaire ouverte, implémentation non autorisée |
| [Bilan des arbitrages](07-synthese/BILAN_DECISIONS.md) | 52 repères ARB et statuts actualisés | v1.8 ; transition D-50 et Sprint 01 documentaire pour revue |
| [Décisions et directives](07-synthese/DECISIONS_ET_DIRECTIVES.md) | **Source de vérité des directives et des transitions D-49/D-50/D-52** | v2.4 ; D-13 à D-52/SRC-95 à SRC-108, Sprint 01 documentaire pour revue |
| [Référentiel global — Partie I](07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md) | Consolidation, contradictions CF-01 à CF-08 historiques, stack SRC-97 et transition PARTIE III | v0.8 ; Sprint 01 documentaire pour revue, historique distingué |
| [Inventaire des sources et recherches](07-synthese/INVENTAIRE_SOURCES_ET_RECHERCHES.md) | Fichiers, recherches, lectures et limites | v1.3 ; dossier Sprint 01 ajouté, PARTIE III ouverte D-50/SRC-106 |

Les exigences sont reliées aux tests futurs dans [PLAN_VALIDATION.md](06-qualite/PLAN_VALIDATION.md). L’exercice pédagogique `VAL-FONC-05` conserve `prod_test_prix_001`, `test_variant_A` et le passage de `1 000 XAF` à `1 200 XAF` ; il n’a pas été exécuté.

## PARTIE II — arbitrages, spécifications, backlog et roadmap

| Document | Responsabilité | État actuel |
|---|---|---|
| [README PARTIE II](08-partie-ii/README.md) | Gates, périmètre et règles de travail | v1.3 ; PARTIE II close ; Sprint 01 documentaire pour revue D-52/SRC-108 (référence proposée) |
| [Recommandations d’arbitrage](08-partie-ii/ARBITRAGES_RECOMMANDATIONS.md) | CF-01 à CF-08 et Q-606 à Q-608 avec traçabilité D-32 à D-50 | v0.8 ; PARTIE II close, PARTIE III documentaire ouverte, Q-606 ouvert |
| [Spécifications et Product Backlog](08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md) | Spécifications, modèle conceptuel et backlog validé en G3 | v1.0 ; G2/G3 validés, Sprint 01 documentaire pour revue, aucun test |
| [Roadmap et Sprint Planning](08-partie-ii/ROADMAP_SPRINT_PLANNING.md) | Gates G0 à G6, trois sprints, sous-sprints, prompts et dates indicatives | v1.0 ; Sprint 01 documentaire pour revue, sprints 02/03 consolidés, prompts 02/03 non générés |
| [Bilan de consolidation](08-partie-ii/BILAN_PARTIE_II_DOCUMENTAIRE.md) | État réel de la passe, ponts et validations restantes | v0.5 ; PARTIE II close, Sprint 01 documentaire pour revue |
| [Ponts entre les sous-sprints](08-partie-ii/PONTS_ENTRE_SOUS_SPRINTS.md) | Matrice des neuf sous-sprints et chaînes critiques | v0.3 ; ponts documentaires consolidés et Sprint 01 tracé |
| [Sprint 02 — panier, demande et architecture](08-partie-ii/SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md) | Documentation des sous-sprints 02.1 à 02.3 | v0.1 ; consolidé pour revue, non implémenté |
| [Sprint 03 — intégrations, qualité et exploitation](08-partie-ii/SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md) | Documentation des sous-sprints 03.1 à 03.3 | v0.2 ; consolidé pour revue, non exécuté |
| [Dossier Sprint 01](08-partie-ii/sprint-01/README.md) | Règles métier, catalogue, médias, personnalisation, UX et revue | v0.1 ; exécution documentaire pour revue par D-52/SRC-108 (référence proposée) |
| [Règles métier Sprint 01](08-partie-ii/sprint-01/01_1_REGLES_METIER.md) | Cadres, trame d’article, points ouverts et suivi financier manuel | v0.1 ; à valider avec Vina |
| [Catalogue Sprint 01](08-partie-ii/sprint-01/01_2_CATALOGUE.md) | Taxonomie ouverte, fiches et règles d’affichage | v0.1 ; aucune donnée réelle inventée |
| [Manifeste médias Sprint 01](08-partie-ii/sprint-01/01_2_MANIFESTE_MEDIAS.md) | Actifs présents, droits/consentements et manquants | v0.1 ; inventaire partiel, aucun média produit réel |
| [Personnalisation et UX Sprint 01](08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md) | Champs proposés, lots, états et accessibilité | v0.1 ; propositions à relire, aucun test |
| [Bilan Sprint 01](08-partie-ii/sprint-01/BILAN_SPRINT_01.md) | Bilan problème → recommandation → action → écart et revue demandée | v0.1 ; non validé |
| [Prompt de transfert workspace](08-partie-ii/PROMPT_TRANSFERT_DOCUMENTATION_WORKSPACE.md) | Transfert de l’essentiel et continuité des présentations depuis les documents | v0.2 ; prêt pour relecture, non exécuté |
| [Prompt Sprint 01](08-partie-ii/prompts/PROMPT_SPRINT_01_METIER_CATALOGUE_UX.md) | Prompt documentaire du Sprint 01 autorisé en G4 | v0.2 ; exécution documentaire pour revue par D-52/SRC-108 (référence proposée), aucun code ou test |

## PARTIE III — audit documentaire de l’écosystème et de l’agentique

| Document | Responsabilité | État actuel |
|---|---|---|
| [README PARTIE III](09-partie-iii/README.md) | Navigation, gates et limites | v0.4 ; dossier de synthèse validé par le porteur le 26 décembre 2026 (UTC), D-52/SRC-108 (référence proposée) |
| [Plan d’audit](09-partie-iii/PLAN_AUDIT_ECOSYSTEME_AGENTIQUE.md) | Objectif, méthode, entrées et critères de sortie | v0.3 ; dossier validé, aucune implémentation |
| [Audit écosystème et agentique](09-partie-iii/AUDIT_ECOSYSTEME_ET_AGENTIQUE.md) | Matrice des couches, dépendances, constats et usages conditionnels | v0.3 ; audit initial, dossier de synthèse validé, pas de clôture technique |
| [Bilan PARTIE III](09-partie-iii/BILAN_PARTIE_III_DOCUMENTAIRE.md) | Travail réalisé, limites et validation du dossier | v0.3 ; dossier validé par le porteur, points ouverts restants |
| [Prompt de transfert integral](08-partie-ii/PROMPT_TRANSFERT_INTEGRAL_NOUVELLE_CONVERSATION.md) | Transfert autonome pour une nouvelle conversation, avec vérification du dépôt et validations humaines | v0.1 ; prêt pour relecture, non exécuté, G5 non autorisée |

## Source initiale

- [Blueprint ANBS’ Créart v0.1](../BLUEPRINT_ANBS_CREART.md) — document transmis, lu sans modification ; chemin racine vérifié lors du Sprint 01.

## Progression et réserve

D-08 à D-12 ont tracé les autorisations documentaires antérieures ; SRC-95 et SRC-97 actualisent ensuite les directives et la stack. SRC-98/D-32 autorise la PARTIE II documentaire, SRC-99/D-33 à D-43 trace les recommandations validées, SRC-100/D-44 trace le séquencement en trois sprints documentaires avec trois prompts à examiner séparément et SRC-101/D-45 valide G2/G3 ainsi que les dates indicatives ; SRC-102/D-46 autorise le prompt Sprint 01 en G4 ; SRC-103/D-47 consolide les sprints 02/03 en documentation pour revue et le prompt de transfert workspace ; SRC-104/D-48 valide les bilans fournis ; SRC-105/D-49 clôt la PARTIE II ; SRC-106/D-50 confirme ensuite le périmètre de la PARTIE III : audit de l’écosystème et de l’agentique, documentation seulement. D-51/SRC-107 trace la directive d’adaptation de la mission de transfert à ANBS’ Créart, sans développement. **SRC-108/D-52, référence proposée, trace la validation du dossier de synthèse PARTIE III, la confirmation du transfert documentaire et le lancement du Sprint 01 documentaire pour revue.** Ces décisions et directives ne valent pas implémentation ou déploiement.

Les points encore ouverts sont les règles détaillées par article, suppléments/variantes, annulation/capacité, champs exacts, mécanisme d’enregistrement des demandes, taxonomie des statuts/ventes, actifs/droits, palette/typographie finales, propriété/transfert des comptes, budget, sauvegardes/RPO/RTO/maintenance, séquencement des évolutions et analyse juridique applicable avant production ou données réelles. Q-606 reste ouvert pour le fournisseur final ; les cadres Q-607 et Q-608 sont validés par D-42/D-43, avec leurs détails à spécifier. Les trois sprints et les dates indicatives du 4 au 22 janvier 2027 sont validés en G3 par D-45/SRC-101 ; aucune remise ou calcul de remise n’est inclus conformément à D-44.

Le mode de travail historique D-23 reste : **problème → recommandation motivée → implémentation autorisée dans les livrables → bilan de l’écart ou du reste à faire**, mais il ne vaut pas autorisation actuelle. La PARTIE II est close par D-49/SRC-105 ; la PARTIE III documentaire est ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique et son dossier de synthèse est validé par le porteur le 26 décembre 2026 (UTC), D-52/SRC-108 (référence proposée). **D-52/SRC-108, référence proposée, a lancé le Sprint 01 documentaire pour revue dans `08-partie-ii/sprint-01/`.** G6 est limité à la documentation PARTIE III, G5 reste non autorisée et Q-606 reste ouvert. Aucun POC, test, code, export réel, test de restauration, déploiement ou production n’est enregistré par cette navigation.
