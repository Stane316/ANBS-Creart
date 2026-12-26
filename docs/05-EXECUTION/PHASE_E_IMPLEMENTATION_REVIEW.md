# Revue de la première implémentation — phase E

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit de référence :** `3a7e7e4` (phase D)
**Périmètre :** une User Story — formulaire de personnalisation
**Prérequis :** [PHASE_D_IMPLEMENTATION_LOG.md](PHASE_D_IMPLEMENTATION_LOG.md), [TEST_AND_ISSUE_REGISTER.md](../04-QUALITY/TEST_AND_ISSUE_REGISTER.md)

> **Règle de la phase E.** Chaque conclusion importante est appuyée par un
> élément vérifiable : commande exécutée, test passé, fichier lu, constat
> mesuré. Les vérifications impossibles dans l’environnement sont déclarées
> comme telles, jamais présentées comme réussies.

---

## 1. Contexte de la revue

La phase D a produit la première implémentation applicative du dépôt : un
socle technique (Vite, TypeScript, React, Tailwind CSS, ESLint, tests) et une
User Story fonctionnelle — le formulaire de demande de personnalisation.

La phase E examine cette réalisation sous sept angles : conformité
fonctionnelle, critères d’acceptation, qualité du code, fiabilité des tests,
absence de régressions, qualité UX/UI, et pertinence du workflow.

**Ce qui a été fait concrètement pendant cette phase :**

| Action | Résultat |
|---|---|
| Relecture du backlog et des spécifications | Anomalie d’identification détectée (§2.3) |
| Examen du code source | Deux anomalies majeures et deux mineures détectées (§7) |
| Correction des anomalies autorisées | Quatre corrections appliquées (§7.1) |
| Ajout de tests de composants | 19 tests réussis (§5.3) |
| Relance de la chaîne complète | 36 tests réussis, build réussi (§5) |
| Vérification des documents opérationnels | Cohérence confirmée, erratum ajouté |

---

## 2. User Story examinée

### 2.1 Identification

| Champ | Valeur |
|---|---|
| **Identifiant réel** | **P2-B05** |
| **Titre** | Formulaire de personnalisation |
| **Priorité** | Sprint 01 (4 au 8 janvier 2027) — métier, catalogue, médias et UX |
| **Statut documentaire** | Cadre validé (D-36) ; détails à spécifier |
| **Objectif fonctionnel** | Permettre à une personne de préparer une demande de personnalisation : choisir une couleur, un type, éventuellement un lot, et obtenir un message prêt à copier ou à ouvrir dans WhatsApp |
| **Valeur utilisateur** | Transformer une intention vague (« je voudrais quelque chose de personnalisé ») en demande structurée et transmissible, sans compte, sans paiement, sans engagement |

### 2.2 Critères d’acceptation initiaux

Les critères proviennent de `08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md` (§2 champs, §3 parcours, §5 états, §7 accessibilité) et du cadre D-36 (formulaire minimal, références facultatives, photo jamais obligatoire).

### 2.3 Anomalie d’identification — corrigée

**Constat.** La phase D a livré le formulaire sous l’identifiant **P2-B04**. Or le backlog de référence attribue :

- **P2-B04** = « Panier serveur et persistance » ;
- **P2-B05** = « Formulaire de personnalisation ».

Le contenu fonctionnel livré correspond à **P2-B05**. L’identifiant était erroné, pas le code.

**Correction appliquée.**

| Élément | Avant | Après |
|---|---|---|
| `src/domain/personalization.ts` (en-tête) | `P2-B02 / D-14` | `P2-B05 / D-36` |
| `src/domain/personalization.ts` (commentaire WhatsApp) | `P2-B04 / Q-607` | `P2-B05 / Q-607` |
| `src/domain/catalog.ts` (en-tête) | `P2-B02, §3` | `P2-B05, §3` |
| `tests/personalization.test.ts` (en-tête) | `P2-B02` | `P2-B05` |
| Rapport de phase D | — | Erratum ajouté en tête |

