# DEVELOPMENT_GOVERNANCE — ANBS’ Créart

**Version :** 1.1 — phase B
**Date :** 26 décembre 2026 (UTC)
**Statut :** règles de travail de l’agent de développement ; **G5 non autorisée** ; aucune implémentation
**Source de vérité :** [`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md)

> **Portée.** Ce document définit **comment travailler**. Il ne définit pas
> **ce qui est autorisé à exécuter** : cela relève de
> [G5_TRANSITION_PROPOSAL.md](G5_TRANSITION_PROPOSAL.md), qui n’est elle-même
> pas une autorisation.

## 1. Principes de travail

### 1.1 Source de vérité

La source de vérité des décisions est
[`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md).
En cas de divergence entre un document historique et cette source, la source
de vérité fait foi. La directive la plus récente l’emporte, avec une réserve
explicite.

### 1.2 Mode de travail

Le mode de travail validé (D-23) est :

> **problème → recommandation motivée → application dans les livrables
> lorsque c’est autorisé → bilan de l’écart ou du reste à faire**

Conséquences pratiques :

- Ne pas bloquer systématiquement sur un point déjà arbitré.
- Ne jamais exécuter une action non autorisée avec des données réelles, des
  secrets ou la production.
- Après chaque étape, produire un court bilan au format ci-dessus.

### 1.3 Niveaux de certitude à distinguer

Tout énoncé doit être étiqueté selon son niveau réel :

| Niveau | Signification |
|---|---|
| **Décision validée** | Arbitrage explicitement reçu du porteur ou de Vina |
| **Information fournie** | Réponse métier reçue, mais encore incomplète |
| **Fait documenté** | Affirmation appuyée par une source consultée, avec ses limites |
| **Hypothèse** | Interprétation plausible, non confirmée |
| **Proposition** | Piste à évaluer, pas une décision |
| **Point ouvert** | Question non résolue, avec responsable proposé |

Un niveau ne se promène pas : une proposition ne devient pas une décision
par répétition.

### 1.4 Ce qui ne doit jamais être inventé

- Prix, montants, suppléments, frais, taxes.
- Catégories, taxonomie, volume du catalogue.
- Variantes, quantités, règles de disponibilité.
- Règles d’annulation, de réservation, de capacité, de délais.
- Conditions de livraison, de retrait, de retour.
- Photos, vidéos, logos, textes alternatifs, droits, licences, consentements.
- Numéro de téléphone, e-mail, identifiant, secret, mot de passe, jeton.
- Donnée personnelle réelle, contenu de demande réelle.
- Budget, plafond de dépense, coût contractuel.
- Conformité juridique, accessibilité ou performance.

Lorsqu’une information manque, elle est marquée **ouverte** avec un
responsable proposé. Elle n’est pas comblée par une valeur plausible.

### 1.5 Décisions existantes

Ne pas rouvrir silencieusement une décision validée. Les décisions D-13 à
D-52 sont actées pour leur périmètre. Si une information nouvelle contredit
une décision, formuler la contradiction explicitement et demander un
arbitrage — ne pas appliquer la nouvelle information en douceur.

## 2. Validations humaines requises

