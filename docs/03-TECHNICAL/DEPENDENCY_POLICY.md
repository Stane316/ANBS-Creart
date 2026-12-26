# DEPENDENCY_POLICY — ANBS’ Créart

**Version :** 1.0 — phase B
**Date :** 26 décembre 2026 (UTC)
**Statut :** politique de gestion des dépendances ; **aucune dépendance installée** ; **G5 non autorisée**
**Prérequis :** [AGENT_PERMISSIONS.md](../00-PILOTAGE/AGENT_PERMISSIONS.md), [TECH_STACK_REFERENCE.md](../06-ECOSYSTEM/TECH_STACK_REFERENCE.md)

> **Portée.** Cette politique s’applique **après ouverture de G5**. Elle ne
> vaut pas autorisation d’installer. Aucune dépendance n’a été installée
> pendant la phase B.

## 1. Distinction impérative

Ces cinq opérations sont **distinctes** et ne s’impliquent pas mutuellement.

| Opération | Nature | Autorisation requise |
|---|---|---|
| **Installation locale d’une dépendance** | Technique, réversible, dans `node_modules` local | Niveau 1 — après G5 |
| **Utilisation d’un service externe** | Dépendance d’exploitation, données transmises | Niveau 2 — validation humaine |
| **Création d’un compte** | Engagement contractuel, propriété | Niveau 3 — autorisation explicite |
| **Activation d’une intégration réelle** | Exposition, données réelles | Niveau 3 — autorisation explicite |
| **Souscription ou facturation** | Engagement financier | Niveau 3 — autorisation explicite |

> **Règle.** L’autorisation d’installer des dépendances **ne vaut pas**
> autorisation d’effectuer les quatre autres opérations.

## 2. Procédure d’ajout d’une dépendance

Dix étapes, applicables à chaque ajout.

| # | Étape | Preuve attendue |
|---|---|---|
| 1 | Identifier le besoin fonctionnel | La User Story et le critère d’acceptation concernés |
| 2 | Vérifier si le projet possède déjà une solution | Recherche dans le code et les dépendances existantes |
| 3 | Vérifier la compatibilité avec le stack | Compatibilité avec D-27 à D-31 ; pas de contradiction avec une exclusion |
| 4 | Vérifier la maintenance et la réputation du paquet | Dernière publication, fréquence des versions, statut du dépôt |
| 5 | Examiner la licence et les risques de sécurité connus | Licence compatible ; absence de vulnérabilité critique connue |
| 6 | Évaluer le coût et le poids lorsque pertinent | Poids ajouté, coût récurrent éventuel, impact performance |
| 7 | Installer la dépendance sur la branche de travail | Commande tracée, branche de travail uniquement |
| 8 | Mettre à jour les fichiers de configuration et de verrouillage | Manifeste et lockfile commités ensemble |
| 9 | Exécuter les vérifications pertinentes | Lint, tests, build |
| 10 | Justifier brièvement son ajout dans le compte rendu de la User Story | Une à trois lignes : besoin, alternative écartée, coût |

## 3. Critères d’acceptation

Une dépendance est acceptée si **toutes** les conditions suivantes sont vraies :

- [ ] Elle répond à un besoin fonctionnel identifié de la User Story.
- [ ] Aucune solution existante dans le projet ne couvre le besoin.
- [ ] Elle est compatible avec les décisions D-27 à D-31.
- [ ] Elle ne contredit aucune exclusion actée (D-14 paiement en ligne, D-28 Shopify/WordPress).
- [ ] Sa licence est compatible avec un usage commercial.
- [ ] Elle est maintenue (publication récente, dépôt actif).
- [ ] Elle n’introduit pas de vulnérabilité critique connue.
- [ ] Son poids et son coût sont acceptables pour le MVP.
- [ ] Elle est installée sur la branche de travail, avec lockfile.

**Un seul critère non satisfait bloque l’ajout** jusqu’à arbitrage.

## 4. Dépendances déjà décidées

Ces choix sont **actés** (D-27 à D-31). Leur installation reste soumise à G5.

