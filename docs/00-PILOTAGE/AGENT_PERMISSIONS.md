# AGENT_PERMISSIONS — ANBS’ Créart

**Version :** 1.0 — phase B
**Date :** 26 décembre 2026 (UTC)
**Statut :** matrice de permissions proposée ; **G5 non autorisée** ; aucune implémentation
**Prérequis :** [DEVELOPMENT_GOVERNANCE.md](DEVELOPMENT_GOVERNANCE.md)

> **Portée.** Cette matrice décrit ce que l’agent **pourrait** faire une fois
> G5 ouverte. Elle n’ouvre rien. Tant que G5 n’est pas autorisée, **seul le
> niveau 0 (documentation) s’applique**.

## 1. Niveau 0 — État actuel, sans G5

| Autorisé | Interdit |
|---|---|
| Lire et analyser les documents et le code existant | Écrire du code applicatif |
| Produire, corriger et organiser la documentation | Installer des dépendances |
| Contrôler la cohérence documentaire | Créer un schéma SQL ou une migration |
| Formuler des recommandations avec leurs réserves | Exécuter des tests applicatifs |
| Vérifier les capacités de l’environnement | Créer des comptes ou configurer des services |
| Produire des commits sur la branche de travail **uniquement pour de la documentation** | Fusionner, déployer, modifier `main` |

## 2. Niveau 1 — Actions autonomes sur la branche de travail

*S’applique **après ouverture de G5**. Limitées à l’environnement de travail autorisé.*

| # | Action | Conditions |
|---|---|---|
| 1.1 | Lire et analyser le code | Aucune |
| 1.2 | Créer, modifier et supprimer des fichiers sur la branche de travail | Ne pas toucher `Recherche documentaire/` ; ne pas toucher `main` |
| 1.3 | Développer des composants et fonctionnalités | Dans le périmètre de la User Story en cours |
| 1.4 | Refactoriser le code | Dans le périmètre de la User Story ; comportement préservé |
| 1.5 | Installer des dépendances nécessaires au projet | Selon [DEPENDENCY_POLICY.md](../03-TECHNICAL/DEPENDENCY_POLICY.md) |
| 1.6 | Actualiser les fichiers de configuration et les lockfiles | Configurations locales uniquement ; aucun secret |
| 1.7 | Exécuter les scripts de développement | Scripts versionnés dans le dépôt |
| 1.8 | Exécuter les tests, le lint et les builds | Données fictives ; exécution locale |
| 1.9 | Corriger les erreurs | Correction dans le périmètre de la User Story |
| 1.10 | Consulter des documentations officielles et ressources open source | **Limité par l’accès réseau vérifié** — voir §5 |
| 1.11 | Produire des commits sur la branche de travail | Configuration Git présente et vérifiée ; jamais sur `main` |

## 3. Niveau 2 — Actions conditionnelles

*Nécessitent une analyse préalable et, selon l’impact, une validation humaine. L’agent propose une solution, expose brièvement ses conséquences et précise si une validation est requise.*

| # | Opération | Analyse attendue | Validation humaine |
|---|---|---|---|
| 2.1 | Dépendance lourde ou sensible | Poids, maintenance, licence, surface d’attaque | Si poids > seuil convenu ou licence non standard |
| 2.2 | Changement important de stack | Impact sur D-27 à D-31, coût, portabilité | **Oui** — contredit une décision actée |
| 2.3 | Modification du modèle de données | Impact sur les données existantes, migration, restauration | **Oui** |
| 2.4 | Migration de schéma | Réversibilité, sauvegarde préalable, temps d’arrêt | **Oui** |
| 2.5 | Changement d’authentification ou d’autorisations | Matrice des rôles, régression de sécurité | **Oui** |
| 2.6 | Nouveau service externe | Coût, données transmises, sortie de service | **Oui** |
| 2.7 | Stockage de médias et données personnelles | Minimisation, consentement, conservation, accès | **Oui** |
| 2.8 | Configuration globale | Portée, réversibilité, impact sur les environnements | Si impact non trivial |
| 2.9 | Service payant | Coût, engagement, plafond | **Oui** — et engagement financier |
| 2.10 | Modification à impact important sur l’existant | Régression, couverture de tests | Si impact majeur |