**Conséquence.** Le commit `3a7e7e4` porte toujours l’ancien identifiant dans son message (l’historique Git n’est pas réécrit). C’est acceptable : l’erratum documentaire suffit, et réécrire l’historique serait une opération destructive non justifiée.

---

## 3. Résultat fonctionnel

### 3.1 Ce qui fonctionne

| Fonctionnalité | État | Preuve |
|---|---|---|
| Affichage du formulaire (7 champs + lot) | **Réalisée** | C-01 |
| Identification des champs obligatoires | **Réalisée** | C-02 |
| Validation à la soumission | **Réalisée** | C-05, C-06, C-07 |
| Récapitulatif structuré | **Réalisée** | C-08, C-11, C-12, C-13 |
| Message prêt à copier | **Réalisée** | C-08, C-09, C-10 |
| Mise à jour après modification | **Réalisée** | C-15 |
| Copie avec confirmation | **Réalisée** (corrigée en phase E) | C-17, C-18, C-19 |
| Repli sans destination WhatsApp | **Réalisée** | C-16, U-14 |
| Absence de prix / quantité | **Réalisée** | U-11, C-14 |

### 3.2 Ce qui est partiellement réalisé

| Fonctionnalité | État | Observation |
|---|---|---|
| Parcours clavier | **Partiellement vérifié** | Structure sémantique conforme (labels, `aria-invalid`, `aria-describedby`, `aria-live`, skip-link, focus visible). Ordre de tabulation et comportement réel du focus non vérifiés sans navigateur. |

### 3.3 Ce qui n’est pas réalisé

| Fonctionnalité | Raison |
|---|---|
| Enregistrement serveur de la demande | Q-205 / Q-503 ouverts ; aucun backend |
| Lien WhatsApp actif | Q-607 ouvert ; destination non fournie |
| Photo de référence | D-36 : jamais obligatoire ; traitement à spécifier |
| Lots réels | Q-108 ouvert ; contenu de démonstration uniquement |

### 3.4 Écarts entre spécifications et comportement

| Écart | Gravité | Traitement |
|---|---|---|
| Identifiant de story erroné | Majeure (documentaire) | Corrigé (§2.3) |
| `maxLength` inventés sur quatre champs | Majeure (règle métier) | Corrigé (§7.1, A-02) |
| Aucun retour de copie | Mineure (UX) | Corrigé (§7.1, A-03) |
| Polices déclarées mais non chargées | Mineure (visuel) | Documentée (R-01), non corrigée |
| Promesse d’ouverture WhatsApp sur la page d’accueil | Mineure (UX) | Documentée (R-02), non corrigée |

---

## 4. État des critères d’acceptation

| # | Critère | Résultat | Preuve | Observation |
|---|---|---|---|---|
| 1 | La page affiche un formulaire complet | **Satisfait** | C-01 | 7 champs + sélecteur de lot |
| 2 | Les champs obligatoires sont identifiés | **Satisfait** | C-02 | Exactement 2 mentions « obligatoire », 6 « facultatif » |
| 3 | Un champ obligatoire vide est signalé, jamais masqué | **Satisfait** | C-05, C-07 | Message d’erreur + `aria-invalid` + `aria-describedby` |
| 4 | Les champs facultatifs vides n’apparaissent pas comme des valeurs | **Satisfait** | C-12, U-08 | « Non précisé », « Aucune inscription indiquée » |
| 5 | Une demande valide produit un message lisible | **Satisfait** | C-08, C-11 | Libellés affichés, pas les identifiants |
| 6 | Le destinataire n’est pas codé en dur | **Satisfait** | C-16, U-14, U-15, U-16, U-17 | Variable d’environnement ; lien désactivé si absente |
| 7 | Aucun prix, quantité ou frais n’est présenté | **Satisfait** | U-11, C-14 | Test automatisé sur le message |
| 8 | Le parcours s’effectue au clavier | **Partiellement vérifié** | C-07 (structure) | Ordre de tabulation et focus réel non vérifiés sans navigateur |
| 9 | Le texte reste lisible à 200 % de zoom | **Non vérifié** | — | Nécessite un navigateur |
| 10 | La page est utilisable sur mobile | **Non vérifié** | — | Nécessite un navigateur |
| 11 | Aucune donnée n’est transmise sans accord | **Satisfait** | Revue de code | Aucun appel réseau ; saisie non persistée |
| 12 | Aucun secret n’est exposé côté client | **Satisfait** | Revue de code + `.env.example` | Aucun secret ; seule une destination publique est lue |

