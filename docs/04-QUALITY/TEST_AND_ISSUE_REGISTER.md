# Registre des tests et des anomalies — ANBS’ Créart

**Version :** 1.0 — phase E
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Périmètre :** première implémentation (P2-B05, formulaire de personnalisation)
**Prérequis :** [QUALITY_PLAN.md](QUALITY_PLAN.md), [PHASE_E_IMPLEMENTATION_REVIEW.md](../05-EXECUTION/PHASE_E_IMPLEMENTATION_REVIEW.md)

> **Règle.** Un test n’est « réussi » que s’il a été exécuté et a produit un
> résultat observable. Un test non exécuté est déclaré comme tel, jamais
> présenté comme réussi. Aucun test n’a été désactivé ni assoupli pour
> obtenir un résultat positif.

---

## 1. Tests exécutés et réussis

### 1.1 Vérifications statiques

| ID | Commande | Résultat | Preuve |
|---|---|---|---|
| V-01 | `npm run typecheck` (`tsc -b`) | **Réussi** — 0 erreur | Sortie vide, code de retour 0 |
| V-02 | `npm run lint` (`eslint .`) | **Réussi** — 0 avertissement, 0 erreur | Sortie vide, code de retour 0 |

### 1.2 Tests unitaires du moteur (`node:test`)

Fichier : `tests/personalization.test.ts` — exécuté par `npm test`.

| ID | Test | Résultat |
|---|---|---|
| U-01 | Seuls la couleur et le type sont obligatoires | Réussi |
| U-02 | Un formulaire vide n’est pas prêt | Réussi |
| U-03 | Un formulaire vide signale exactement les deux champs obligatoires | Réussi |
| U-04 | La couleur et le type suffisent à rendre le formulaire prêt | Réussi |
| U-05 | Un champ facultatif non saisi ne bloque pas le formulaire | Réussi |
| U-06 | Un blanc n’est pas une valeur renseignée | Réussi |
| U-07 | Un champ obligatoire vide apparaît « À choisir » | Réussi |
| U-08 | Un champ facultatif vide porte son indication | Réussi |
| U-09 | Une option de choix est affichée avec son libellé | Réussi |
| U-10 | Une valeur texte saisie est conservée sans les espaces | Réussi |
| U-11 | Le message ne contient aucun prix, quantité ou frais | Réussi |
| U-12 | Le message porte explicitement le lot ou son absence | Réussi |
| U-13 | Le message est vide de valeurs inventées | Réussi |
| U-14 | Une destination absente ne produit pas de lien | Réussi |
| U-15 | Une destination trop courte ne produit pas de lien | Réussi |
| U-16 | Une destination valide produit un lien encodé | Réussi |
| U-17 | Le lien ne contient jamais la valeur brute non encodée | Réussi |

**Total : 17 réussis, 0 échoué.**

### 1.3 Tests de composants (`vitest` + `jsdom`)

Fichier : `tests/components/PersonalizationForm.test.tsx` — exécuté par `npm run test:ui`.

| ID | Test | Résultat |
|---|---|---|
| C-01 | Affiche les sept champs et le sélecteur de lot | Réussi |
| C-02 | Marque exactement deux champs obligatoires | Réussi |
| C-03 | N’affiche pas de récapitulatif avant soumission | Réussi |
| C-04 | Indique les champs à compléter | Réussi |
| C-05 | Signale les deux champs obligatoires vides | Réussi |
| C-06 | Ne produit pas de récapitulatif tant qu’un champ manque | Réussi |
| C-07 | Marque les champs invalides pour l’assistance (`aria-invalid`) | Réussi |
| C-08 | Affiche le récapitulatif et le message prêt | Réussi |
| C-09 | Reste utilisable sans lot choisi | Réussi |
| C-10 | Intègre le lot choisi dans le message | Réussi |
| C-11 | Affiche les libellés des options, pas leurs identifiants | Réussi |
| C-12 | Indique explicitement les champs facultatifs vides | Réussi |
| C-13 | Conserve une valeur texte saisie | Réussi |
| C-14 | Ne contient aucun prix ni quantité dans le message | Réussi |
| C-15 | Met à jour le récapitulatif après modification | Réussi |
| C-16 | Propose la copie quand aucune destination n’est configurée | Réussi |
| C-17 | Confirme la copie réussie | Réussi |
| C-18 | Signale l’échec quand le presse-papier est indisponible | Réussi |
| C-19 | Reste utilisable après une copie réussie | Réussi |

