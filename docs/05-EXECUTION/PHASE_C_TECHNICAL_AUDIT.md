# PHASE_C_TECHNICAL_AUDIT — Diagnostic technique du dépôt

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** audit technique réalisé ; **aucune implémentation** ; **G5 non autorisée**
**Branche :** `arena/7f26b3c2-anbs-creart`

> **Règle d'honnêteté.** Ce rapport distingue ce qui a été **exécuté et
> vérifié** de ce qui est **absent**, **non éprouvé** ou **non vérifiable**.
> Aucun contrôle impossible n'est présenté comme réussi.

---

## 1. Objet et périmètre de l'audit

**Objet :** établir un diagnostic technique fiable du dépôt ANBS’ Créart
afin de permettre la Phase D sur une base connue, fonctionnelle et maîtrisée.

**Périmètre :** le dépôt Git, le code existant, l'environnement
d'exécution, les outils disponibles, les configurations, les commandes
d'exécution et les dispositifs de test.

**Hors périmètre :** l'implémentation des fonctionnalités produit, la
conception, l'arbitrage des choix techniques, toute Pull Request ou fusion.

**Livrable complémentaire :**
[../00-PILOTAGE/GITIGNORE_PROPOSAL.md](../00-PILOTAGE/GITIGNORE_PROPOSAL.md)
(justification de la correction de configuration).

---

## 2. Date et environnement de l'inspection

| Élément | Valeur |
|---|---|
| Date de l'inspection | 26 décembre 2026 (UTC) |
| Système | Linux 6.1.158+ x86_64 |
| Hôte | `e2b.local` |
| Utilisateur | `user` |
| Virtualisation | VM KVM (`systemd-detect-virt` → `kvm`) |
| Chemin du workspace | `/home/user/ANBS-Creart` |
| Ressources | 2 cœurs CPU · 3,8 Gio RAM (3,6 Gio disponibles) · 20 Gio disque libres |

---

## 3. Branche et état Git

| Élément | Valeur vérifiée |
|---|---|
| Branche active | `arena/7f26b3c2-anbs-creart` |
| Commit HEAD | `f70bf813f8e97c944c439af744243c9a3eed2b72` |
| Remote | `https://github.com/Stane316/ANBS-Creart.git` |
| Working tree avant audit | **Propre** |
| Synchronisation | Alignée avec `origin/arena/7f26b3c2-anbs-creart` |
| Branches locales | `arena/7f26b3c2-anbs-creart` (active), `main` |
| Branches distantes | `origin/main`, `origin/arena/7f26b3c2-anbs-creart` |
| `main` | **Intacte** — `8afb4f1` en local comme à distance |

Historique :

```text
f70bf81  docs: gouvernance du G5 — permissions, dépendances, workflow (phase B)
650bd1c  docs: création de docs/ — consolidation opérationnelle (phase A)
bd4738f  docs(recherche): Sprint 01 documentaire et synchronisation des registres
8afb4f1  first commit
```

### Anomalies Git constatées

| Anomalie | Gravité | Traitement |
|---|---|---|
| **Absence de `.gitignore`** | Majeur | **Corrigée** — voir §14 |
| Branche de travail absente du remote avant la phase A | Mineur | Résolu lors du push de la phase B |
| Aucun travail préexistant détruit ou écrasé | — | **Aucun** — vérifié |

---

## 4. Structure technique du dépôt

| Mesure | Valeur |
|---|---|
| Fichiers suivis par Git | **79** |
| Fichiers non suivis (avant correction) | **0** |
| Histogramme des extensions | **76 `.md`** · **3 `.png`** |
| Fichiers de code | **0** |
| Fichiers de configuration | **0** |
| Fichiers de test | **0** |

### Recherche exhaustive des fichiers de projet

Aucun des fichiers suivants n'existe dans le dépôt :

```text
package.json          package-lock.json     yarn.lock          pnpm-lock.yaml
tsconfig.json         vite.config.*         webpack.config.*   next.config.*
eslint.config.*       .eslintrc*            .prettierrc        prettier.config.*
vitest.config.*       jest.config.*         playwright.config.*
.env                  .env.example          .env.local
Dockerfile            docker-compose.yml    .gitignore         .gitattributes
Makefile              README.md (racine)    .github/ (CI)
```

### Conséquence

Le dépôt contient **uniquement de la documentation**. Il n'existe :