### Conclusion sur les critères

**9 critères satisfaits avec preuve, 1 partiellement vérifié, 2 non vérifiés.**

La User Story peut être considérée comme **terminée sur le plan fonctionnel**, sous réserve des vérifications visuelles et clavier qui nécessitent un navigateur. Elle n’est **pas** déclarée conforme WCAG 2.2 AA : cette conformité exige une évaluation automatisée **et** manuelle, aucune des deux n’ayant pu être réalisée.

---

## 5. Résultats des tests

### 5.1 Synthèse

| Catégorie | Réussis | Échoués | Non exécutés |
|---|---:|---:|---:|
| Vérifications statiques (typecheck, lint) | 2 | 0 | 0 |
| Tests unitaires du moteur (`node:test`) | 17 | 0 | 0 |
| Tests de composants (`vitest` + `jsdom`) | 19 | 0 | 0 |
| Build et compilation | 2 | 0 | 0 |
| Installation et audit | 3 | 0 | 0 |
| Serveur de développement | 4 | 0 | 0 |
| **Total exécuté** | **47** | **0** | — |
| Tests visuels, responsive, accessibilité, performance | — | — | 12 |

### 5.2 Reproductibilité

La chaîne `npm run verify` a été exécutée **deux fois** pendant la phase E :

1. Avant corrections : 17 tests unitaires + build réussis, mais anomalies dans le code.
2. Après corrections : 17 + 19 tests + build réussis, code corrigé.

Le résultat est reproductible. Détail dans [TEST_AND_ISSUE_REGISTER.md](../04-QUALITY/TEST_AND_ISSUE_REGISTER.md) §5.

### 5.3 Tests ajoutés pendant la phase E

Les 19 tests de composants sont nouveaux. Ils comblent une lacune de la phase D, qui testait uniquement le moteur pur sans vérifier le rendu ni les interactions.

**Ce qu’ils vérifient :** rendu des champs, validation, récapitulatif, mise à jour, copie, repli sans destination.

**Ce qu’ils ne vérifient pas :** styles calculés, contrastes, reflow, comportement réel du presse-papier, ordre de tabulation. Ces limites sont documentées dans le registre (§2).

### 5.4 Anciens tests

Les 17 tests unitaires de la phase D ont été relancés sans modification de leur logique. Seul l’en-tête (identifiant de story) a été corrigé. Ils passent tous.

---

## 6. État des régressions

| Vérification | Résultat |
|---|---|
| Tests unitaires de la phase D | **Aucune régression** — 17/17 |
| Build de production | **Aucune régression** — réussi |
| Lint et typecheck | **Aucune régression** — 0 erreur |
| Corpus documentaire `Recherche documentaire/` | **Intact** — aucun fichier modifié |
| Branche `main` | **Intacte** — `8afb4f1` |
| Fichiers temporaires | **Aucun** — arbre propre avant commit |

---

## 7. Anomalies et risques

### 7.1 Corrections effectuées pendant la phase E

| ID | Sévérité | Anomalie | Correction |
|---|---|---|---|
| A-01 | Majeure (documentaire) | Identifiant de story erroné (P2-B04 au lieu de P2-B05) | Étiquettes corrigées dans le code ; erratum au rapport de phase D |
| A-02 | Majeure (règle métier) | Quatre `maxLength` inventés (60/300) | Retirés — l’étude ne fixe aucune limite |
| A-03 | Mineure (UX) | Aucun retour de copie | État `copyState`, texte dynamique, annonce `aria-live` |
| A-04 | Mineure (configuration) | Serveur rejetant l’hôte de prévisualisation | `allowedHosts: true` (déjà corrigé en phase D, vérifié) |

