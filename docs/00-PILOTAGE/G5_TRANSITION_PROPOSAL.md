# G5_TRANSITION_PROPOSAL — ANBS’ Créart

**Version :** 1.0 — proposition de gouvernance G5
**Date :** 26 décembre 2026 (UTC)
**Statut :** **proposition uniquement — ne constitue PAS une autorisation d’ouverture du G5**
**Décision d’entrée :** D-50/SRC-106 (PARTIE III strictement documentaire) et D-52/SRC-108 (Sprint 01 documentaire)

> **Avertissement.** Ce document décrit ce que l’ouverture de G5 **pourrait**
> autoriser. Il n’ouvre rien. **G5 reste non autorisée.** Toute opération
> décrite ci-dessous demeure interdite tant qu’une autorisation explicite et
> distincte n’a pas été reçue du porteur.

## 1. Objet

Préparer une gouvernance G5 lisible et progressive, en distinguant :

- les opérations réalisables sur la branche de travail ;
- les installations locales de dépendances ;
- les modifications de code ;
- l’exécution des scripts et des tests ;
- les opérations nécessitant une validation humaine ;
- les actions interdites sans autorisation explicite.

## 2. État de départ

| Élément | État |
|---|---|
| Code applicatif | **Absent** |
| `package.json` et verrouillage de dépendances | **Absent** |
| Schéma SQL | **Absent** |
| Configuration de service | **Absente** |
| Scripts et tests | **Aucun** |
| Dépôt Git | Présent, branche de travail `arena/7f26b3c2-anbs-creart`, un commit initial |
| Corpus documentaire | Intact, 60 fichiers Markdown, 3 moodboards PNG |

Conséquence : G5 ne consiste pas à reprendre un existant. Elle consiste à
**amorcer le dépôt applicatif** à partir de zéro, en respectant les décisions
D-27 à D-31 et les points ouverts.

## 3. Opérations autorisées sur la branche de travail

*Proposition — soumise à autorisation.*

| Opération | Conditions proposées |
|---|---|
| Création de fichiers de code dans le workspace | Uniquement dans l’arborescence applicative ; ne pas toucher `Recherche documentaire/` |
| Modification de fichiers applicatifs | Revue du diff avant commit |
| Commits locaux | Un changement cohérent par commit, message explicite |
| Exécution de scripts locaux | Scripts versionnés dans le dépôt, comportement documenté |
| Builds locaux | Aucun artefact de build suivi par Git |
| Branches de fonctionnalité locales | Créées depuis la branche de travail, jamais depuis `main` |

## 4. Installations locales de dépendances

*Proposition — soumise à autorisation.*

| Règle | Détail |
|---|---|
| Périmètre | Dépendances d’exécution et de développement déclarées dans un manifeste versionné |
| Verrouillage | Fichier de verrouillage commité pour reproductibilité |
| Répertoire local | Dépendances installées localement, hors suivi Git |
| Comptes externes | **Aucun** compte externe requis pour installer |
| Traçabilité | Chaque dépendance ajoutée est justifiée par un besoin du MVP |
| Interdit | Installer une technologie non tracée ou non justifiée |
| Interdit | Installer une dépendance dont la licence ou le coût n’est pas vérifié |

> **Point de vigilance.** Le choix du bundler, du framework de test et de
> l’outil de lint n’est **pas tranché** dans le corpus. Ces choix doivent être
> arbitrés avant installation, et non déduits d’une popularité.

## 5. Modifications de code

*Proposition — soumise à autorisation.*

| Règle | Détail |
|---|---|
| Périmètre | Code applicatif uniquement |
| Corpus documentaire | **Non modifiable** — `Recherche documentaire/` reste intact |
| `docs/` | Modifiable si nécessaire, avec traçabilité |
| Revue | Diff relu avant commit ; aucune modification silencieuse de décision |
| Secrets | Aucun secret dans le code, les commits ou les fichiers suivis |
| Données | Données fictives uniquement dans le code et les tests |
| Accessibilité | Respect de la cible WCAG 2.2 AA dès l’écriture des composants |
| Convention CSS | Tailwind CSS pour les utilitaires, CSS pour les tokens globaux, l’accessibilité et les adaptations (D-43) |

## 6. Exécution des scripts et des tests

*Proposition — soumise à autorisation.*