- aucun framework, aucune technologie applicative installée ;
- aucun point d'entrée ;
- aucune page, route ou composant ;
- aucun module ou service ;
- aucune couche de données ;
- aucune intégration externe ;
- aucun outil de compilation ou de construction ;
- aucune configuration de déploiement ;
- aucun test ni outil de qualité.

> **Aucune technologie n'est déduite d'une mention documentaire.** Les choix
> React, TypeScript, Tailwind CSS, Supabase et PostgreSQL figurent dans les
> décisions (D-27 à D-31) mais **ne sont présents dans aucun fichier du
> dépôt**. Ils sont documentaires, non implémentés.

---

## 5. Stack réellement identifiée

| Couche | État réel dans le dépôt | Preuve |
|---|---|---|
| Frontend | **Absent** | Aucun fichier `.js`, `.ts`, `.tsx`, `.jsx` |
| Styling | **Absent** | Aucun fichier `.css`, aucune configuration Tailwind |
| Base de données | **Absent** | Aucun fichier `.sql`, aucune configuration |
| Backend / BFF | **Absent** | Aucun serveur, aucune fonction |
| Authentification | **Absent** | Aucune configuration |
| Intégration WhatsApp | **Absent** | Aucun code, aucun compte |
| Hébergement | **Absent** | Aucune configuration de déploiement |
| Tests | **Absent** | Aucun fichier de test |
| Outillage | **Absent** | Aucune configuration de build, lint ou format |

**Conclusion : la stack réellement présente dans le dépôt est vide.** La
stack décidée (D-27 à D-31) reste documentaire et non implémentée.

---

## 6. Versions des outils et runtimes

### Disponibles et fonctionnels

| Outil | Version vérifiée | Statut |
|---|---|---|
| Node.js | v22.22.3 | **Fonctionnel** |
| npm | 10.9.8 | **Fonctionnel** |
| npx | 10.9.8 | **Fonctionnel** |
| yarn | 1.22.22 | **Fonctionnel** |
| Python | 3.11.2 | **Fonctionnel** |
| pip | 23.0.1 | **Fonctionnel** |
| git | 2.39.5 | **Fonctionnel** |
| make | 4.3 | **Fonctionnel** |
| gcc | 12.2.0 | **Fonctionnel** |
| curl | 7.88.1 | **Fonctionnel** |
| wget | 1.21.3 | **Fonctionnel** |

### Absents

| Outil | Nécessaire au projet ? |
|---|---|
| pnpm | Non — npm et yarn suffisent |
| deno, bun | Non — non retenus |
| **tsc** (TypeScript CLI) | **Oui, à terme** — non installé |
| **eslint** | **Oui, à terme** — non installé |
| **prettier** | **Oui, à terme** — non installé |
| **vite** ou autre bundler | **Oui, à terme** — non installé |
| **vitest / jest** | À arbitrage — non installé |
| **playwright / puppeteer** | À arbitrage — non installé |
| **chromium / chrome / firefox** | **Oui, pour les tests visuels** — **absent** |
| docker | Non requis à ce stade |
| tidy, xmllint, pa11y, axe, lighthouse | Non requis à ce stade |

### Paquets globaux installés

- **npm** : `corepack@0.34.6`, `npm@10.9.8` uniquement.
- **pip** : `pip`, `setuptools`, `wheel` uniquement.

Aucun outil de qualité, de test ou de construction n'est installé
globalement.

---

## 7. Dépendances principales

### État réel

| Élément | État |
|---|---|
| Manifeste (`package.json`) | **Absent** |
| Fichier de verrouillage | **Absent** |
| `node_modules/` | **Absent** |
| `requirements.txt` / `pyproject.toml` | **Absent** |

**Conclusion : aucune dépendance n'est déclarée et aucune n'est installée.**

### Recherche ciblée — versions disponibles (registre npm, lecture seule)

Ces valeurs sont des **faits constatés**, pas des recommandations d'adoption.