### 7.2 Anomalies restantes

| ID | Sévérité | Anomalie | Recommandation |
|---|---|---|---|
| R-01 | Mineure | Polices déclarées mais non chargées | Charger les polices ou documenter le repli |
| R-02 | Mineure | Promesse d’ouverture WhatsApp sur la page d’accueil | Reformuler ou conditionner le texte |
| R-03 | Mineure | Lots de démonstration non distingués visuellement | Marquage explicite ou filtre de publication |
| R-04 | Information | Rapport de phase D contient encore P2-B04 dans son corps | Acceptable — erratum en tête |

### 7.3 Risques

| ID | Risque | Mitigation |
|---|---|---|
| RK-01 | Défaut de mise en page non détecté | Tests visuels dans un environnement avec navigateur |
| RK-02 | Publication accidentelle du contenu de démonstration | Validation humaine ; R-03 |
| RK-03 | Configuration d’une destination WhatsApp réelle non validée | Q-607 ouvert ; variable vide par défaut |
| RK-04 | Faux sentiment de couverture visuelle | Limites documentées ; tests de composants ≠ tests visuels |
| RK-05 | Propagation de la dette documentaire | Vérification de l’identifiant dans le backlog avant chaque story |

---

## 8. Analyse technique

### 8.1 Architecture

| Critère | Évaluation |
|---|---|
| Respect de l’architecture existante | **Conforme** — aucune architecture applicative n’existait ; la structure créée est minimale et cohérente avec D-29 (React + TypeScript) |
| Cohérence des responsabilités | **Bonne** — domaine pur (`src/domain/`), composants (`src/components/`), pages (`src/pages/`), routage (`src/app/`) |
| Réutilisation | **Proportionnée** — un seul composant métier ; pas de sur-abstraction |
| Complexité inutile | **Absente** — pas d’état global, pas de bibliothèque de composants, pas de couche de données |
| Conventions du projet | **Respectées** — D-43 (Tailwind + CSS global), français, franc CFA non pertinent ici |

### 8.2 Code

| Critère | Évaluation |
|---|---|
| Lisibilité | **Bonne** — noms explicites, commentaires en français, fonctions courtes |
| Maintenabilité | **Bonne** — module domaine pur testable sans React ; composant isolé |
| Gestion des erreurs | **Correcte** — validation des champs, gestion de l’absence de clipboard, lien désactivé si destination invalide |
| Validation des données | **Correcte** — champs obligatoires, valeurs trimées, pas de limite inventée |
| Gestion des états | **Simple** — `useState` local ; pas d’état global nécessaire |
| Cas limites | **Traités** — formulaire vide, champ partiel, lot absent, destination absente, clipboard indisponible |
| Duplication | **Aucune** — pas de logique dupliquée entre moteur et composant |

### 8.3 Dépendances

| Dépendance | Justification | Compatibilité | Sécurité |
|---|---|---|---|
| react 19.3.1, react-dom 19.3.1 | D-29 | Node 22.22.3 | 0 vulnérabilité |
| react-router-dom 7.18.8 | Routage côté client | Compatible React 19 | 0 vulnérabilité |
| vite 8.4.6 | Bundler | Node 22.22.3 | 0 vulnérabilité |
| typescript 6.0.3 | D-29 | Compatible `typescript-eslint` (<6.1.0) | 0 vulnérabilité |
| tailwindcss 4.3.5 + @tailwindcss/vite | D-43 | Compatible Vite 8 | 0 vulnérabilité |
| eslint 10.17.0 + typescript-eslint 8.77.0 | Qualité statique | Compatible ESLint 10 | 0 vulnérabilité |
| vitest 5.1.2 + jsdom 31.3.0 | Tests de composants (ajout phase E) | Compatible Vite 8 | 0 vulnérabilité |
| @testing-library/react 16.3.3 | Tests de composants | Compatible React 19 | 0 vulnérabilité |