| Type | Autorisé proposé | Conditions |
|---|---|---|
| Tests unitaires | Oui | Données fictives, exécution locale |
| Tests d’intégration | Oui | Environnement local ou émulé ; pas de service externe réel |
| Tests de composants | Oui | Exécution locale |
| Lint et formatage | Oui | Exécution locale |
| Build de vérification | Oui | Exécution locale |
| Tests bout en bout | **À définir** | Nécessite un environnement et des données autorisés |
| Tests visuels et responsive | **À définir** | Captures assainies, pas de donnée réelle |
| Tests d’accessibilité automatisés | **À définir** | Une revue automatisée ne suffit pas ; revue manuelle requise |
| Mesures de performance | **À définir** | Mesure de laboratoire datée ; terrain seulement si service autorisé |
| Tests de sécurité | **À définir** | Cas allow/deny ; pas de scan contre un service réel non autorisé |
| Tests de restauration | **Non** | Exige une autorisation explicite distincte |
| Tests contre WhatsApp Cloud API | **Non** | Exige compte, consentement et autorisation explicite |

> **Rappel.** Aucun test n’a été exécuté à ce jour. Les matrices de tests
> existantes sont des **scénarios futurs**, pas des résultats.

## 7. Opérations nécessitant une validation humaine

| Opération | Validateur | Pourquoi |
|---|---|---|
| Choisir le fournisseur d’hébergement final | Porteur | Q-606 ouvert ; coûts, quotas, propriété, portabilité |
| Créer un compte hébergeur, Supabase ou WhatsApp | Porteur / Vina | Engagement contractuel et coût |
| Configurer Cloud API | Vina / porteur | Q-607 : compte, numéro, consentement, jetons, webhooks |
| Écrire les règles métier manquantes | Vina | Q-101 à Q-115 : prix, catégories, variantes, annulation |
| Inventorier les actifs et leurs droits | Vina / porteur | Q-113, Q-304, Q-307 |
| Fixer le budget et le plafond | Porteur | Q-504 |
| Valider l’analyse juridique | Vina / conseil compétent | Q-505, avant production ou données réelles |
| Définir RPO/RTO et la restauration | Porteur / prestataire | Q-604 |
| Choisir la palette et la typographie finales | Vina / porteur | Q-303, Q-305, Q-402 |
| Fixer les budgets de performance | Vina / porteur | Q-601 |
| Choisir les outils d’observabilité | Porteur / prestataire | Q-605 |
| Ouvrir G5 | **Porteur** | Autorisation explicite et distincte |
| Fusionner vers `main` | Porteur | Intégration de niveau supérieur |
| Déployer | Porteur | Mise en production |

## 8. Actions interdites sans autorisation explicite

| Action | Raison |
|---|---|
| **Fusionner** une branche, notamment vers `main` | Intégration irréversible sans revue |
| **Déployer** sur un environnement partagé ou de production | Exposition publique et engagement |
| **Modifier la production** | Risque de rupture et de perte de données |
| **Manipuler des secrets** | Exposition de données sensibles |
| **Opérations destructrices** : suppression, réinitialisation, `force push`, suppression de branche | Perte irréversible |
| Créer des comptes externes | Engagement contractuel et coût |
| Intégrer WhatsApp réellement | Q-607 non résolu |
| Réaliser un export ou une restauration réelle | Q-604 non résolu |
| Modifier `Recherche documentaire/` | Archive de référence |
| Modifier `main` | Branche principale protégée |
| Créer `ARCHITECTURE_CIBLE.md` | Interdit sans validation humaine explicite |
| Introduire un paiement en ligne | Exclu par D-14, en aucun cas |
| Introduire un module de livraison automatisé | Hors périmètre MVP |
| Ajouter du multilingue ou du multi-devises | Hors périmètre (D-18/D-37) |
| Ajouter des remises ou un calcul de remise | Exclu par D-44 |
| Étendre le travail à P2-B13 | Exclu explicitement |

## 9. Prérequis avant ouverture de G5

### 9.1 Prérequis bloquants

