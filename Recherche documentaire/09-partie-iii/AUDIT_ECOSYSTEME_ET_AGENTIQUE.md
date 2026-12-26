# PARTIE III — Audit de l’écosystème et de l’agentique

**Version :** 0.3 — dossier de synthèse validé par le porteur
**Date :** 26 décembre 2026 (UTC) — directive D-52/SRC-108, référence de consolidation proposée
**Statut :** **audit documentaire initial réalisé pour revue ; dossier de synthèse validé par le porteur le 26 décembre 2026 (UTC), sans clôture technique revendiquée ; G6 limité à cette documentation ; G5 non autorisée**
**Décisions :** D-49/SRC-105 (clôture de la PARTIE II) et D-50/SRC-106 (périmètre écosystème/agentique et portée strictement documentaire).

> **Limite essentielle.** Cet audit porte sur les documents et le workspace accessible. Il ne constitue ni un test de l’application, ni un audit de sécurité, ni une mesure de performance, ni une validation juridique, ni un choix de fournisseur. Les technologies sont des choix documentaires lorsqu’ils sont indiqués ; elles ne sont pas installées, configurées ou testées.

## 1. Synthèse exécutive

Le projet dispose d’un socle documentaire important : décisions, exigences, modèles conceptuels, scénarios, risques, sources et registres sont reliés. Le workspace accessible contient des Markdown et trois moodboards PNG, mais aucun code applicatif, configuration de stack, schéma SQL ou dépôt Git ouvert identifiable lors de l’inspection.

Les choix documentaires sont :

- React + TypeScript avec Tailwind CSS/CSS pour le frontend (D-29/D-43) ;
- Supabase + PostgreSQL pour la base, l’authentification et la persistance (D-27) ;
- WhatsApp Cloud API pour l’intégration, avec click-to-chat comme historique/repli encadré (D-30/D-42) ;
- Netlify/Vercel pour le benchmark et Cloudflare comme comparateur (D-31/D-41), sans fournisseur final Q-606 ;
- exclusion de Shopify et WordPress (D-28).

Les principaux verrous ne sont pas seulement techniques. Ils concernent aussi les règles métier encore partielles, les actifs et droits non inventoriés, les parcours UX non testés, les comptes et permissions non spécifiés, l’analyse juridique applicable, les sauvegardes et les autorisations de test.

Sur le volet agentique, les usages les plus défendables à ce stade sont des **assistants documentaires à validation humaine**. Les usages touchant aux demandes réelles, aux messages WhatsApp, aux données clients ou à l’administration exigent un cadre futur explicite, des permissions, une analyse de confidentialité et une autorisation G5. Aucun usage agentique autonome n’est recommandé pour confirmer une commande, envoyer un message ou modifier un statut commercial.

## 2. Méthode et légende

L’audit s’appuie sur les lectures et l’inspection locales réalisées le 25 décembre 2026. Les sources et leurs limites sont conservées dans le [registre des sources](../00-pilotage/REGISTRE_SOURCES.md).

| Marqueur | Signification |
|---|---|
| **Documenté** | Choix ou exigence tracée dans un document ; pas nécessairement implémenté. |
| **Partiel** | Un principe est acté, mais des détails, preuves ou validations manquent. |
| **Absent** | Élément non présent ou non identifiable dans le workspace accessible. |
| **Non vérifié** | Aucun test, compte, mesure ou contrôle réel n’a été réalisé. |
| **Proposition** | Recommandation ou usage à examiner, pas une décision validée. |

## 3. Matrice de l’écosystème actuel