**Conflit résolu en phase D** : TypeScript 7.1.2 est incompatible avec `typescript-eslint` (exige `<6.1.0`). npm a résolu 6.0.3.

**Dépendance ajoutée en phase E** : la chaîne vitest + jsdom + testing-library (67 paquets) a été installée pour tester le rendu réel. Justification : la phase D ne testait que le moteur pur, laissant le composant non vérifié. Coût : 67 paquets de développement, 0 vulnérabilité.

### 8.4 Sécurité et données

| Critère | Évaluation |
|---|---|
| Règles d’autorisation | Non applicable — aucune authentification |
| Protection des données sensibles | **Conforme** — aucune donnée persistée, aucun appel réseau |
| Secrets dans le code | **Aucun** — `.env.example` vide, `VITE_WHATSAPP_DESTINATION` non fournie |
| Entrées utilisateur | **Traitées** — valeurs trimées, pas d’injection possible (pas de `dangerouslySetInnerHTML`, pas de requête) |
| Modification destructive | **Aucune** — pas d’écriture disque, pas de base de données |

---

## 9. État UX / UI

### 9.1 Ce qui a été vérifié

| Aspect | Méthode | Résultat |
|---|---|---|
| Structure sémantique | Tests de composants (jsdom) | `label`/`htmlFor`, `fieldset`/`legend`, `aria-invalid`, `aria-describedby`, `aria-live`, skip-link |
| États du formulaire | Tests de composants | Vide, erreur, succès, mise à jour |
| Feedback après action | Tests de composants | Message d’état, confirmation de copie, erreur de copie |
| Mouvement réduit | Revue de code CSS | `prefers-reduced-motion` respecté |
| Focus visible | Revue de code CSS | `:focus-visible` avec outline explicite |
| Mesure de lecture | Revue de code CSS | `max-width: 68ch` sur le texte |

### 9.2 Ce qui n’a pas pu être vérifié

| Aspect | Raison |
|---|---|
| Hiérarchie visuelle réelle | Aucun navigateur |
| Alignements et espacements | Aucun navigateur |
| Contrastes mesurés | Aucun navigateur |
| Responsive (mobile, tablette, desktop) | Aucun navigateur |
| Zoom 200 % et reflow 320 px | Aucun navigateur |
| Polices réellement chargées | Aucun navigateur ; de plus, les polices déclarées ne sont pas chargées (R-01) |
| Comportement des animations | Aucune animation dans l’implémentation actuelle |

### 9.3 Limite déclarée

**Aucune conclusion sur la qualité visuelle ne peut être tirée de cette phase.** Les tests de composants vérifient la structure et le comportement, pas le rendu. La sophistication visuelle n’est pas un objectif de cette story, mais la clarté, la stabilité et l’accessibilité le sont — et elles ne peuvent être confirmées que par une observation réelle.

---

## 10. Évaluation du workflow

### 10.1 Ce qui a bien fonctionné

| Aspect | Observation |
|---|---|
| Exploitation du backlog | La sélection d’une story « spécifiée dans le dépôt » était pertinente, mais l’identifiant a été mal lu (A-01) |
| Autonomie | L’agent a travaillé de bout en bout sans validation intermédiaire : sélection, plan, développement, tests, livraison |
| Identification des dépendances | Les blocages Q-101 à Q-108 ont été correctement identifiés ; aucune règle métier non validée n’a été implémentée (sauf les `maxLength`, A-02) |
| Outils | La chaîne Vite + TypeScript + ESLint + `node:test` a fonctionné dès le premier essai |
| Installation | `npm install` réussi, 0 vulnérabilité, conflit de compatibilité détecté et résolu avant installation |
| Auto-correction | Cinq défauts détectés et corrigés pendant la phase D (JSX, types, CSS, hôte, limite inventée) |
| Branche | Branche attribuée respectée ; `main` intacte |
| Livraison | Commit et push réussis ; rapport vérifiable |