| Référence | Prérequis | Responsable |
|---|---|---|
| PI3-F-01 | Confirmer que le dépôt applicatif part de zéro et fixer son périmètre initial | Porteur |
| Q-606 | Arbitrer le fournisseur d’hébergement final | Porteur |
| Q-607 | Documenter compte, consentement, jetons, webhooks, quotas et coûts Cloud API | Vina / porteur |
| Q-505 | Analyse juridique applicable avant production ou données réelles | Vina / conseil compétent |
| Q-604 | Périmètre complet des sauvegardes, RPO/RTO, test autorisé | Porteur / prestataire |
| Q-205 / Q-503 | Confirmer le mécanisme d’enregistrement de la demande côté serveur | Vina / porteur |

### 9.2 Prérequis pour une mise en production

| Référence | Prérequis | Responsable |
|---|---|---|
| Q-101 à Q-115 | Règles métier complètes | Vina |
| Q-113 / Q-304 / Q-307 | Actifs, droits, licences et consentements | Vina / porteur |
| Q-201 | Compte WhatsApp Business et responsable | Vina / porteur |
| Q-110 | Personnes administratrices et propriété des accès | Porteur / Vina |
| Q-301 à Q-305 | Positionnement, promesse, palette, typographie | Vina / porteur |
| Q-504 | Budget et plafond | Porteur |
| Q-601 | Budgets de performance | Vina / porteur |
| Q-605 | Observabilité et alertes | Porteur / prestataire |

### 9.3 Prérequis techniques à trancher avant la première installation

Ces choix ne sont **pas** documentés dans le corpus et ne doivent pas être
déduits d’une popularité :

- Bundler et outillage de build.
- Framework de test unitaire et d’intégration.
- Framework de test bout en bout, si retenu.
- Outil de lint et de formatage.
- Solution de gestion d’état et de récupération de données côté client.
- Outil de routage.
- Stratégie de gestion des variables d’environnement.
- Outil de migration de schéma.

Chacun fait l’objet d’une recommandation motivée, puis d’une validation
humaine avant installation.

## 10. Séquence d’ouverture proposée

La proposition est une ouverture **progressive**, et non un basculement
global.

| Étape | Contenu proposé | Autorisation requise |
|---|---|---|
| G5-a | Amorçage du dépôt : manifeste, outillage de base, structure applicative, lint et formatage | Porteur |
| G5-b | Socle frontend : routage, layout, design tokens, composants de base accessibles | Porteur |
| G5-c | Modèle de données et schéma, avec migrations versionnées | Porteur |
| G5-d | Authentification et administration, comptes de test fictifs | Porteur |
| G5-e | Catalogue, panier serveur, formulaire de personnalisation | Porteur |
| G5-f | Tests automatisés locaux et revue accessibilité | Porteur |
| G5-g | Intégration Cloud API | Porteur + Vina (Q-607 résolu) |
| G5-h | Sauvegardes, exports, restauration | Porteur (Q-604 résolu) |
| G5-i | Déploiement | Porteur (Q-606 résolu, Q-505 résolu) |

Chaque étape est validée avant la suivante. Aucune étape n’implique
automatiquement la suivante.

## 11. Recommandation

**Ne pas ouvrir G5 dans l’état actuel.**

Trois raisons :

1. **Le dépôt applicatif n’existe pas.** G5 part de zéro ; l’amorçage doit
   être autorisé explicitement, avec un périmètre initial défini.
2. **Les prérequis bloquants ne sont pas résolus.** Q-606, Q-607, Q-505,
   Q-604 et Q-205/Q-503 conditionnent des choix structurants.
3. **Les règles métier et les actifs ne sont pas disponibles.** Construire
   un catalogue sans catégories, prix, variantes ni médias validés reviendrait
   à inventer.

**Recommandation opérationnelle :**

1. Faire valider les livrables du Sprint 01 et la référence D-52/SRC-108.
2. Arbitrer Q-606, Q-607 et Q-505 avec les responsables concernés.
3. Obtenir les règles métier et les actifs de Vina.
4. Trancher les choix techniques non documentés (bundler, tests, lint).
5. Ouvrir ensuite G5-a uniquement, avec un périmètre d’amorçage explicite.

## 12. Ce que ce document ne fait pas

- Il n’ouvre pas G5.
- Il n’autorise aucune installation, aucun code, aucun test, aucun compte,
  aucune intégration, aucun export, aucune restauration, aucun déploiement.
- Il ne choisit aucun fournisseur.
- Il ne résout aucun point ouvert.
- Il ne remplace pas l’autorisation explicite du porteur.