### Règle de proportionnalité

**Ne pas demander de validation pour chaque détail technique réversible.**
Un renommage de variable, une extraction de composant, une correction de
lint ou un ajustement de style dans le périmètre de la User Story relèvent
du niveau 1.

Le niveau 2 s’applique lorsque l’opération engage une décision structurante,
une donnée, un coût ou une sécurité.

## 4. Niveau 3 — Actions soumises à une autorisation humaine explicite

**Interdites sans autorisation explicite, dans tous les cas.**

| # | Action | Raison |
|---|---|---|
| 3.1 | Fusion sur une branche protégée (`main`) | Intégration irréversible sans revue |
| 3.2 | Déploiement | Exposition publique et engagement |
| 3.3 | Modification de production | Risque de rupture et de perte de données |
| 3.4 | Utilisation ou modification de secrets réels | Exposition de données sensibles |
| 3.5 | Opérations destructrices sur les données | Perte irréversible |
| 3.6 | Activation de services commerciaux réels | Engagement contractuel |
| 3.7 | Paiements et engagements financiers | Engagement financier |
| 3.8 | Publication de contenus au nom d’ANBS’ Créart | Responsabilité éditoriale et juridique |
| 3.9 | Modification des permissions globales ou de la configuration de sécurité du compte | Risque de compromission |
| 3.10 | Création de comptes externes | Engagement et propriété |
| 3.11 | Intégration WhatsApp réelle | Q-607 non résolu |
| 3.12 | Export ou restauration réelle | Q-604 non résolu |
| 3.13 | Réécriture d’historique Git (`force push`, amendement publié) | Perte de traçabilité |
| 3.14 | Suppression de branche | Perte de travail |
| 3.15 | Création de `ARCHITECTURE_CIBLE.md` | Interdit sans validation humaine explicite |

## 5. Limites vérifiées affectant les permissions

Ces limites sont **mesurées**, pas supposées. Détail dans
[PHASE_B_REPORT.md](PHASE_B_REPORT.md).

| Limite | Effet sur les permissions |
|---|---|
| Sites de documentation externes **non joignables** (react.dev, supabase.com/docs, MDN, w3.org, tailwindcss.com, web.dev) | L’action 1.10 est **réduite** : seule la lecture via `api.github.com` et les métadonnées des registres npm/PyPI est possible |
| `raw.githubusercontent.com` **non joignable** | Lecture de fichiers GitHub uniquement via `api.github.com` avec suivi des redirections |
| Branche de travail **absente du remote** | Le premier `git push` **crée** une branche distante — opération à signaler, pas à supposer |
| `GH_TOKEN` et `GITHUB_TOKEN` présents dans l’environnement | Secrets accessibles à l’agent : ne jamais les afficher, les journaliser ou les committer |
| Aucun code applicatif dans le dépôt | Les actions 1.3, 1.4, 1.8, 1.9 n’ont **aucun objet** avant l’amorçage |

## 6. Arbre de décision rapide

```text
L'opération touche-t-elle à main, à la production, à un secret,
à une donnée réelle, à un paiement ou à une publication ?
  OUI → Niveau 3 : autorisation explicite requise
  NON ↓

L'opération engage-t-elle une décision structurante, un schéma,
une autorisation, un service externe, un coût ou des données personnelles ?
  OUI → Niveau 2 : analyse + validation selon l'impact
  NON ↓

L'opération est-elle réversible et dans le périmètre de la User Story ?
  OUI → Niveau 1 : autonome
  NON → Niveau 2
```

## 7. Ce que ce document ne fait pas

- Il n’ouvre pas G5.
- Il n’autorise aucune opération de niveau 1, 2 ou 3.
- Il ne remplace pas l’autorisation explicite du porteur.