### 10.2 Difficultés rencontrées

| Difficulté | Nature | Leçon |
|---|---|---|
| Identifiant de story erroné | **Structurelle** — le backlog n’a pas été relu après la sélection | Vérifier l’identifiant dans le backlog **avant** de commencer, pas seulement le contenu |
| `maxLength` oubliés | **Ponctuelle** — correction incomplète d’un défaut détecté | Après une correction, rechercher systématiquement les occurrences similaires |
| Aucun navigateur | **Structurelle** — limite de l’environnement | Prévoir des tests de composants (jsdom) comme substitution partielle ; documenter les limites |
| CDN de navigateurs injoignables | **Structurelle** — limite de l’environnement | Ne pas compter sur Playwright/Puppeteer dans cet environnement |
| `userEvent` installe un mock clipboard | **Ponctuelle** — comportement d’une bibliothèque | Documenter les particularités des outils dans les tests |

### 10.3 Niveau d’autonomie réellement atteint

**Autonomie d’exécution : élevée.** L’agent a mené une story complète sans intervention humaine, avec auto-correction.

**Autonomie de jugement : bonne avec une réserve.** La sélection s’est fondée sur une lecture partielle du backlog. L’erreur d’identifiant montre que la vérification documentaire doit être systématique, pas intuitive.

**Vérification visuelle : absente.** L’environnement ne le permet pas. C’est une limite structurelle, pas une faiblesse du workflow.

### 10.4 Améliorations apportées au workflow

Voir [DEVELOPMENT_WORKFLOW.md](DEVELOPMENT_WORKFLOW.md) version 2.0, qui intègre :

- la vérification obligatoire de l’identifiant dans le backlog ;
- la recherche systématique des occurrences après une correction ;
- l’usage des tests de composants comme substitution partielle aux tests visuels ;
- la déclaration explicite des vérifications impossibles ;
- le point de contrôle humain en fin de sprint.

---

## 11. Ajustements nécessaires

### 11.1 Bloquants

**Aucun.** La story est fonctionnelle et vérifiée sur le plan testable.

### 11.2 Importants

| Ajustement | Justification | Périmètre |
|---|---|---|
| Vérifications visuelles dans un navigateur | 3 critères d’acceptation non vérifiés (clavier réel, zoom, mobile) | Avant mise en production ou avant clôture définitive de la story |
| Chargement des polices ou documentation du repli | R-01 — écart entre la typographie annoncée et le rendu | Prochain sprint ou ajustement mineur |

### 11.3 Mineurs

| Ajustement | Justification | Périmètre |
|---|---|---|
| Reformuler la promesse d’ouverture WhatsApp (R-02) | Cohérence du discours | Ajustement de contenu |
| Distinguer visuellement les lots de démonstration (R-03) | Prévenir une publication accidentelle | Avant toute publication de lots |

### 11.4 Améliorations futures

| Amélioration | Justification |
|---|---|
| Tests d’accessibilité automatisés (axe-core) | Compléter les tests de composants |
| Tests visuels par capture (Playwright) | Si l’environnement le permet à terme |
| Mesures de performance | Cibles EXQ-PERF-01 à 05 du QUALITY_PLAN |
| Validation des champs avec Vina (Q-107) | Confirmer les champs proposés |
| Fourniture des lots réels (Q-108) | Remplacer le contenu de démonstration |
| Configuration de la destination (Q-607) | Activer le lien WhatsApp |

---

## 12. Bilan de préparation à la phase F

### 12.1 État de la première implémentation

**Fonctionnelle et testée.** 36 tests automatisés réussis, build réussi, 0 vulnérabilité. Deux anomalies majeures détectées et corrigées pendant la revue.

**Non conforme visuellement de manière démontrée.** Aucune vérification visuelle n’a pu être réalisée. La conformité WCAG 2.2 AA n’est ni établie ni réfutée.

### 12.2 Corrections encore nécessaires