**Total : 19 réussis, 0 échoué.**

### 1.4 Build et compilation

| ID | Commande | Résultat | Preuve |
|---|---|---|---|
| B-01 | `npm run build` (`tsc -b && vite build`) | **Réussi** | 30 modules transformés, 318,87 kB JS, 10,70 kB CSS |
| B-02 | `npm run verify` (chaîne complète) | **Réussi** | typecheck + lint + test + test:ui + build, code de retour 0 |

### 1.5 Installation et sécurité des dépendances

| ID | Vérification | Résultat |
|---|---|---|
| D-01 | `npm install` | Réussi — 258 paquets |
| D-02 | `npm audit` | **0 vulnérabilité** |
| D-03 | Dépendances de pairs (`npm ls --depth=0`) | Toutes satisfaites |

### 1.6 Serveur de développement

| ID | Vérification | Résultat |
|---|---|---|
| S-01 | `npm run dev` — démarrage | Réussi — port 5173 |
| S-02 | `GET /` | HTTP 200 |
| S-03 | `GET /personnalisation` | HTTP 200 |
| S-04 | `GET /src/main.tsx` | HTTP 200 |

---

## 2. Tests non exécutés et raisons

| ID | Test | Raison | Impact |
|---|---|---|---|
| N-01 | Rendu visuel réel (capture d’écran) | **Aucun navigateur** dans l’environnement ; CDN de téléchargement Playwright/Puppeteer injoignables (HTTP 000) | Hiérarchie visuelle, alignements, couleurs non vérifiés par observation |
| N-02 | Responsive mobile / tablette / desktop | Idem N-01 | Débordements et superpositions non exclus |
| N-03 | Zoom 200 % et reflow 320 px | Idem N-01 | Critère WCAG 1.4.4 / 1.4.10 non vérifié |
| N-04 | Contrastes mesurés | Idem N-01 | Critère WCAG 1.4.3 non vérifié |
| N-05 | Parcours clavier complet | Idem N-01 | Ordre de tabulation et pièges non exclus |
| N-06 | Lecteur d’écran | Idem N-01 | Annonces d’état non vérifiées |
| N-07 | Performance (LCP, INP, CLS) | Idem N-01 ; aucun service de mesure autorisé | Aucune mesure |
| N-08 | Audit d’accessibilité automatisé (axe, pa11y) | Idem N-01 | Aucun audit |
| N-09 | Tests d’intégration avec un serveur | Aucun backend implémenté | Non applicable à ce stade |
| N-10 | Tests de bout en bout | Idem N-09 | Non applicable |
| N-11 | Tests de sécurité allow/deny | Aucune authentification implémentée | Non applicable |
| N-12 | Sauvegarde / restauration | Aucune base de données | Non applicable |

> **Substitution partielle.** Les tests de composants (§1.3) vérifient le
> rendu DOM et les interactions dans jsdom. Ils **ne remplacent pas** un
> navigateur : ils ne mesurent ni les styles calculés, ni les contrastes,
> ni le reflow, ni le comportement réel du presse-papier.

---

## 3. Anomalies détectées pendant la phase E

### 3.1 Anomalies corrigées

| ID | Sévérité | Description | Origine | Correction | Preuve |
|---|---|---|---|---|---|
| A-01 | **Majeure** (documentaire) | La story livrée était étiquetée **P2-B04** alors que le backlog attribue cet identifiant au « Panier serveur ». Le formulaire correspond à **P2-B05**. | Phase D — erreur d’identification | Étiquettes corrigées dans le code (`personalization.ts`, `catalog.ts`, `personalization.test.ts`) ; erratum ajouté au rapport de phase D | `grep -rn "P2-B" src/ tests/` ne mentionne plus P2-B04 pour le formulaire |
| A-02 | **Majeure** (règle métier inventée) | Quatre champs (`dimensions`, `occasion`, `usage`, `remarques`) portaient des `maxLength` (60/300) alors que le commentaire affirme qu’« aucune valeur n’est inventée ». La phase D avait retiré celui de l’inscription mais oublié les quatre autres. | Phase D — correction incomplète | Les quatre `maxLength` ont été retirés | `grep -n "maxLength" src/domain/personalization.ts` ne montre plus que la déclaration du type |
| A-03 | **Mineure** (UX) | Le bouton « Copier le texte » ne donnait aucun retour visuel et ne gérait pas l’indisponibilité de l’API presse-papier. | Phase D — défaut de feedback | Ajout d’un état `copyState` (`idle` / `copied` / `error`), texte du bouton dynamique, annonce `aria-live` | Tests C-17 et C-18 |
| A-04 | **Mineure** (configuration) | Le serveur de développement rejetait l’hôte de prévisualisation (HTTP 403). | Phase D — configuration Vite | `allowedHosts: true` ajouté à `vite.config.ts` | Démarrage sans avertissement, HTTP 200 |