| Paquet | Version | Licence | Maintien |
|---|---|---|---|
| react | 19.3.1 | MIT | Publié le 2026-12-22 |
| react-dom | 19.3.1 | MIT | Publié le 2026-12-22 |
| typescript | 7.1.2 | Apache-2.0 | Publié le 2026-12-17 |
| tailwindcss | 4.3.5 | MIT | Publié le 2026-12-09 |
| @supabase/supabase-js | 2.121.0 | MIT | Publié le 2026-12-21 |
| vite | 8.4.6 | MIT | — |
| vitest | 5.1.2 | MIT | — |
| eslint | 10.17.0 | MIT | — |
| prettier | 3.10.3 | MIT | — |
| @vitejs/plugin-react | 6.4.0 | MIT | — |
| react-router-dom | 7.18.8 | MIT | — |

Les quatre technologies décidées (React, TypeScript, Tailwind CSS,
Supabase) ont été publiées entre le 9 et le 22 décembre 2026 : elles sont
**activement maintenues**.

### Compatibilité avec le runtime disponible

| Paquet | Node requis | Node disponible | Compatible |
|---|---|---|---|
| vite | `^20.19.0` ou `>=22.12.0` | 22.22.3 | **Oui** |
| vitest | `^22.12.0`, `^24.0.0` ou `>=26.0.0` | 22.22.3 | **Oui** |
| eslint | `^20.19.0`, `^22.13.0` ou `>=24` | 22.22.3 | **Oui** |
| typescript | `>=16.20.0` | 22.22.3 | **Oui** |

### Poids constatés (taille décompressée)

| Paquet | Taille |
|---|---:|
| react | 178 Ko |
| @supabase/supabase-js | 707 Ko |
| tailwindcss | 787 Ko |

---

## 8. Configurations nécessaires

### État réel

| Configuration | État |
|---|---|
| Fichier `.env` | **Absent** |
| Fichier `.env.example` | **Absent** |
| Fichier `.env.local` | **Absent** |
| `.gitignore` | **Absent avant correction** — voir §14 |
| `.gitattributes` | Absent |
| `README.md` à la racine | **Absent** |
| `.github/` (CI) | **Absent** |
| Docker | Absent |

### Variables d'environnement à prévoir

Les noms ci-dessous sont des **propositions à confirmer** lors de l'arbitrage
des choix techniques. **Aucune valeur n'est inventée et aucune valeur réelle
n'est disponible.**

| Variable proposée | Usage | Classement | Sensibilité |
|---|---|---|---|
| `VITE_SUPABASE_URL` | URL du projet Supabase | Indispensable au lancement | Publique |
| `VITE_SUPABASE_ANON_KEY` | Clé publique Supabase | Indispensable au lancement | Publique |
| `SUPABASE_SERVICE_ROLE_KEY` | Accès serveur privilégié | Indispensable aux opérations serveur | **Secrète** |
| `WHATSAPP_PHONE_NUMBER_ID` | Identifiant du numéro Cloud API | Nécessaire à l'intégration | Interne |
| `WHATSAPP_ACCESS_TOKEN` | Jeton d'accès Cloud API | Nécessaire à l'intégration | **Secrète** |
| `WHATSAPP_VERIFY_TOKEN` | Vérification du webhook | Nécessaire à l'intégration | **Secrète** |
| `WHATSAPP_APP_SECRET` | Validation des signatures | Nécessaire à l'intégration | **Secrète** |
| `APP_BASE_URL` | URL publique de l'application | Facultative au développement | Publique |

**Mode de fourniture :** fichier `.env` local non suivi par Git, et secrets
déclarés dans l'interface de l'hébergeur pour la production. Aucune valeur ne
doit être écrite dans le code, les commits ou la documentation.

### Classement des configurations

| Classe | Éléments |
|---|---|
| **Indispensables au lancement** | Manifeste, configuration du bundler, configuration TypeScript, variables Supabase publiques |
| **Indispensables aux tests** | Configuration du runner de tests, données fictives |
| **Nécessaires à certaines fonctionnalités** | Variables Cloud API, stockage des médias |
| **Facultatives** | Formatage, hooks Git, configuration d'éditeur |
| **Réservées à la production** | Secrets serveur, variables d'hébergement, clés de paiement (hors périmètre) |

---

## 9. Commandes d'installation et de lancement

### État réel

**Aucune commande de projet n'existe**, faute de manifeste.

| Besoin | Commande attendue | Disponible |
|---|---|---|
| Installer les dépendances | `npm install` | **Non** — aucun manifeste |
| Lancer en développement | `npm run dev` | **Non** |
| Construire | `npm run build` | **Non** |
| Contrôle statique | `npm run lint` / `npm run typecheck` | **Non** |
| Tests | `npm test` | **Non** |
| Vérification qualité | `npm run verify` | **Non** |
| Artefacts | `npm run build` puis `dist/` | **Non** |

