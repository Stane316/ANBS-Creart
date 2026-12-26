# Sécurité et confidentialité proposées — ANBS’ Créart

**Version :** 0.6 — directives SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** exigences de sécurité actées, contrôles proposés non implémentés ou testés, et points de validation juridique ouverts  
**Périmètre :** authentification, autorisations, médias, secrets, sauvegardes, export, confidentialité et obligations applicables au Bénin ; Supabase Auth retenu avec Supabase + PostgreSQL D-27, sans configuration testée

> **Directive SRC-95 historique :** panier serveur (D-15), Supabase piste principale pour base/authentification (D-16) et sauvegarde base + originaux (Q-604).
> **Directive SRC-97 actuelle :** Supabase + PostgreSQL est retenu D-27, React + TypeScript + Tailwind CSS/CSS D-29 et Cloud API D-30 ; Shopify et WordPress sont exclus D-28. Aucun service_role ou secret exposé dans un livrable partagé. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

> **Aucun secret, mot de passe, jeton, clé privée ou donnée personnelle réelle** ne doit être inscrit dans ce document ou dans les exports de travail. Cette analyse ne constitue pas un avis juridique. Les formalités, bases légales, contrats de sous-traitance et transferts doivent être validés par Vina, le porteur et un conseil compétent avant production.

## 1. Inventaire des données et des frontières

| Zone | Données possibles | Exposition | Contrôle proposé |
|---|---|---|---|
| Catalogue public | Produits, catégories, descriptions, prix fixe/supplément ou masquage selon D-25, photos/vidéos validées | Public | Seuls les contenus publiés ; médias publics séparés des demandes privées |
| Panier | Lignes, variantes, quantités, identifiant de session | Visiteur ou propriétaire autorisé | Panier serveur obligatoire avec identifiant opaque (D-15) ; synchronisation entre appareils selon la persistance serveur |
| Demande | Nom, téléphone, email, adresse éventuelle, description, références photos/vidéos | Vina et personnes autorisées uniquement | Minimisation, bucket privé ou URL signée, autorisation à chaque lecture ; consentement si nécessaire |
| Administration | Comptes, rôles, configurations, journaux, exports | Vina et administrateur technique selon permissions | MFA, moindre privilège, journal minimisé, récupération contrôlée |
| Sauvegardes et exports | Base, originaux, déclinaisons, manifestes, demandes | Stockage protégé et accès restreint | Chiffrement, clés séparées, exports hors du fournisseur, test de restauration |
| WhatsApp | Texte de demande, liens, médias éventuels, métadonnées du canal | Client, Vina et fournisseur du service selon le parcours | Consentement, contrat, transferts, rétention et coûts à examiner ; aucun envoi automatique présumé |
| Domaine et hébergement | Logs techniques, DNS, configuration | Fournisseurs et administrateurs autorisés | Propriété du compte et du domaine, logs minimisés, procédure de transfert |

Les photos de personnes reconnaissables, les références de personnalisation et les coordonnées peuvent être des données à caractère personnel. Leur présence doit être évaluée avec les sources béninoises, pas seulement avec les réglages techniques du fournisseur.

## 2. Authentification et autorisation sont deux contrôles distincts

- **Authentification (AuthN)** vérifie qu’une entité est bien celle qu’elle prétend être.
- **Autorisation (AuthZ)** vérifie quelles ressources cette entité peut lire ou modifier et quelles actions elle peut effectuer.

Un administrateur authentifié n’est pas autorisé à tout. Un visiteur non authentifié peut lire le catalogue public sans avoir accès aux demandes. Cette distinction suit OWASP et la documentation Supabase Auth (SRC-76/SRC-77/SRC-80).

### Matrice proposée — non validée