| Sujet | Validateur | Preuve attendue |
|---|---|---|
| Règles métier : catégories, prix, suppléments, variantes, quantités, annulation, capacité | **Vina** | Réponses tracées et statut mis à jour dans le registre des questions |
| Actifs : photos, vidéos, logo, originaux, droits, licences, consentements | **Vina / porteur** | Inventaire des originaux, auteurs, licences et consentements |
| Positionnement, promesse, vocabulaire de marque | **Vina** | Atelier ou réponses écrites |
| Palette finale et typographie | **Vina / porteur** | Comparaison avec les photos réelles, vérification des licences et des poids |
| Champs exacts du formulaire et traitement des photos | **Vina / conseil compétent** | Consentement, formats, stockage privé, conservation, suppression |
| Statuts et récapitulatif des ventes | **Vina** | Noms des étiquettes et règles de récapitulatif |
| Comptes, rôles, propriété et transfert des accès | **Porteur / Vina** | Matrice des rôles, propriété des comptes, procédure de transfert |
| Fournisseur d’hébergement final (Q-606) | **Porteur** | Benchmark actualisé et arbitrage explicite |
| Configuration Cloud API (Q-607) | **Vina / porteur** | Compte, numéro privé, consentement, jetons, quotas, coûts, webhooks |
| Budget et plafond de dépense (Q-504) | **Porteur** | Montant, devise, taxes, plafond |
| Analyse juridique applicable (Q-505) | **Vina / conseil compétent** | Analyse documentée avant production ou données réelles |
| Sauvegardes, RPO/RTO, restauration (Q-604) | **Porteur / prestataire** | Périmètre, fréquences, rétention, test autorisé |
| Budgets de performance (Q-601) | **Vina / porteur** | Seuils fixés après inventaire des images, polices et dépendances |
| Observabilité et alertes (Q-605) | **Porteur / prestataire** | Services, coûts, rétention |
| Autorisation G5 | **Porteur** | Autorisation explicite et distincte |

## 3. Limites d’autorisation actuelles

### 3.1 Ce qui est autorisé aujourd’hui

- Lire et analyser les documents existants.
- Produire, corriger et organiser de la documentation.
- Contrôler la cohérence documentaire (liens, tableaux, identifiants).
- Formuler des recommandations motivées avec leurs réserves.

### 3.2 Ce qui n’est pas autorisé aujourd’hui

- Écrire du code applicatif.
- Installer des dépendances.
- Créer un schéma SQL.
- Créer des comptes ou configurer des services.
- Exécuter des tests applicatifs.
- Intégrer WhatsApp.
- Réaliser un export ou une restauration.
- Déployer.
- Fusionner, pousser vers `main`, ou modifier la branche principale.
- Manipuler des secrets.
- Créer `ARCHITECTURE_CIBLE.md` sans validation humaine explicite.

> **Rappel.** **G5 reste non autorisée.** Aucun document du corpus ne vaut
> autorisation d’ouverture de G5. Les mentions « G5 non autorisée » sont
> cohérentes dans l’ensemble du corpus et ne sont pas contredites par une
> directive plus récente.

## 4. Secrets et données

1. Aucun secret, mot de passe, jeton, clé privée ou donnée personnelle réelle
   dans le code, les documents, les captures, les journaux ou les preuves.
2. Le numéro WhatsApp fourni dans la conversation **n’est pas recopié** dans
   les livrables. Il doit être configuré dans un espace privé lors de
   l’implémentation.
3. Aucune donnée personnelle réelle dans les jeux de test. Utiliser des
   données fictives et des actifs dont les droits sont documentés.
4. Ne jamais exposer `service_role` ou une clé secrète côté client.
5. Les demandes et références de personnalisation restent **privées** et
   **minimisées**.
6. Les preuves de test sont assainies : étapes, résultat attendu, résultat
   obtenu, sans donnée sensible.

## 5. Branches, commits et intégration

| Règle | Détail |
|---|---|
| Branche de travail | Travailler exclusivement sur `arena/7f26b3c2-anbs-creart` |
| Branche principale | Ne pas modifier `main` |
| Fusion | Interdite sans autorisation explicite |
| Push | Uniquement vers la branche de travail |
| Commits | Messages explicites, un changement cohérent par commit |
| Réécriture d’historique | Interdite sans autorisation explicite |
| Fichiers générés et dépendances | Exclus du suivi Git selon les conventions du dépôt |

## 6. Corpus documentaire et `docs/`

| Zone | Rôle | Modification |
|---|---|---|
| `Recherche documentaire/` | **Archive de référence** | Ne pas modifier, déplacer ou supprimer |
| `docs/` | **Espace de travail opérationnel** | Peut être organisé et complété |
| `BLUEPRINT_ANBS_CREART.md` | Source historique racine | Inchangé |