### Commandes réellement exécutables

| Commande | Résultat |
|---|---|
| `node --version` | **EXIT=0** — v22.22.3 |
| `npm --version` | **EXIT=0** — 10.9.8 |
| `python3 --version` | **EXIT=0** — Python 3.11.2 |
| `git --version` | **EXIT=0** — git version 2.39.5 |
| `make --version` | **EXIT=0** — GNU Make 4.3 |
| `gcc --version` | **EXIT=0** — gcc 12.2.0 |
| `npm ping` | **EXIT=0** — PONG 243 ms |
| `npm view <paquet> …` | **EXIT=0** — métadonnées lues |
| `git push --dry-run` | **EXIT=0** — authentification acceptée |

---

## 10. Résultats des commandes exécutées

### Commandes de projet — toutes en échec

| Commande | Code de sortie | Erreur |
|---|---:|---|
| `npm run build` | **254** | `ENOENT` — `package.json` introuvable |
| `npm run dev` | **254** | `ENOENT` — `package.json` introuvable |
| `npm test` | **254** | `ENOENT` — `package.json` introuvable |
| `npm run lint` | **254** | `ENOENT` — `package.json` introuvable |
| `npm run typecheck` | **254** | `ENOENT` — `package.json` introuvable |
| `npm install` | **254** | `ENOENT` — `package.json` introuvable |

> **Correction de méthode.** Lors d'un premier passage, les codes de sortie
> captés étaient ceux de `head` et non de `npm`, ce qui affichait `EXIT=0`.
> Les mesures ont été refaites sans pipe. **Aucune de ces commandes n'a
> réussi.**

### Artefact généré et nettoyé

`npm install` à blanc a créé un `package-lock.json` vide (90 octets). Cet
artefact a été **supprimé** — voir §14.

### Sondages de capacité réussis

| Sondage | Résultat |
|---|---|
| Serveur HTTP local (`python3 -m http.server`) | **EXIT=0** — HTTP 200 sur `0.0.0.0:8931`, puis arrêté |
| `node --experimental-strip-types` sur un fichier `.ts` | **EXIT=0** — exécution réussie |
| `node --test` sur un fichier de test | **EXIT=0** — 1 test, 1 réussi, 0 échoué |
| `node:sqlite` en mémoire | **Fonctionne** — avertissement `ExperimentalWarning` |
| `npm view` (versions, licences, engines, tailles) | **EXIT=0** |

---

## 11. État des tests et contrôles qualité

| Contrôle | Outil | État |
|---|---|---|
| Tests unitaires | — | **Inexistants** — 0 fichier |
| Tests d'intégration | — | **Inexistants** |
| Tests de composants | — | **Inexistants** |
| Tests end-to-end | — | **Inexistants** |
| Contrôle de typage | `tsc` | **Impossible** — outil absent |
| Linting | `eslint` | **Impossible** — outil absent |
| Formatage | `prettier` | **Impossible** — outil absent |
| Contrôle de sécurité | — | **Impossible** — aucun outil |
| Contrôle de construction | — | **Impossible** — aucun build |
| Tests réussis | — | **0** |
| Tests échoués | — | **0** |
| Tests ignorés | — | **0** |

**Couverture fonctionnelle : nulle.** Il n'existe aucun code à couvrir.

Aucun test n'a été créé artificiellement pour des fonctionnalités non
implémentées.

---

## 12. Capacités techniques disponibles

### Disponibles et vérifiées

| Capacité | Preuve |
|---|---|
| Exécution de commandes | bash, codes de sortie fiables |
| Lecture et écriture de fichiers | Vérifiée dans `docs/` et `/home/user` |
| Outils Git | `user.name` et `user.email` configurés ; commit et push vérifiés |
| Réseau vers npm et PyPI | `npm ping`, `npm view`, `pip index`, `pip download` |
| Persistance des modifications | Fichiers des phases A et B présents |
| Isolation | VM KVM, 20 Gio libres |
| Processus longue durée | Serveur HTTP démarré et arrêté |
| **Runner de tests natif** (`node:test`) | **Vérifié** — 1 test réussi |
| **Exécution TypeScript native** (`--experimental-strip-types`) | **Vérifiée** |
| **SQLite natif** (`node:sqlite`) | **Vérifié** — mais marqué expérimental |
| `fetch`, `WebSocket`, `crypto` natifs | **Vérifiés** |