| Principal | Authentification requise | Autorisations proposées | Interdictions explicites |
|---|---|---|---|
| Visiteur | Aucune pour le catalogue public | Lire produits publiés et médias publics | Lire demandes, paniers serveur, comptes ou configurations |
| Propriétaire d’un panier serveur | Session opaque ou compte si un jour validé | Lire/modifier uniquement son panier | Lire le panier d’un autre client ou toute administration |
| Vina, gestionnaire métier | Compte individuel + MFA proposé | Gérer catalogue/photos, lire demandes et détail | Gérer les comptes techniques ou les secrets sans rôle dédié |
| Administrateur technique | Compte individuel + MFA proposé | Gérer utilisateurs, configuration, sauvegardes et récupération | Lire les demandes par défaut ; accès métier seulement sur autorisation et audit |
| Service backend | Identité de service à privilèges limités | Accéder uniquement aux tables/objets nécessaires | Exposer `service_role`, clés secrètes ou clé de base dans le navigateur |
| Fournisseur externe | Selon son propre modèle | Traiter les données selon contrat et instructions validées | Accéder aux données hors finalité ou instructions |

Les rôles exacts restent dépendants de Q-110/R-10. Une matrice d’autorisations doit être transformée en tests allow/deny avant validation.

## 3. Authentification proposée

### Comptes d’administration

- compte individuel pour Vina et chaque administrateur, pas de partage de mot de passe ;
- MFA pour les comptes sensibles, avec récupération hors ligne contrôlée ;
- TLS obligatoire pour la connexion et les sessions ;
- cookies de session `Secure`, `HttpOnly` et `SameSite` adapté, avec rotation et expiration définies ;
- pas de compte sensible de base de données ou de fournisseur dans une interface publique ;
- révocation immédiate à la sortie d’un administrateur et revue périodique des droits ;
- aucune question de sécurité comme unique mécanisme de récupération.

OWASP recommande notamment, selon le contexte : longueur minimale de 15 caractères sans MFA ou 8 avec MFA, une longueur maximale d’au moins 64 caractères, l’absence de règles arbitraires de composition et de changement périodique forcé, et le blocage des mots de passe courants ou compromis (SRC-76). Ces repères doivent être adaptés à la solution retenue ; ils ne sont pas un test réalisé.

### Panier anonyme

Pour le panier serveur validé (D-15), la proposition est un identifiant opaque à forte entropie, avec expiration et autorisation de possession. Ne pas mettre le jeton dans une URL publique, un lien WhatsApp ou un journal. Une restauration uniquement locale ne répond pas à la persistance serveur (D-15/SRC-18 à SRC-20).

## 4. Autorisations et isolation des objets

### Contrôles généraux

| Contrôle | Proposition | Preuve attendue plus tard |
|---|---|---|
| SEC-AUTHZ-01 | Refuser par défaut toute requête non explicitement autorisée | Tests sans session, session expirée et rôle incorrect |
| SEC-AUTHZ-02 | Vérifier les permissions à chaque requête, y compris API et fichiers | Tests d’accès direct aux URL et aux endpoints |
| SEC-AUTHZ-03 | Appliquer le moindre privilège horizontal et vertical | Un client ne lit pas la demande d’un autre ; Vina ne gère pas les comptes techniques |
| SEC-AUTHZ-04 | Contrôler la propriété de chaque objet, pas seulement le rôle global | ID d’une autre demande refusé même avec un lien connu |
| SEC-AUTHZ-05 | Réviser les droits après changement de personne ou de rôle | Révocation effective et journal d’audit |

OWASP recommande le moindre privilège, le refus par défaut et la validation des permissions à chaque requête (SRC-77).

### Supabase + PostgreSQL : base et authentification retenues D-27

La documentation distingue **grants** et **policies RLS** : les grants peuvent laisser des accès sur des tables publiques existantes, tandis que les policies définissent les règles ligne par ligne. Les vues peuvent contourner RLS et `service_role` contourne RLS. La clé secrète doit rester côté serveur (SRC-62).

Conséquences à tester :

- activer RLS sur les tables privées et définir des policies allow/deny ;
- vérifier les grants par défaut et les vues exposées ;
- ne jamais mettre `service_role` ou une clé secrète dans le frontend ;
- tester les requêtes directes, les vues et les appels de service ;
- documenter qui peut lire les demandes et les références photos.

### Stockage et URL signées

Les buckets Supabase Storage sont privés par défaut si cette piste est retenue. Un bucket public expose les fichiers par leur chemin indépendamment des policies ; une URL signée permet l’accès après création et une clé secrète contourne les policies (SRC-63). Par conséquent :