| Domaine | Choix | Référence |
|---|---|---|
| Frontend | React + TypeScript | D-29 |
| Styling | Tailwind CSS + CSS | D-29, D-43 |
| Base et persistance | Supabase + PostgreSQL | D-27 |
| Intégration | WhatsApp Cloud API | D-30 |
| Hébergement | Netlify/Vercel (benchmark), Cloudflare (comparateur) | D-31, D-41 — **final ouvert Q-606** |

## 5. Choix non tranchés — à arbitrer avant installation

Ces éléments ne sont **ni décidés ni documentés**. Ils ne doivent pas être
choisis par défaut ni par popularité.

| Choix | Pourquoi arbitrer | Niveau |
|---|---|---|
| Bundler et outillage de build | Conditionne l’installation et la performance | 2 |
| Gestionnaire de paquets | `npm` et `yarn` disponibles ; `pnpm` absent | 1 (choix réversible) |
| Framework de test unitaire et d’intégration | Conditionne la stratégie de validation | 2 |
| Framework de test bout en bout | Conditionne les parcours critiques | 2 |
| Lint et formatage | Conditionne la qualité du code | 1 |
| Gestion d’état et récupération de données | Conditionne le panier serveur | 2 |
| Routage | Conditionne l’arborescence et le SEO | 2 |
| Gestion des variables d’environnement | Conditionne les secrets et la configuration | 2 |
| Outil de migration de schéma | Conditionne la maintenabilité et la restauration | 2 |

## 6. Capacités réseau vérifiées

Mesurées pendant la phase B. Détail dans [PHASE_B_REPORT.md](../00-PILOTAGE/PHASE_B_REPORT.md).

| Ressource | État | Effet |
|---|---|---|
| `registry.npmjs.org` | **Joignable** — HTTP 200, `npm ping` PONG 243 ms, `npm view` fonctionnel | Installation npm possible |
| `pypi.org` | **Joignable** — HTTP 200, `pip index` fonctionnel | Installation pip possible |
| `files.pythonhosted.org` | **Joignable** — téléchargement réel vérifié (2,1 Mo) | Installation pip possible |
| `github.com`, `api.github.com`, `codeload.github.com` | **Joignables** | Récupération de dépôts et lecture via API |
| `raw.githubusercontent.com` | **Non joignable** | Lecture de fichiers via `api.github.com` avec suivi des redirections |
| Sites de documentation (react.dev, supabase.com/docs, MDN, w3.org, tailwindcss.com, web.dev) | **Non joignables** | Documentation limitée aux dépôts GitHub et aux métadonnées des registres |

> **Conséquence.** L’étape 4 (maintenance et réputation) et l’étape 5
> (licence) peuvent être vérifiées via `npm view <paquet> license
> repository.url time.modified` et via l’API GitHub. Elles ne peuvent pas
> être vérifiées sur les sites officiels.

## 7. Outillage disponible

| Outil | Version vérifiée | Disponibilité |
|---|---|---|
| Node.js | v22.22.3 | Disponible |
| npm | 10.9.8 | Disponible |
| yarn | 1.22.22 | Disponible |
| pnpm | — | **Absent** |
| Python | 3.11.2 | Disponible |
| pip | 23.0.1 | Disponible |
| gcc | 12.2.0 | Disponible |
| make | 4.3 | Disponible |
| git | 2.39.5 | Disponible |

## 8. Règles de verrouillage

- Le lockfile est **commité** avec le manifeste.
- Une mise à jour de lockfile sans changement de manifeste est **signalée**, pas silencieuse.
- Aucune dépendance n’est installée hors manifeste.
- Aucune dépendance n’est installée globalement sur la machine.
- Les répertoires de dépendances installées sont **exclus du suivi Git**.

## 9. Ce que ce document ne fait pas

- Il n’autorise aucune installation.
- Il ne choisit aucun gestionnaire de paquets ni aucun outil non tranché.
- Il ne vaut pas autorisation de créer un compte, d’activer une intégration ou de souscrire un service.