| Couche | Choix ou exigence | Preuve disponible | État de l’audit | Écart et conséquence |
|---|---|---|---|---|
| Frontend public et administration | React + TypeScript (D-29) | Décisions et spécifications UX | **Documenté, non implémenté** | Composants, routes, composants accessibles et tests absents |
| Styling | Tailwind CSS pour les utilitaires, CSS pour tokens globaux/accessibilité (D-29/D-43) | Règle validée | **Documenté, non implémenté** | Convention et tokens à documenter ; aucune conformité visuelle acquise |
| Base et persistance | Supabase + PostgreSQL (D-27) | Choix validé dans la documentation | **Documenté, non configuré** | Schéma, RLS, Storage, sauvegardes, comptes et tests à spécifier |
| Panier serveur | Persistance côté serveur exigée et confirmée (D-15/D-34) | Spécifications et modèle conceptuel | **Partiel** | Identifiant opaque, autorisations, synchronisation et restauration à spécifier/tester après autorisation |
| Authentification et administration | Comptes individuels, récupération, révocation et rôles (D-26) | Exigences UX et sécurité | **Partiel** | Propriété des comptes, MFA, matrice des rôles et récupération à valider |
| Données et instantanés | Produits, variantes, médias, panier, demandes et événements d’audit conceptuels | `MODELE_DONNEES.md` | **Proposition conceptuelle** | Aucun schéma SQL ; règles de prix, variantes, statuts et conservation à préciser |
| Médias et droits | Original stable, déclinaisons, manifeste et associations | Modèle et stratégie médias | **Partiel** | Seuls trois moodboards génératifs sont présents ; photos produit, droits et consentements non inventoriés |
| WhatsApp | Cloud API retenu D-30 ; click-to-chat D-17 comme historique/repli D-42 | Étude WhatsApp et sources Meta/W3C/MDN | **Documenté, conditionnel** | Compte, numéro privé, consentement, jetons, quotas, coûts, webhooks, médias et tests non réalisés |
| Hébergement | Netlify/Vercel à comparer, Cloudflare comparateur (D-31/D-41) | Méthode de comparaison validée | **Q-606 ouvert** | Aucun fournisseur final, compte, domaine, quota ou coût contractuel validé |
| Sécurité et confidentialité | AuthN/AuthZ, moindre privilège, médias publics/privés, secrets non exposés | Exigences et sources OWASP/Supabase | **Proposition non implémentée** | Contrôles allow/deny, journalisation et tests non réalisés ; Q-505 juridique ouvert |
| Qualité et accessibilité | WCAG 2.2 AA comme cible ; Core Web Vitals comme référence | Exigences et plan de validation | **Cibles seulement** | Aucun audit WCAG, Lighthouse, Core Web Vital ou test utilisateur mesuré |
| Sauvegardes et exploitation | Base + originaux obligatoires ; exports/manifestes/droits/permissions recommandés | Exigences transverses et sécurité | **Partiel** | RPO/RTO, rétention, runbook, export externe et test de restauration non définis/réalisés |
| Gouvernance documentaire | Décisions, sources, questions, risques et journal | Registres et source de vérité | **Documenté** | D-49 clôt la PARTIE II ; D-50 ouvre l’audit PARTIE III ; points ouverts conservés |
| Environnement et dépôt | Workspace documentaire accessible | Inspection locale | **Absent pour l’application** | Aucun dépôt Git ouvert, code ou configuration projet identifiable ; ne pas initialiser sans autorisation |

## 4. Flux conceptuels et dépendances

Les flux suivants décrivent des dépendances à examiner, pas des flux exécutés :

```text
Client -> React + TypeScript (choix D-29) -> Supabase + PostgreSQL (choix D-27)
                                      |
                                      -> page stable -> WhatsApp Cloud API (choix D-30)
                                      -> confirmation humaine par Vina

Photos/vidéos validées -> originaux + manifeste + droits -> stockage à choisir
                                                              -> catalogue / administration

Panier serveur, demandes, médias, permissions
                    -> exports et sauvegardes à définir
                    -> restauration uniquement dans un cadre autorisé
```

Points de vigilance :

- une URL stable ou un clic WhatsApp ne prouve ni enregistrement, ni livraison, ni réception, ni confirmation ;
- une sauvegarde de base ne couvre pas nécessairement les objets Storage ;
- un export de produits seul ne préserve ni originaux, ni associations, ni droits ;
- les données de demandes et les références de personnalisation doivent rester privées et minimisées ;
- la propriété des comptes, du domaine et des accès doit être documentée avant tout transfert.