### Non disponibles

| Capacité | Impact |
|---|---|
| **Aucun navigateur** (chromium, chrome, firefox) | **Tests visuels, responsive, end-to-end, accessibilité automatisée et performance impossibles dans cet environnement** |
| Aucun validateur HTML (`tidy`, `xmllint`) | Validation structurelle impossible |
| Aucun outil d'accessibilité (`pa11y`, `axe`) | Audit WCAG automatisé impossible |
| Aucun outil de performance (`lighthouse`) | Mesure Core Web Vitals impossible |
| Sites de documentation officiels | Non joignables (react.dev, supabase.com/docs, MDN, w3.org, tailwindcss.com, web.dev) |
| `raw.githubusercontent.com` | Non joignable — contournement par `api.github.com` |

---

## 13. Problèmes identifiés et criticité

### Bloquants — empêchent lancement, installation ou validation minimale

| ID | Problème | Justification |
|---|---|---|
| **B1** | **Aucun projet applicatif** — ni manifeste, ni code, ni point d'entrée | Rien à installer, lancer, construire ou tester |
| **B2** | **Aucune User Story techniquement exploitable** | Reconfirmatif de la phase B : les 13 éléments du backlog dépendent de prérequis non résolus |
| **B3** | Règles métier non validées (Q-101 à Q-115) | Aucune catégorie, prix, variante ou quantité disponible |
| **B4** | Actifs et droits non disponibles (Q-113, Q-304, Q-307) | Aucune photo, logo, vidéo, droit ou consentement |
| **B5** | Fournisseur d'hébergement non choisi (Q-606) | Infrastructure non arbitrée |
| **B6** | Configuration Cloud API non résolue (Q-607) | Intégration impossible |
| **B7** | Analyse juridique non conduite (Q-505) | Aucune donnée réelle ne peut être collectée |
| **B8** | Sauvegardes et RPO/RTO non définis (Q-604) | Aucune exploitation responsable possible |

### Majeurs — risque de compromettre le développement ou la stabilité

| ID | Problème |
|---|---|
| **M1** | Aucune chaîne d'outillage de qualité installée ni décidée (tsc, eslint, prettier, bundler, tests) |
| **M2** | **Aucun navigateur dans l'environnement** — les tests visuels, responsive, d'accessibilité et de performance sont impossibles ici |
| **M3** | Aucune CI/CD (`.github/` absent) |
| **M4** | Aucun `README.md` technique à la racine — aucune procédure de reprise |
| **M5** | `GH_TOKEN` et `GITHUB_TOKEN` présents dans l'environnement et accessibles à l'agent |
| **M6** | Sites de documentation officiels non joignables |

### Modérés — correction nécessaire, ne bloquent pas le démarrage

| ID | Problème | Traitement |
|---|---|---|
| **D1** | Absence de `.gitignore` | **Corrigée** — §14 |
| **D2** | Absence de `.env.example` | À créer lors de l'amorçage |
| **D3** | Absence de configuration de lint et de formatage | À créer lors de l'amorçage |
| **D4** | Trois documents « Digital Experience » référencés mais **absents** du dépôt | Signalé — §15 |
| **D5** | `pnpm` absent | Sans objet — npm et yarn disponibles |

### Mineurs — améliorations non urgentes

| ID | Problème |
|---|---|
| **N1** | Absence de `.gitattributes` |
| **N2** | Absence de configuration d'éditeur partagée |
| **N3** | Absence de `LICENSE` explicite |

---

## 14. Corrections réalisées

| # | Correction | Justification | Vérification |
|---|---|---|---|
| 1 | **Création de `.gitignore`** | Le dépôt n'avait aucun `.gitignore`. L'amorçage créerait un `node_modules/` de plusieurs centaines de Mo, suivi par défaut par Git. Risque aussi de committer un `.env`. | **Vérifiée** — `git check-ignore` : `node_modules` **ignoré**, `.env` **ignoré**, `.env.local` **ignoré**, `dist/` **ignoré** (ligne 7), `coverage/` **ignoré** (ligne 9), `.env.example` **suivi** (comportement voulu) |
| 2 | **Suppression de `package-lock.json`** | Artefact vide (90 octets) généré par le `npm install` à blanc. Fichier temporaire sans objet. | **Vérifiée** — fichier absent de l'arbre final |
| 3 | **Création de `GITIGNORE_PROPOSAL.md`** | Traçabilité de la correction de configuration. | Document présent dans `docs/00-PILOTAGE/` |