- bucket public réservé aux photos/vidéos validées destinées au catalogue, avec droits/consentements ;
- bucket privé pour références de personnalisation, demandes et exports ;
- URL signées avec durée courte et contrôle de propriété ;
- aucune URL signée permanente dans un message WhatsApp ou un journal ;
- tests d’accès sans session, avec mauvaise session et après expiration.

## 5. Téléversement et optimisation des images

Les contrôles suivants sont des propositions alignées sur OWASP File Upload (SRC-78) :

1. liste d’extensions et de types réellement nécessaires, par exemple JPEG/PNG/WebP selon le besoin validé ;
2. inspection du contenu et de la signature de l’image, sans faire confiance au seul en-tête `Content-Type` fourni par le client ;
3. limites de taille et de dimensions, y compris après décompression si une archive est acceptée ;
4. noms d’objets générés par le serveur, sans nom de fichier contrôlé par l’utilisateur ;
5. décodage et réencodage avec une bibliothèque maîtrisée pour supprimer du contenu actif ou des métadonnées inutiles ;
6. analyse antivirus ou sandbox si disponible et adaptée ;
7. stockage séparé des originaux, des déclinaisons publiques et des fichiers privés ;
8. protection CSRF et limitation de débit sur les endpoints de téléversement ;
9. conservation de l’original et des droits avant toute transformation ;
10. texte alternatif écrit d’après le média réel, jamais inventé ; alternatives adaptées aux vidéos si nécessaire.

L’optimisation web ne garantit pas l’envoi d’une image par WhatsApp. Les limites de formats, tailles et URLs du canal restent celles documentées dans la phase 2 (SRC-10/SRC-11), et aucun média ANBS’ Créart n’a été testé.

## 6. Secrets, dépendances et configuration

| Contrôle | Proposition |
|---|---|
| SEC-SECRET-01 | Aucun secret dans le code, les Markdown, les URL, les captures ou les exports |
| SEC-SECRET-02 | Secrets fournis par un gestionnaire ou les variables sécurisées de l’hébergeur, avec accès limité |
| SEC-SECRET-03 | Séparation des identités de service et des comptes humains ; rotation selon risque et révocation immédiate en cas de suspicion |
| SEC-SECRET-04 | Revue des dépendances, licences, versions et correctifs ; aucun plugin ou thème non audité |
| SEC-SECRET-05 | Processus de secours pour récupérer les accès sans copier les secrets dans la documentation |

OWASP Secrets Management recommande centralisation, moindre privilège, rotation automatisée et audit (SRC-79). Les documents de phase 5 ne contiennent volontairement aucune valeur secrète.

## 7. Sauvegardes, restauration et sortie de service

Une sauvegarde n’est pas une preuve de restauration. Il faut distinguer :

- **sauvegarde du fournisseur** : rétention et couverture à vérifier ;
- **export portable** : base/contenus, originaux, manifestes, droits et configuration sans secrets ;
- **restauration** : réimport et vérification dans un contexte explicitement autorisé, avec environnement distinct si nécessaire.

| Piste | Fait documenté | Conséquence proposée |
|---|---|---|
| Supabase | Sauvegardes quotidiennes Pro/Team/Enterprise ; rétention Pro 7 jours, Team 14 jours ; les sauvegardes de base ne contiennent pas les objets Storage ; suppression du projet définitive (SRC-64) | Exporter aussi les objets Storage et les manifestes hors du projet ; ne pas compter sur le Free pour une sauvegarde automatique |
| PostgreSQL | `pg_dump` produit un instantané cohérent sans bloquer les accès ; les rôles et tablespaces ne sont pas inclus dans un dump d’une seule base ; les dumps SQL peuvent contenir du code à inspecter avant restauration (SRC-75/SRC-81) | Prévoir dump, rôles/permissions si nécessaires, inspection et test de restauration |
| WordPress | Export WXR pour les contenus prévus ; médias non rattachés et thèmes/plugins non inclus dans le parcours d’export décrit (SRC-66/SRC-67) | Sauvegarder base, fichiers/médias, extensions et configuration séparément |
| Shopify | Export CSV des produits sans images ni collections ; conservation de l’ancienne boutique recommandée pendant l’import (SRC-60) | Prévoir export des médias originaux, collections et associations avant toute suppression |
| Cloudflare R2 | API S3 compatible mais partielle ; certaines opérations ne sont pas implémentées (SRC-69) | Tester list/get/put/delete et l’export réel avant de promettre la portabilité ; ne pas supposer Object Lock ou versioning |

