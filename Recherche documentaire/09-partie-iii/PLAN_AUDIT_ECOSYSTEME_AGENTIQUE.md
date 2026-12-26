# PARTIE III — Plan d’audit de l’écosystème et de l’agentique

**Version :** 0.3 — validation du dossier par le porteur
**Date :** 26 décembre 2026 (UTC) — directive D-52/SRC-108, référence de consolidation proposée
**Statut :** **plan documentaire ouvert par D-50/SRC-106 ; dossier de synthèse validé par le porteur le 26 décembre 2026 (UTC), sans clôture technique revendiquée ; G6 limité à la documentation ; G5 non autorisée**
**Décisions d’entrée :** [D-49/SRC-105](../07-synthese/DECISIONS_ET_DIRECTIVES.md) pour la clôture de la PARTIE II et [D-50/SRC-106](../07-synthese/DECISIONS_ET_DIRECTIVES.md) pour le périmètre et la portée de la transition.

## 1. Objectif

Produire un audit documentaire exploitable pour décider, avec le porteur et Vina, de la suite du projet sans confondre :

1. les choix techniques déjà actés ;
2. les documents et spécifications existants ;
3. les preuves réellement disponibles ;
4. les usages agentiques possibles ;
5. les actions techniques qui exigeraient une autorisation G5 distincte.

L’audit doit permettre de répondre aux questions suivantes :

- Quel socle est réellement documenté et quel socle existe techniquement ?
- Quelles dépendances, données, permissions et sorties de service doivent être examinées ?
- Quels usages agentiques pourraient apporter de la valeur sans déléguer de décision commerciale ou de confirmation à un système automatique ?
- Quels points restent ouverts et quels responsables ou validations sont nécessaires ?

## 2. Périmètre inclus

| Axe | Travail prévu | Livrable associé |
|---|---|---|
| Socle documentaire et technique | Inventorier les choix D-27 à D-31, les spécifications et leur état de preuve | Matrice de l’écosystème dans [AUDIT_ECOSYSTEME_ET_AGENTIQUE.md](AUDIT_ECOSYSTEME_ET_AGENTIQUE.md) |
| Données, médias et permissions | Examiner les frontières public/privé, les originaux, les droits, les rôles et les exports | Constats et prérequis dans l’audit |
| Intégrations et exploitation | Examiner WhatsApp, l’hébergement, les sauvegardes, les journaux et la maintenance sans les exécuter | Dépendances et points ouverts dans l’audit |
| Usages agentiques | Identifier des usages assistants documentaires et des workflows avec validation humaine | Matrice des usages conditionnels dans l’audit |
| Gouvernance | Relier les constats aux décisions, questions, risques et validations humaines | Bilan et registres actualisés |

## 3. Périmètre exclu

- Développement, code, POC, schéma SQL, configuration de services ou déploiement.
- Tests réels, comptes réels, intégrations réelles, exports/restaurations réels.
- Choix définitif de l’hébergement Q-606 ou de tout fournisseur agentique.
- Automatisation de l’envoi WhatsApp, de la confirmation d’une commande, du paiement ou des statuts commerciaux.
- Direction artistique ou conception visuelle validée, qui n’est pas le périmètre choisi pour cette PARTIE III.
- Analyse juridique concluante ou conformité revendiquée.

## 4. Méthode

1. **Lire les sources locales pertinentes** : décisions, registre des questions, référentiel global, études WhatsApp, architecture, données, sécurité, coûts, UX et qualité.
2. **Inspector le workspace en lecture seule** pour distinguer documents, code, configuration, dépôt Git et actifs réellement présents.
3. **Classifier chaque constat** : `Documenté`, `Partiel`, `Absent`, `Non vérifié` ou `Proposition`.
4. **Relier les constats aux sources** avec des chemins relatifs et les identifiants existants ; ne pas créer de référence inconnue.
5. **Distinguer les risques existants des propositions propres à la PARTIE III** ; ne pas numéroter une nouvelle décision ou un nouveau risque sans validation.
6. **Consigner les limites** : aucune mesure, aucun test, aucune connexion externe et aucune validation juridique ou technique réelle.

