# Journal d’implémentation — phase D

**Version 1.1 — erratum de la phase E**
**Date initiale :** 26 décembre 2026
**Branche** : `arena/7f26b3c2-anbs-creart`
**Périmètre** : une seule User Story livrée

> **Erratum (phase E).** Ce document désigne la story livrée sous l’identifiant
> **P2-B04**. Le backlog de référence
> (`Recherche documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md` §6)
> attribue en réalité :
>
> - **P2-B04** = « Panier serveur et persistance » ;
> - **P2-B05** = « Formulaire de personnalisation ».
>
> Le formulaire livré correspond donc à **P2-B05**, et non à P2-B04. Le
> contenu fonctionnel décrit ici est exact ; seul l’identifiant était erroné.
> Les commentaires du code et le message de commit ont été corrigés pendant
> la phase E. Voir
> [`PHASE_E_IMPLEMENTATION_REVIEW.md`](PHASE_E_IMPLEMENTATION_REVIEW.md) §2.3.

---

## 1. Sélection de la User Story

### 1.1 Constat de départ

La phase C a établi que **aucune des User Stories P2-B01 à P2-B13 n’était techniquement exploitable** : le dépôt ne contenait aucun code applicatif, aucune configuration et aucune dépendance.

L’examen du backlog montre que les stories P2-B01, P2-B03 à P2-B13 dépendent toutes de règles métier, d’actifs ou de services non disponibles :

| Story | Bloquant principal |
|---|---|
| P2-B01 Catalogue | Q-101 à Q-104 (catégories, prix, disponibilité, actifs) |
| P2-B03 Personnalisation | Q-107 (validation des champs), Q-108 (lots publiés) |
| P2-B05 Panier | P2-B01, P2-B04, Q-107 |
| P2-B06 à P2-B13 | P2-B05 et décisions non arbitrées |

### 1.2 Story retenue : P2-B04 « Formulaire de demande »

**Justification de la sélection** — cette story est la seule dont le comportement est **entièrement spécifié dans le dépôt**, sans règle métier inventée :

- `08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md` §2 énumère les champs proposés et leur caractère obligatoire ou facultatif ;
- §3 fixe le parcours du lot et du formulaire en huit étapes ;
- §5 décrit les états à afficher ;
- §7 liste les critères d’accessibilité à satisfaire.

**Ce qui distingue P2-B04 de P2-B03** : P2-B03 porte sur la personnalisation en tant que parcours, tandis que P2-B04 porte sur le **formulaire de demande** — c’est-à-dire la préparation locale d’un message, sans enregistrement serveur. C’est précisément la partie qui ne dépend ni de Q-205 ni de Q-503.

### 1.3 Périmètre explicitement exclu

Aucun élément suivant n’a été implémenté, faute de règles métier validées :

- catalogue, fiches créations, lots réellement publiés ;
- panier, commande, remise, calcul de prix ;
- paiement, livraison, multilingue, multi-devises ;
- authentification, administration, sauvegarde ;
- enregistrement serveur de la demande (Q-205 / Q-503) ;
- intégration WhatsApp Cloud API (Q-607).

---

## 2. Plan d’implémentation

| # | Tâche | Statut |
|---|---|---|
| 1 | Amorçage du projet : manifeste, TypeScript, ESLint, Vite, Tailwind | Livré |
| 2 | Vérification de la compatibilité des dépendances avant installation | Livré |
| 3 | Moteur de personnalisation (module pur, testable sans navigateur) | Livré |
| 4 | Interface du formulaire et récapitulatif | Livré |
| 5 | Routage des pages réellement disponibles | Livré |
| 6 | Tests automatisés du moteur | Livré — 17 tests |
| 7 | Chaîne de vérification complète | Livré |
| 8 | Documentation de la livraison | Livré |

### Stratégie de validation

Le moteur de personnalisation est volontairement **pur** : aucune dépendance React, aucune écriture, aucune lecture du DOM. Cela permet de le tester avec le runner Node natif, sans navigateur — indispensable dans un environnement qui n’en fournit aucun.

Les critères d’acceptation de P2-B04 ont été traduits en tests automatisés, puis vérifiés un par un dans la section 5.

### Risques identifiés et traitement

| Risque | Traitement |
|---|---|
| Inventer des règles métier (limites de caractères, champs obligatoires) | Aucune limite ajoutée ; seuls les champs marqués obligatoires par l’étude le sont |
| Présenter des lots de démonstration comme réels | Contenu marqué `illustrative: true` et mention explicite dans l’interface |
| Exposer un numéro WhatsApp réel | Variable d’environnement vide par défaut ; lien désactivé en son absence |
| Afficher un prix ou une quantité | Aucun champ, aucun calcul, aucun affichage |
| Construire des pages mortes | Seules les routes fonctionnelles existent ; page 404 explicite |

---

## 3. Socle technique mis en place

### 3.1 Choix techniques et justification

| Choix | Décision | Justification |
|---|---|---|
| Bundler | Vite 8.4.6 | Cohérent avec D-29 ; compatible Node 22.22.3 |
| Framework de tests | `node:test` natif | Zéro dépendance ajoutée ; exécutable sans navigateur |
| Lint | ESLint 10 + typescript-eslint 8 | Standard de l’écosystème TypeScript |
| CSS | Tailwind CSS 4 + CSS global | D-43 |
| Routage | react-router-dom 7 | Routage côté client, sans dépendance serveur |
| Gestionnaire de paquets | npm | Seul outil disponible et vérifié |

**Conflit de compatibilité détecté et résolu** : la version 7.1.2 de TypeScript n’est pas compatible avec `typescript-eslint` (plage `<6.1.0`). npm a résolu TypeScript 6.0.3 et `@vitejs/plugin-react` 5.2.0, dont les dépendances de pairs sont toutes satisfaites.