## 5. Constats priorisés

| ID | Constat | Impact | Recommandation documentaire | Statut |
|---|---|---|---|---|
| PI3-F-01 | Aucun code, service ou environnement projet identifiable | Impossible d’affirmer une faisabilité technique réelle | Conserver le statut « non implémenté » ; préparer un cadre G5 seulement sur demande explicite | **Bloquant pour toute implémentation** |
| PI3-F-02 | Q-606 reste ouvert pour l’hébergement final | Coûts, quotas, propriété et portabilité ne sont pas arbitrés | Reprendre le benchmark daté avant tout choix ; ne pas déduire un fournisseur de D-31 | **Ouvert** |
| PI3-F-03 | Cloud API est retenu mais non configuré | Envoi, livraison, médias et statuts ne sont pas démontrés | Documenter compte, consentement, jetons, webhooks, quotas, coûts et repli avant toute intégration | **Conditionnel / Q-607** |
| PI3-F-04 | Le mécanisme de création de la demande avant redirection reste à confirmer/spécifier | Une demande peut ne pas apparaître dans l’administration | Faire valider le mécanisme puis ne l’implémenter/vérifier qu’après G5 | **Ouvert / Q-205/Q-503** |
| PI3-F-05 | Règles métier, actifs, droits et parcours UX restent partiels | Risque d’inventer des prix, variantes, associations ou contenus | Obtenir les validations de Vina et conserver les points ouverts | **Ouvert** |
| PI3-F-06 | Aucun contrôle de sécurité, test ou mesure n’a été exécuté | Aucune conformité ou performance ne peut être revendiquée | Conserver les scénarios futurs et leurs autorisations | **Non vérifié** |
| PI3-F-07 | Sauvegardes, exports et restauration ne sont pas éprouvés | Perte possible de données, médias, relations ou droits | Définir le périmètre complet, RPO/RTO et un test autorisé avant production | **Ouvert / Q-604** |
| PI3-F-08 | L’analyse juridique applicable n’est pas conclue | Collecte de données, transferts et production peuvent être non conformes | Faire analyser les formalités avant production ou données réelles | **Bloquant avant production / Q-505** |

## 6. Audit des usages agentiques possibles

Dans ce document, « agentique » désigne l’usage possible d’assistants ou d’agents pour préparer, classer, résumer ou contrôler des informations avec une validation humaine. Cela ne désigne pas une architecture autonome validée.

| ID | Usage proposé | Valeur potentielle | Données et conditions | Contrôle humain requis | Statut actuel |
|---|---|---|---|---|---|
| PI3-A-01 | Assistant de relecture des décisions, questions et liens | Repérer rapidement les écarts et points ouverts dans la documentation | Documents locaux uniquement ; sources et versions identifiables | Porteur relit chaque recommandation et chaque statut | **Proposition documentaire** |
| PI3-A-02 | Aide à l’inventaire et au classement des actifs | Organiser les fichiers et métadonnées fournis par Vina | Fichiers réels, auteurs, licences, consentements et associations à fournir | Vina valide chaque association et chaque droit | **Conditionnel ; actifs réels absents** |
| PI3-A-03 | Brouillons de contenus catalogue ou textes alternatifs | Accélérer la préparation des contenus | Données produit validées, photos réelles et droits documentés | Vina valide le contenu et l’alternative textuelle | **Futur ; aucune publication automatique** |
| PI3-A-04 | Triage et structuration d’une demande | Signaler les informations manquantes et préparer un récapitulatif | Demande réelle, consentement, confidentialité, Cloud API et autorisation G5 | Vina examine et confirme ; jamais de confirmation automatique | **Conditionnel à une future étape G5** |
| PI3-A-05 | Assistance à l’administration mobile | Retrouver ou résumer des informations selon les permissions | Comptes, rôles, données privées, journalisation et conservation | Vina reste responsable des actions et validations | **Conditionnel à une future étape G5** |
| PI3-A-06 | Contrôle documentaire local des liens, tableaux et identifiants | Vérifier la cohérence du workspace | Fichiers Markdown locaux, aucun compte ou service externe | Revue humaine des résultats et des limites de l’outil | **Contrôles documentaires réalisés, pas un agent applicatif** |

