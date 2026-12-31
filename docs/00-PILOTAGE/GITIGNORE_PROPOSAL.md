# GITIGNORE_PROPOSAL — justification de la correction

**Version :** 1.0 — phase C
**Date :** 26 décembre 2026 (UTC)
**Statut :** correction de configuration autonome ; **G5 non autorisée**

## 1. Problème constaté

Le dépôt ne contient **aucun `.gitignore`** ni `.gitattributes`.

Preuve :

```text
$ ls -a | grep -E '^\.git(ignore|attributes)$'
(aucun résultat)
```

## 2. Pourquoi c'est un problème

Lors de l'amorçage technique (G5-a), l'installation de dépendances créera un
répertoire `node_modules/` pouvant atteindre plusieurs centaines de
mégaoctets et des dizaines de milliers de fichiers.

Sans `.gitignore`, ces fichiers seraient suivis par Git par défaut. Les
conséquences :

- pollution de l'historique et du dépôt ;
- impossibilité pratique de revoir les diffs ;
- risque de committer des artefacts de construction ;
- risque de committer un fichier `.env` contenant des secrets.

## 3. Correction appliquée

Création d'un `.gitignore` à la racine du dépôt, limité aux entrées
standard et non ambiguës.

## 4. Ce que cette correction ne fait pas

- Elle ne choisit aucun gestionnaire de paquets.
- Elle ne choisit aucun bundler, framework de test ou outil de lint.
- Elle ne crée aucun manifeste de dépendances.
- Elle n'installe aucune dépendance.
- Elle n'implémente aucune fonctionnalité.

C'est une correction d'hygiène de dépôt, réversible et sans incidence sur
les choix techniques.

## 5. Vérification

Voir la section « Corrections réalisées » du rapport de phase C.