Une stratégie de référence proposée est **3 copies, 2 supports, 1 copie hors site**, adaptée au volume réel. Elle reste à arbitrer ; elle ne dispense ni de test de restauration ni d’analyse des durées de conservation.

## 8. Obligations béninoises à examiner

### 8.1 Sources lues et portée

Le PDF APDP de la **loi n° 2017-20 du 20 avril 2018 portant code du numérique** a été téléchargé et des passages ciblés ont été lus, notamment les articles 380 à 428 et 437 à 443 (SRC-55). La **loi n° 2020-35 du 6 janvier 2021** modifie notamment les articles 121, 125 et 464 concernant l’autorité de protection des données (SRC-56). Les supports de formation APDP SRC-57/SRC-58 ont été consultés seulement en extrait 0 et ne sont pas présentés comme lecture intégrale.

Le texte de 2018 n’est pas une consolidation juridique complète à jour. Les articles ci-dessous sont des **points à faire valider**, pas une conclusion de conformité.

### 8.2 Points de droit repérés dans le texte

| Articles | Ce que le texte prévoit, d’après la lecture ciblée | Application proposée à ANBS’ Créart |
|---|---|---|
| 380/381 | Champ d’application matériel et territorial du Livre V, y compris certains traitements liés à une offre de biens ou services au Bénin | Examiner le site, les formulaires, WhatsApp et les fournisseurs même si les données sont stockées hors du Bénin |
| 383 à 387 | Licéité, finalités, minimisation, exactitude, durée de conservation, transparence, confidentialité, sécurité et contrat de sous-traitant | Définir finalités et durées ; choisir des sous-traitants avec garanties ; contractualiser instructions, sécurité et confidentialité |
| 389/390 | Consentement ou autres fondements de légitimité ; conditions et preuve du consentement ; retrait possible | Ne pas présenter le consentement comme la seule base possible ; documenter la base retenue et la preuve sans collecter inutilement |
| 391/392 | Transferts vers un État tiers ou une organisation internationale : niveau de protection équivalent et autorisation préalable en principe, avec exceptions prévues | Inventorier les régions, sous-traitants et transferts avant choix du fournisseur ; faire valider la procédure APDP |
| 394/395 | Régime particulier des données sensibles et des données relatives aux condamnations | Ne pas collecter par défaut religion, opinions politiques, santé, biométrie, etc. ; ne pas demander d’identifiant national ou de données de paiement sensibles |
| 405 à 413 | Déclaration préalable ou registre, autorisations et dispenses selon les cas | Faire examiner si le traitement doit être déclaré, inscrit ou exempté ; ne pas déduire une exemption du choix d’un CMS |
| 415/416 | Information de la personne au moment de la collecte ou avant/après enregistrement selon le cas | Prévoir une notice claire : responsable, finalités, catégories, destinataires, droits, conservation et transferts |
| 420/421 | Réponse aux demandes dans un délai de 30 jours, avec prolongation possible de 60 jours dans les cas prévus ; gratuité avec exceptions | Prévoir un processus de demande d’accès/rectification/effacement et un suivi des délais, à faire valider juridiquement |
| 424 à 426 | Protection dès la conception et par défaut, confidentialité et mesures de sécurité adaptées aux risques | Minimisation, permissions, chiffrement, sauvegardes et tests de sécurité |
| 427 | Notification sans délai à l’Autorité et à la personne concernée en cas de rupture affectant ses données ; le sous-traitant avertit sans délai le responsable | Préparer une procédure d’incident avec contacts, preuves et notification ; ne pas attendre un seuil technique inventé |
| 428/429 | Analyse d’impact pour les traitements à risque élevé et consultation préalable dans les cas prévus | Évaluer si le formulaire, les photos ou les transferts atteignent un seuil ; ne pas affirmer qu’une AIP est toujours ou jamais obligatoire |
| 430 à 432 | Désignation d’un délégué à la protection des données dans les cas prévus | Faire examiner si Vina ou un prestataire doit désigner un délégué ; ne pas supposer que tous les petits sites sont exemptés |
| 437 à 443 | Droits d’accès, portabilité, opposition et autres droits selon les conditions du texte | Prévoir un export structuré et lisible par machine lorsque applicable, avec minimisation et protection des tiers |