### 3.2 Anomalies restantes

| ID | Sévérité | Description | Impact | Recommandation |
|---|---|---|---|---|
| R-01 | **Mineure** | Les polices `Cormorant Garamond` et `Jost` sont déclarées dans les tokens CSS mais **jamais chargées** (aucun `@font-face`, aucun lien). Le rendu réel utilise les polices de repli (`Georgia`, `system-ui`). | La typographie annoncée n’est pas celle qui s’affiche. Écart avec la direction artistique du moodboard. | Charger les polices (auto-hébergement recommandé) ou documenter explicitement le repli comme choix provisoire. |
| R-02 | **Mineure** | La page d’accueil promet « copier le message ou de l’ouvrir dans votre application de messagerie », alors que le lien WhatsApp est **désactivé** tant que `VITE_WHATSAPP_DESTINATION` n’est pas fournie. | Légère promesse non tenue dans le cas par défaut. | Reformuler ou conditionner le texte à la présence de la destination. |
| R-03 | **Mineure** | Les lots affichés sont du contenu de démonstration (`illustrative: true`), mais rien dans l’interface ne les distingue visuellement des lots réels futurs. | Risque de confusion si le contenu de démonstration venait à être publié. | Ajouter un marquage visuel explicite ou un filtre empêchant la publication de lots non validés. |
| R-04 | **Information** | Le rapport de phase D contient encore l’identifiant P2-B04 dans son corps (seul l’erratum en tête a été ajouté). | Lecture confuse si l’erratum n’est pas lu. | Acceptable : l’erratum est explicite et le document est historique. |

---

## 4. Risques identifiés

| ID | Risque | Probabilité | Impact | Mitigation |
|---|---|---|---|---|
| RK-01 | Une vérification visuelle non réalisée laisse passer un défaut de mise en page | Moyenne | Moyen | Réaliser les tests N-01 à N-08 dans un environnement avec navigateur avant toute mise en production |
| RK-02 | Le contenu de démonstration est publié par erreur | Faible | Élevé | R-03 ; validation humaine avant publication |
| RK-03 | La destination WhatsApp est configurée avec une valeur réelle non validée | Faible | Élevé | Q-607 reste ouvert ; la variable est vide par défaut |
| RK-04 | Les tests de composants donnent un faux sentiment de couverture visuelle | Moyenne | Moyen | Documenter explicitement la limite (§2) ; ne pas les présenter comme tests visuels |
| RK-05 | La dette documentaire (identifiants, statuts) se propage aux prochains sprints | Moyenne | Moyen | Workflow consolidé : vérification de l’identifiant dans le backlog avant de commencer |

---

## 5. Reproductibilité

Les résultats ci-dessus ont été obtenus avec :

| Élément | Version |
|---|---|
| Node.js | 22.22.3 |
| npm | 10.9.8 |
| Vite | 8.4.6 |
| TypeScript | 6.0.3 |
| Vitest | 5.1.2 |
| jsdom | 31.3.0 |
| React | 19.3.1 |

Commande de vérification complète : `npm run verify`.

**Reproduction vérifiée** : la chaîne a été exécutée deux fois pendant la phase E (avant et après corrections), avec le même résultat.

---

## 6. Tests du Sprint 2 — Design system et composants

### 6.1 Vérifications statiques

| ID | Commande | Résultat | Preuve |
|---|---|---|---|
| S2-01 | `npm run typecheck` | **Réussi** — 0 erreur | Code de retour 0 |
| S2-02 | `npm run lint` | **Réussi** — 0 erreur, 0 avertissement | Code de retour 0 |
| S2-03 | `npm run build` | **Réussi** — 325,28 kB JS / 29,35 kB CSS | Code de retour 0 |
| S2-04 | `npm run verify` | **Réussi** — chaîne complète | Code de retour 0 |

### 6.2 Tests de composants (`vitest`)