### Usages explicitement écartés pour cette passe

- Confirmation automatique d’une commande ou d’un paiement.
- Envoi automatique ou présumé d’un message WhatsApp.
- Attribution automatique d’un statut « reçu » ou « commande confirmée » à partir d’un clic ou d’une réponse API.
- Publication de photos ou de contenus sans droits, consentement ou validation.
- Accès autonome à des comptes, secrets, données clients ou services de production.
- Choix d’un fournisseur agentique ou d’un modèle IA sans finalité, évaluation, coût, rétention et autorisation.

## 7. Garde-fous communs à tout usage agentique futur

1. **Finalité et utilité démontrées** avant de choisir un outil.
2. **Données minimisées** : aucun secret, numéro complet, coordonnée ou contenu de demande réel dans un document de travail.
3. **Validation humaine** pour les règles commerciales, les associations média/produit, les contenus et les confirmations.
4. **Permissions et audit** : accès selon les rôles, événements minimisés, révocation et traçabilité.
5. **Conservation et transferts** à examiner avec le conseil compétent avant données réelles.
6. **Repli texte + liens et action explicite** lorsque le canal ou le service est indisponible.
7. **Coûts, quotas et sortie de service** revérifiés avant tout engagement.
8. **Tests séparés et autorisés** : aucun test réel ne doit être déduit de la présente autorisation documentaire.

## 8. Recommandations priorisées

| Priorité | Recommandation | Décision ou validation requise |
|---:|---|---|
| 1 | Conserver la transition strictement documentaire et ne pas lancer G5 | Déjà acté par D-50/SRC-106 |
| 2 | Faire relire cet audit par le porteur et les points métier par Vina | Revue humaine reste requise |
| 3 | Conserver Q-606 ouvert jusqu’à un benchmark actualisé et un arbitrage explicite | Porteur |
| 4 | Documenter les conditions Cloud API Q-607 sans créer de compte ou tester d’intégration | Vina/porteur, puis autorisation G5 si intégration |
| 5 | Compléter les règles métier, actifs/droits et validations UX avec Vina | Vina / porteur |
| 6 | Si un usage agentique est souhaité, commencer par un assistant documentaire à données locales et validation humaine, sans action autonome | Nouvel arbitrage de périmètre et cadre d’évaluation |
| 7 | Préparer séparément un dossier G5 décrivant code, environnement, tests, comptes, données, intégrations, exports/restaurations et déploiement | Autorisation explicite distincte ; non acquise |

## 9. Points ouverts à conserver

- Q-606 : fournisseur final d’hébergement.
- Q-607 : configuration et articulation Cloud API/click-to-chat.
- Q-205/Q-503 : enregistrement fiable de la demande avant redirection.
- Q-505 : analyse juridique applicable avant production ou données réelles.
- Q-601/Q-603/Q-604/Q-605 : budgets de performance, environnements de test, sauvegardes/RPO/RTO et observabilité.
- Règles métier, actifs/droits, champs de personnalisation, statuts, comptes et parcours UX selon les registres.

Aucun de ces points n’est présenté comme résolu par D-49 ou D-50.

## 10. Conclusion de l’audit initial

Le socle documentaire est suffisamment structuré pour ouvrir une revue PARTIE III, mais le projet reste **non implémenté et non testé**. L’audit recommande de ne retenir pour l’instant que des usages agentiques documentaires avec validation humaine, tout en conservant les verrous métier, techniques, juridiques et d’autorisation.

La PARTIE III n’est pas clôturée par cet audit. Une revue humaine du [bilan documentaire](BILAN_PARTIE_III_DOCUMENTAIRE.md) est nécessaire avant toute suite.