### 8.3 Conséquences opérationnelles proposées

- tenir un **registre des traitements** avec finalité, données, personnes, destinataires, sous-traitants, transferts, durées et mesures de sécurité ;
- définir les durées de conservation de chaque catégorie au lieu d’implémenter une durée générique ;
- prévoir une notice et une preuve de consentement ou d’autre base légale validée ;
- obtenir l’accord et documenter les droits/consentements pour les photos/vidéos de personnes ou références de personnalisation lorsque nécessaire ;
- ne pas collecter de numéro national d’identification, données de santé, biométrie ou informations de carte bancaire pour ce MVP ;
- examiner les contrats et les transferts des fournisseurs cloud et WhatsApp avant production ;
- prévoir l’exercice des droits et la suppression des exports/URL signées lorsque applicable ;
- faire valider les formalités APDP et la procédure de notification d’incident par un professionnel compétent.

## 9. Journaux, incidents et preuve

Les journaux doivent permettre de comprendre qui a fait quoi et quand, sans copier les données sensibles :

- acteur, action, type et identifiant de l’entité, date ;
- résultat et raison courte de refus ;
- pas de mot de passe, jeton, coordonnées complètes ou contenu de demande dans le journal ;
- conservation limitée et accès restreint ;
- procédure d’incident : détecter, contenir, préserver les preuves, alerter le responsable, évaluer les notifications applicables et documenter les mesures.

Article 427 impose une notification sans délai dans les cas décrits ; la procédure exacte et les exceptions doivent être validées juridiquement (SRC-55).

## 10. Tests futurs — aucun exécuté

Ces tests ne seront réalisés que dans le cadre autorisé selon D-22 et les questions Q-208/Q-403 ; aucun test n’est exécuté :

| ID | Test proposé | Critère |
|---|---|---|
| SEC-T-01 | Accès à `/admin` sans session | Refus, pas de contenu privé |
| SEC-T-02 | Client A tente de lire la demande de client B | Refus et événement d’audit |
| SEC-T-03 | Lecture d’un média privé avec URL publique ou signée expirée | Refus après expiration |
| SEC-T-04 | Téléversement d’un faux fichier image | Refus ou assainissement documenté |
| SEC-T-05 | Exposition accidentelle de `service_role` dans le frontend | Absence de la clé et contrôle de configuration |
| SEC-T-06 | Restauration base + originaux + manifestes | Comptages, empreintes et associations conformes |
| SEC-T-07 | Export puis réimport dans un autre environnement seulement si autorisé | Contenus, photos/vidéos, droits/consentements et demandes retrouvés selon le périmètre validé |
| SEC-T-08 | Révocation d’un administrateur | Accès révoqué et journal conservé |
| SEC-T-09 | Exercice de notification d’incident | Responsables, contacts et étapes documentés sans donnée réelle |

## 11. Questions et sources

- Q-110/R-10 : rôles et récupération des accès.
- Q-204/Q-502 : panier serveur validé (D-15, confirmé par D-34), Supabase + PostgreSQL retenu D-27/SRC-97.
- Q-205 : création/récupération d’une demande WhatsApp.
- Q-207/Q-607 : consentement, coûts, quotas, conservation et articulation avec click-to-chat D-17 encadrée par D-42 pour Cloud API retenu D-30.
- Q-505 : formalités, bases légales, durées et transferts à faire valider avant production ; aucune dispense déduite de SRC-95.
- Q-208/Q-403 : autorisation des tests.

Sources : SRC-55 à SRC-58 pour le cadre béninois et les supports APDP ; SRC-62/SRC-63/SRC-64 pour RLS, Storage et sauvegardes Supabase ; SRC-69 pour R2 ; SRC-75/SRC-81 pour PostgreSQL ; SRC-76 à SRC-79 pour OWASP ; SRC-80 pour Auth Supabase. Les limites de consultation sont dans le [registre des sources](../00-pilotage/REGISTRE_SOURCES.md).