| Suite | Fichier | Tests | Résultat |
|---|---|---|---|
| `Container` | `ui/primitives/Container.test.tsx` | 6 | Réussis |
| `Stack` | `ui/primitives/Stack.test.tsx` | 7 | Réussis |
| `Grid` | `ui/primitives/Grid.test.tsx` | 5 | Réussis |
| `Text` | `ui/primitives/Text.test.tsx` | 8 | Réussis |
| `Heading` | `ui/primitives/Heading.test.tsx` | 6 | Réussis |
| `Button` | `ui/primitives/Button.test.tsx` | 11 | Réussis |
| `Icon` | `ui/primitives/Icon.test.tsx` | 7 | Réussis |
| `Divider` | `ui/primitives/Divider.test.tsx` | 5 | Réussis |
| `Field` | `ui/components/Field.test.tsx` | 6 | Réussis |
| `Select` | `ui/components/Select.test.tsx` | 10 | Réussis |
| `Textarea` | `ui/components/Textarea.test.tsx` | 7 | Réussis |
| `Card` | `ui/components/Card.test.tsx` | 10 | Réussis |
| `Badge` | `ui/components/Badge.test.tsx` | 5 | Réussis |
| `Alert` | `ui/components/Alert.test.tsx` | 8 | Réussis |
| `Modal` | `ui/components/Modal.test.tsx` | 15 | Réussis |
| `Toast` | `ui/components/Toast.test.tsx` | 10 | Réussis |

**Total Sprint 2 : 126 tests de composants, 0 échoué.**

### 6.3 Tests de tokens (`node:test`)

Fichier : `tests/tokens.test.ts` — **13 tests, 0 échoué**.

| ID | Vérification |
|---|---|
| T-01 | Tokens de couleur obligatoires définis |
| T-02 | Échelle typographique complète (11 tailles, 11 interlignes) |
| T-03 | Texte courant ≥ 4,5:1 (6 paires) |
| T-04 | Couleurs sémantiques ≥ 4,5:1 sur leur surface (5 paires) |
| T-05 | Boutons pleins ≥ 4,5:1 (4 paires) |
| T-06 | Anneau de focus ≥ 3:1 (2 paires) |
| T-07 | Texte discret : ≥ 3:1 **et** < 4,5:1 (garde-fou) |
| T-08 | Échelle d’espacement strictement croissante |
| T-09 | Bloc `prefers-reduced-motion` présent |
| T-10 | Aucune règle `@font-face` (limite R-01 figée) |
| T-11 | Aucune couleur brute hors du bloc `:root` |
| T-12 | Aucune classe `-[#…]` dans composants et pages |
| T-13 | Tokens exposés à Tailwind (`@theme inline`) |

### 6.4 Total du projet

| Suite | Tests |
|---|---|
| Unitaires (`node:test`) | 55 |
| Composants (`vitest`) | 145 |
| **Total** | **200** |

### 6.5 Défauts détectés et corrigés pendant le Sprint 2

| ID | Défaut | Correction |
|---|---|---|
| S2-A01 | 8 usages de `--creart-radius` (token supprimé) — rayons passés à zéro sans erreur | Migration vers `rounded-control` |
| S2-A02 | Messages d’erreur à 3,70:1 (sous AA) | Passage à `--creart-error` |
| S2-A03 | Nettoyage DOM absent (`globals: false`) — requêtes ambiguës | `afterEach(cleanup)` dans `tests/setup.ts` |
| S2-A04 | Séparateur nommé sans nom accessible | `aria-labelledby` |
| S2-A05 | `max-w-container-lg` inexistant | `max-w-page-lg` |

### 6.6 Vérifications non exécutées

| Vérification | Raison |
|---|---|
| Rendu réel en navigateur | Aucun binaire navigateur téléchargeable (HTTP 000 sur les CDN) |
| Responsive sur 3 largeurs | Dépend de la vérification précédente |
| Accessibilité automatisée (axe, Lighthouse) | Dépend de la vérification précédente |
| Audit manuel au lecteur d’écran | Aucun lecteur d’écran dans l’environnement |
| Performance réelle | Dépend de la vérification précédente |

---

## 7. Sources

- [`QUALITY_PLAN.md`](QUALITY_PLAN.md) — cibles et matrice de validation.
- [`PHASE_E_IMPLEMENTATION_REVIEW.md`](../05-EXECUTION/PHASE_E_IMPLEMENTATION_REVIEW.md) — rapport de revue.
- [`PHASE_D_IMPLEMENTATION_LOG.md`](../05-EXECUTION/PHASE_D_IMPLEMENTATION_LOG.md) — journal d’implémentation (avec erratum).
- `Recherche documentaire/06-qualite/PLAN_VALIDATION.md` — plan de validation source.