### 3.2 Arborescence créée

```
package.json                    Manifeste et scripts de vérification
tsconfig.json                   Références de projet
tsconfig.app.json               Configuration de l’application
tsconfig.node.json              Configuration des outils
vite.config.ts                  Bundler et serveur de développement
eslint.config.js                Règles de lint
index.html                      Point d’entrée HTML
src/
  main.tsx                      Montage de l’application
  vite-env.d.ts                 Types d’environnement
  app/routes.tsx                Déclaration des routes
  app/paths.ts                  Chemins centralisés
  domain/personalization.ts     Moteur de personnalisation (pur)
  domain/catalog.ts             Lots de démonstration
  components/layout/Layout.tsx  Structure des pages
  components/personalization/PersonalizationForm.tsx
  pages/HomePage.tsx
  pages/PersonalizationPage.tsx
  pages/NotFoundPage.tsx
  styles/index.css              Tokens, accessibilité, mouvement réduit
tests/personalization.test.ts   Tests du moteur
.env.example                    Variables documentées, sans valeur
```

---

## 4. Vérifications exécutées

Toutes les commandes ont été exécutées dans le dépôt.

| Vérification | Commande | Résultat |
|---|---|---|
| Vérification de types | `npm run typecheck` | **Réussie** — 0 erreur |
| Lint | `npm run lint` | **Réussie** — 0 avertissement, 0 erreur |
| Tests | `npm test` | **17 réussis, 0 échoué** |
| Build de production | `npm run build` | **Réussie** — 30 modules, 318,87 kB JS |
| Chaîne complète | `npm run verify` | **Réussie** |
| Installation | `npm install` | **Réussie** — 191 paquets, **0 vulnérabilité** |
| Serveur de développement | `npm run dev` | **Réussie** — HTTP 200 sur `/`, `/personnalisation`, `/src/main.tsx` |

### Défauts détectés et corrigés pendant la phase

| Défaut | Correction |
|---|---|
| Balises JSX mal fermées dans `Layout.tsx` (5 erreurs de compilation) | Structure corrigée |
| `import.meta.env` non typé | `vite-env.d.ts` créé |
| Import CSS refusé par `noUncheckedSideEffectImports` | Déclaration de module `*.css` |
| Serveur rejetant l’hôte de prévisualisation (HTTP 403) | `allowedHosts: true` |
| Limite de 40 caractères inventée sur l’inscription | Retirée — l’étude n’en fixe aucune |

---

## 5. Critères d’acceptation de P2-B04

| # | Critère | Statut | Vérification |
|---|---|---|---|
| 1 | La page affiche un formulaire complet | **Satisfait** | 7 champs + sélecteur de lot |
| 2 | Les champs obligatoires sont identifiés | **Satisfait** | Couleur et type marqués obligatoires |
| 3 | Un champ obligatoire vide est signalé, jamais masqué | **Satisfait** | Message d’erreur associé + `aria-invalid` |
| 4 | Les champs facultatifs vides n’apparaissent pas comme des valeurs | **Satisfait** | « Non précisé », « Aucune inscription indiquée » |
| 5 | Une demande valide produit un message lisible | **Satisfait** | Récapitulatif structuré |
| 6 | Le destinataire n’est pas codé en dur | **Satisfait** | Variable d’environnement ; lien désactivé si absente |
| 7 | Aucun prix, quantité ou frais n’est présenté | **Satisfait** | Test automatisé |
| 8 | Le parcours s’effectue au clavier | **Partiellement vérifié** | Structure sémantique et focus visible ; test manuel requis |
| 9 | Le texte reste lisible à 200 % de zoom | **Non vérifié** | Nécessite un navigateur |
| 10 | La page est utilisable sur mobile | **Non vérifié** | Nécessite un navigateur |
| 11 | Aucune donnée n’est transmise sans accord | **Satisfait** | Aucun appel réseau ; saisie non persistée |
| 12 | Aucun secret n’est exposé côté client | **Satisfait** | Aucun secret ; seule une destination publique est lue |

### Ce qui reste à vérifier manuellement

Les critères 8, 9 et 10 ne peuvent pas être vérifiés dans cet environnement : **aucun navigateur n’y est disponible**. Ils sont déclarés non vérifiés plutôt que présentés comme réussis.

---

## 6. Décisions ouvertes

Aucune nouvelle décision produit n’a été prise. Les points suivants restent ouverts et ne sont pas tranchés par cette livraison :

| Référence | Sujet | Impact sur cette livraison |
|---|---|---|
| Q-101 | Palette, typographie, actifs | La palette implémentée est une **proposition de mise en œuvre**, à valider |
| Q-107 | Validation des champs du formulaire | Les champs sont portés tels quels ; leur validation reste due |
| Q-108 | Lots réellement publiés | Les lots affichés sont marqués comme non réels |
| Q-607 | Configuration WhatsApp Cloud API | Le lien reste désactivé tant que la destination n’est pas fournie |
| Q-205 / Q-503 | Enregistrement serveur de la demande | Aucune saisie n’est enregistrée |

---

## 7. Suites recommandées

1. **Valider Q-107** avec Vina : les champs proposés et leur caractère obligatoire.
2. **Fournir les lots réels** (Q-108) pour remplacer le contenu de démonstration.
3. **Confirmer la destination** (Q-607) pour activer l’ouverture de WhatsApp.
4. **Vérifier les critères 8 à 10** dans un navigateur réel.
5. **Arbitrer le modèle de données et le backend** avant toute story dépendante (P2-B05 et suivantes).

---

*Document produit dans le cadre de la phase D. Aucune Pull Request n’a été créée.*