Toute information opérationnelle nouvelle est écrite dans `docs/`. Toute
information de référence approfondie reste dans le corpus et est citée.

## 7. Procédure en cas de doute

1. **S’arrêter** sur l’action incertaine.
2. **Formuler** le problème, la recommandation motivée et la réserve.
3. **Demander** la validation humaine concernée.
4. **Ne pas appliquer** la recommandation avant validation si elle touche à
   des données réelles, des secrets, la production ou une décision actée.
5. **Tracer** la demande et la réponse.

## 8. Bilan attendu à chaque étape

Format imposé :

| Élément | Contenu |
|---|---|
| Problème | Ce qui a été rencontré |
| Recommandation choisie | Ce qui a été proposé et pourquoi |
| Application réalisée | Ce qui a effectivement été fait |
| Écart ou reste à faire | Ce qui n’a pas pu être fait, et pourquoi |

Un bilan qui ne mentionne pas ses écarts est incomplet.

## 9. État vérifié et documents associés (phase B)

### 9.1 Documents de la phase B

Ce document définit **comment travailler**. Les documents suivants définissent
**ce qui est permis** et **comment exécuter** :

| Document | Contenu |
|---|---|
| [AGENT_PERMISSIONS.md](AGENT_PERMISSIONS.md) | Matrice de permissions à trois niveaux |
| [../03-TECHNICAL/DEPENDENCY_POLICY.md](../03-TECHNICAL/DEPENDENCY_POLICY.md) | Procédure d’ajout de dépendances en dix étapes |
| [../05-EXECUTION/DEVELOPMENT_WORKFLOW.md](../05-EXECUTION/DEVELOPMENT_WORKFLOW.md) | Cycle d’implémentation en dix étapes |
| [../05-EXECUTION/G5_AUTHORIZATION.md](../05-EXECUTION/G5_AUTHORIZATION.md) | Checklist d’ouverture de G5 |
| [PHASE_B_REPORT.md](PHASE_B_REPORT.md) | Compte rendu de la phase B |

### 9.2 Capacités vérifiées

Les capacités de l’environnement ont été **mesurées** pendant la phase B.
Les principales :

| Capacité | État |
|---|---|
| Accès au dépôt et à la branche | Vérifiée |
| Lecture et écriture des fichiers | Vérifiée |
| Exécution de commandes | Vérifiée |
| Outils Git | Vérifiée — `user.name` et `user.email` configurés |
| Réseau vers npm et PyPI | Vérifiée |
| Persistance des modifications | Vérifiée |
| Isolation de l’environnement | Vérifiée — VM KVM |
| Sites de documentation officiels | **Non disponible** |
| Installation réelle de dépendances | **Non éprouvée** — interdite par la mission |
| Tests et builds applicatifs | **Non éprouvés** — aucun code |

Détail complet dans [PHASE_B_REPORT.md](PHASE_B_REPORT.md) §2.

### 9.3 Points de vigilance vérifiés

- La branche de travail `arena/7f26b3c2-anbs-creart` **n’existe pas sur le remote** : seul `main` y est publié. Le premier `git push` créera une branche distante.
- `GH_TOKEN` et `GITHUB_TOKEN` sont **présents dans l’environnement** et accessibles à l’agent. Ils ne doivent jamais être affichés, journalisés ou commités.
- Les sites de documentation officiels ne sont **pas joignables**. La documentation technique passe par `api.github.com` et les registres npm/PyPI.
- `pnpm` est **absent** ; `npm` et `yarn` sont disponibles.

## 10. Ce que ce document ne fait pas

- Il n’autorise aucune opération G5.
- Il ne valide aucune règle métier manquante.
- Il ne choisit aucun fournisseur.
- Il ne remplace pas la source de vérité des décisions.
- Il ne remplace pas la matrice de permissions de la phase B.