## 5. Usages agentiques à examiner

L’audit examine des possibilités d’assistance, pas une architecture agentique validée :

| Usage proposé | Valeur possible | Garde-fous obligatoires | Statut |
|---|---|---|---|
| Assistant de relecture des décisions et questions | Résumer les écarts, liens et points ouverts dans la documentation | Relecture humaine ; sources locales ; aucune décision automatique | Proposition documentaire |
| Aide à l’inventaire des actifs | Classer des fichiers ou métadonnées fournis par Vina | Correspondance preuve par preuve ; droits et consentements validés | Conditionnel, actifs réels absents |
| Brouillons de contenus catalogue | Préparer des descriptions ou alternatives textuelles à partir de données validées | Validation de Vina ; aucun prix, règle ou droit inventé | Conditionnel, futur |
| Triage d’une demande | Structurer les informations et signaler les champs manquants | Aucun statut automatique, aucun envoi ou confirmation sans action humaine | Conditionnel à une future autorisation G5 |
| Assistance à l’administration mobile | Retrouver ou résumer des informations selon les permissions | Minimisation, contrôle d’accès, audit et validation par Vina | Conditionnel à une future autorisation G5 |
| Contrôle documentaire local | Vérifier liens, tableaux et identifiants dans les Markdown | Contrôles limités aux fichiers locaux ; aucun test applicatif | Contrôle documentaire réalisé, pas un agent applicatif |

Aucun de ces usages n’est présenté comme intégré, configuré ou validé.

## 6. Entrées principales

- [Source de vérité des décisions](../07-synthese/DECISIONS_ET_DIRECTIVES.md).
- [Référentiel global — PARTIE I](../07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md).
- [Registre des questions ouvertes](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md).
- [Registre des risques](../00-pilotage/REGISTRE_RISQUES.md).
- [Étude WhatsApp](../02-commande/ETUDE_WHATSAPP.md).
- [Étude des options techniques](../05-architecture/ETUDE_OPTIONS.md).
- [Modèle de données](../05-architecture/MODELE_DONNEES.md).
- [Sécurité et confidentialité](../05-architecture/SECURITE_CONFIDENTIALITE.md).
- [Coûts, quotas et dépendances](../05-architecture/COUTS_DEPENDENCIES.md).
- [Exigences transverses](../06-qualite/EXIGENCES_TRANSVERSES.md).
- [Plan de validation — scénarios non exécutés](../06-qualite/PLAN_VALIDATION.md).
- [Dossier PARTIE II close](../08-partie-ii/README.md).

## 7. Critères de sortie de l’audit documentaire

- Chaque couche de l’écosystème a un statut et une preuve ou une limite explicite.
- Les dépendances entre données, médias, permissions, WhatsApp, hébergement et exploitation sont reliées.
- Les usages agentiques sont classés avec finalité, données, validation humaine et autorisation requise.
- Q-606 et les autres points ouverts restent visibles avec leur statut actuel.
- Les recommandations sont distinguées des décisions validées.
- Aucun code, test réel, compte, intégration, export/restauration ou déploiement n’est revendiqué.
- Le bilan indique clairement ce qui a été réellement réalisé et ce qui reste à relire avec le porteur ou Vina.

## 8. Responsables et revue

- **Agent** : lecture, analyse, traçabilité et production documentaire.
- **Vina** : règles métier, actifs, droits, contenus et usages de l’administration.
- **Porteur** : arbitrages, périmètre des usages agentiques, autorisations et revue finale.
- **Conseil compétent** : analyse juridique applicable avant production ou données réelles.

La présente passe a reçu la validation du dossier de synthèse de la PARTIE III par le porteur le 26 décembre 2026 (UTC), référence D-52/SRC-108 proposée ; elle ne coche aucune validation technique, ne clôt pas techniquement la PARTIE III et n’autorise pas G5.