### Ce que ces corrections ne font pas

- Aucun choix de stack, de bundler, de gestionnaire de paquets ou de framework de test.
- Aucun manifeste de dépendances créé.
- Aucune dépendance installée.
- Aucune implémentation de fonctionnalité.

### Arbre après corrections

```text
?? .gitignore
?? docs/00-PILOTAGE/GITIGNORE_PROPOSAL.md
```

---

## 15. Décisions techniques à prendre ultérieurement

Ces choix sont **non arbitrés**. Ils ne doivent pas être tranchés par défaut
ni par popularité. Détail dans
[../03-TECHNICAL/DEPENDENCY_POLICY.md](../03-TECHNICAL/DEPENDENCY_POLICY.md) §5.

| # | Décision | Contrainte identifiée |
|---|---|---|
| 1 | Bundler et outillage de build | Aucun outil installé ; vite 8.4.6 compatible Node 22.22.3 |
| 2 | Gestionnaire de paquets | npm et yarn disponibles ; pnpm absent |
| 3 | Framework de tests | **Node 22 fournit `node:test` natif, vérifié fonctionnel** — une installation peut être évitée |
| 4 | Lint et formatage | Aucun outil installé |
| 5 | Gestion d'état et récupération de données | Non décidé |
| 6 | Routage | Non décidé ; react-router-dom 7.18.8 disponible |
| 7 | Gestion des variables d'environnement | Non décidé |
| 8 | Outil de migration de schéma | Non décidé |
| 9 | Stratégie de test visuel et d'accessibilité | **Nécessite un navigateur, absent de cet environnement** |

### Point particulier — documents « Digital Experience »

La mission de phase C référence trois documents :

- `DIGITAL EXPERIENCE DESIGN SYSTEM`
- `DIGITAL EXPERIENCE UX & QUALITY SYSTEM`
- `DIGITAL EXPERIENCE 3D & MOTION ENGINEERING SYSTEM`

**Ces trois documents sont absents du dépôt.** Ils ne sont mentionnés
qu'indirectement, comme mis de côté par la décision **D-20**
(`DECISIONS_ET_DIRECTIVES.md` : « Mettre de côté les documents Digital
Experience pour le périmètre actuel »).

L'étape C8 a donc été conduite à partir des documents effectivement
disponibles : [../02-DESIGN/DESIGN_BRIEF.md](../02-DESIGN/DESIGN_BRIEF.md),
[../04-QUALITY/QUALITY_PLAN.md](../04-QUALITY/QUALITY_PLAN.md) et les
exigences transverses du corpus. **Aucun contenu de ces trois documents
n'a été supposé.**

---

## 16. Éléments restant à configurer

| # | Élément | Prérequis |
|---|---|---|
| 1 | `package.json` et lockfile | Arbitrage du gestionnaire de paquets |
| 2 | Configuration TypeScript | Arbitrage du bundler |
| 3 | Configuration du bundler | Arbitrage n° 1 |
| 4 | Configuration de lint et de formatage | Arbitrage n° 4 |
| 5 | Configuration des tests | Arbitrage n° 3 |
| 6 | `.env.example` | Confirmation des noms de variables (§8) |
| 7 | `README.md` technique à la racine | Amorçage |
| 8 | CI/CD | Arbitrage de l'hébergement (Q-606) |
| 9 | Configuration Supabase (schéma, RLS, Storage) | Autorisation G5 et arbitrage du modèle de données |
| 10 | Configuration Cloud API | Q-607 résolu |
| 11 | Environnement avec navigateur pour les tests visuels | Décision d'infrastructure |

---

## 17. Évaluation de la préparation technique