Aucune correction bloquante. Les ajustements importants (§11.2) doivent être réalisés avant une mise en production, pas avant la phase F.

### 12.3 Fiabilité du workflow

**Fiable pour l’exécution, perfectible pour la vérification documentaire.** Le cycle « sélection → plan → développement → tests → livraison » fonctionne. La vérification de l’identifiant de story doit être systématisée.

### 12.4 Blocages éventuels

| Blocage | Impact sur la phase F |
|---|---|
| Aucun navigateur | Les tests visuels resteront impossibles ; à documenter dans chaque sprint |
| Q-101 à Q-108 ouverts | Les stories dépendantes (catalogue, panier, demande serveur) restent bloquées |
| Q-606 (hébergement) ouvert | Aucun déploiement |
| Q-607 (WhatsApp) ouvert | Aucune intégration réelle |

### 12.5 Conditions de démarrage de la phase F

| Condition | État |
|---|---|
| Première implémentation examinée | **Satisfait** |
| Critères d’acceptation évalués individuellement | **Satisfait** (§4) |
| Tests vérifiés et reproductibles | **Satisfait** (§5) |
| Anomalies documentées | **Satisfait** (§7) |
| Corrections autorisées réalisées | **Satisfait** (§7.1) |
| Vérifications UX/UI effectuées | **Partiel** — structure vérifiée, rendu non vérifiable |
| Workflow consolidé | **Satisfait** (§10.4, DEVELOPMENT_WORKFLOW v2.0) |
| Livrables présents dans `docs/` | **Satisfait** |
| Modifications commitées et poussées | **À faire** (dernière étape) |

### 12.6 Recommandation

**La phase F peut démarrer** sur la base de cette revue, sous trois réserves explicites :

1. **Le Product Backlog reste la source de vérité.** Toute modification du périmètre, création de User Story ou changement d’exigence doit être justifiée et soumis à validation humaine.
2. **Les vérifications visuelles restent à faire.** Elles doivent être planifiées dans un environnement disposant d’un navigateur, avant toute mise en production.
3. **Les questions ouvertes bloquent les stories dépendantes.** La phase F doit séquencer les stories en tenant compte de Q-101 à Q-108, et non les ignorer.

---

## 13. Conclusion générale

La première implémentation est **une base solide, pas un produit fini**.

**Solide** parce que : le code est lisible, testé, sans vulnérabilité, sans règle métier inventée après correction, et le moteur de personnalisation est conçu pour être vérifié indépendamment de l’interface.

**Pas finie** parce que : le rendu visuel n’a pas été observé, la destination WhatsApp n’est pas configurée, les lots sont fictifs, et trois critères d’acceptation attendent un navigateur.

**La revue a produit sa valeur** en détectant deux anomalies majeures que la phase D n’avait pas vues : un identifiant de story erroné et des limites de caractères inventées. Ces deux défauts illustrent le risque principal du travail autonome : **une exécution fluide peut masquer une dérive documentaire**. Le workflow consolidé (§10.4) répond à ce risque.

---

## 14. Sources

- [`PHASE_D_IMPLEMENTATION_LOG.md`](PHASE_D_IMPLEMENTATION_LOG.md) — journal d’implémentation (avec erratum).
- [`TEST_AND_ISSUE_REGISTER.md`](../04-QUALITY/TEST_AND_ISSUE_REGISTER.md) — registre des tests et anomalies.
- [`DEVELOPMENT_WORKFLOW.md`](DEVELOPMENT_WORKFLOW.md) — workflow consolidé (v2.0).
- [`QUALITY_PLAN.md`](../04-QUALITY/QUALITY_PLAN.md) — cibles qualité.
- [`MVP_SCOPE.md`](../01-PRODUCT/MVP_SCOPE.md) — périmètre MVP.
- `Recherche documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md` — backlog de référence.
- `Recherche documentaire/08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md` — spécifications du formulaire.
- `Recherche documentaire/00-pilotage/REGISTRE_DECISIONS.md` — D-36, D-42, D-43.