| Dimension | État | Appréciation |
|---|---|---|
| Compréhension du dépôt | **Complète** | Structure, contenu et absences documentés avec preuves |
| Reproductibilité | **Partielle** | L'environnement est décrit et vérifié, mais aucune commande de projet n'existe à reproduire |
| Lançabilité | **Nulle** | Aucun projet à lancer |
| Testabilité | **Nulle** | Aucun code, aucun test, aucun outil |
| Outillage | **Absent** | Rien d'installé ni de décidé |
| Configuration | **Absente** | Aucun fichier de configuration, aucune variable |
| Hygiène du dépôt | **Corrigée** | `.gitignore` créé et vérifié |
| Documentation opérationnelle | **Présente** | `docs/` organisé en 7 catégories |
| Prérequis produit | **Non résolus** | Règles métier, actifs et droits manquants |
| Prérequis d'infrastructure | **Non résolus** | Q-606, Q-607, Q-505, Q-604 ouverts |

### Verdict

**Le projet n'est pas techniquement prêt pour l'implémentation.**

Il est en revanche **techniquement compris** : l'audit établit avec preuves
qu'il n'existe aucun code, aucune configuration et aucune dépendance, et
identifie précisément ce qui manque.

**Le projet est prêt pour l'amorçage technique (G5-a)**, à condition que les
choix techniques de §15 soient arbitrés au préalable.

---

## 18. Recommandations pour la Phase D

### Priorité 1 — Arbitrer avant toute installation

1. Trancher les neuf décisions de §15, en commençant par le bundler et le
   gestionnaire de paquets.
2. Ne pas installer d'outillage avant arbitrage : une installation par défaut
   reviendrait à décider silencieusement.

### Priorité 2 — Résoudre les prérequis bloquants

3. Faire valider les livrables du Sprint 01 et confirmer ou corriger
   D-52/SRC-108.
4. Obtenir les règles métier de Vina (Q-101 à Q-115).
5. Obtenir les actifs et leurs droits (Q-113, Q-304, Q-307).
6. Arbitrer Q-606, Q-607 et Q-505.

### Priorité 3 — Amorcer proprement

7. Ouvrir **G5-a uniquement**, avec un périmètre d'amorçage explicite :
   manifeste, configuration, structure, lint.
8. Créer un `README.md` technique à la racine dès l'amorçage.
9. Créer un `.env.example` dès que les noms de variables sont confirmés.

### Priorité 4 — Prévoir les contraintes d'environnement

10. **Prévoir un environnement disposant d'un navigateur** pour les tests
    visuels, responsive, d'accessibilité et de performance. L'environnement
    actuel n'en dispose pas : ces contrôles sont impossibles ici.
11. Prévoir un accès aux documentations officielles, ou accepter que la
    recherche technique passe par `api.github.com` et les registres npm/PyPI.
12. Vérifier la portée des jetons GitHub présents dans l'environnement.

### Priorité 5 — Exploiter les capacités natives

13. **Node 22 fournit un runner de tests natif (`node:test`) et une
    exécution TypeScript native, tous deux vérifiés fonctionnels.** Ces
    capacités peuvent réduire le besoin d'installation. C'est une piste à
    examiner lors de l'arbitrage, pas une décision prise.

### Ce qu'il ne faut pas faire

- Ne pas créer de tests pour des fonctionnalités non implémentées.
- Ne pas installer de dépendances « au cas où ».
- Ne pas présenter un contrôle impossible comme réussi.
- Ne pas confondre technologie disponible et technologie nécessaire.
- Ne pas ouvrir de Pull Request ni fusionner.

---

## 19. Sources et traçabilité

| Source | Usage |
|---|---|
| `git status`, `git log`, `git ls-remote`, `git rev-parse` | État Git (§3) |
| `git ls-files`, `find`, histogramme d'extensions | Inventaire (§4) |
| `node --version`, `npm --version`, `python3 --version`, etc. | Versions (§6) |
| `npm view` (version, license, engines, time.modified, dist.unpackedSize) | Recherche ciblée (§7) |
| `npm run …`, `npm test`, `npm install` | Commandes (§9, §10) |
| `git check-ignore` | Vérification du `.gitignore` (§14) |
| Sondages Node 22 (`node:test`, `--experimental-strip-types`, `node:sqlite`) | Capacités (§12) |
| `DECISIONS_ET_DIRECTIVES.md` (D-20, D-27 à D-31) | Stack décidée et documents Digital Experience (§5, §15) |
| `DEPENDENCY_POLICY.md` §5 | Choix techniques non arbitrés (§15) |
| `PHASE_B_REPORT.md` | Constat de départ (§13) |
