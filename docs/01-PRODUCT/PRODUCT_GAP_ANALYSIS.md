# Analyse des lacunes — ANBS’ Créart

**Version :** 1.0 — phase F
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Prérequis :** [`PRODUCT_BACKLOG_AUDIT.md`](PRODUCT_BACKLOG_AUDIT.md)
**Livrables de référence :** systèmes Digital Experience (`docs/02-DESIGN/`)

> **Règle.** Une lacune est un écart entre ce dont le produit a besoin et ce
> que le backlog couvre. Ce document identifie les lacunes et propose des
> corrections. **Aucune nouvelle User Story n’est intégrée au périmètre sans
> validation humaine.** Les propositions sont présentées comme des décisions à
> prendre.

---

## 1. Méthode

### 1.1 Sources examinées

| Source | Usage |
|---|---|
| Backlog P2-B01 à P2-B13 | Périmètre fonctionnel |
| Parcours utilisateurs (`04-ux/PARCOURS_UTILISATEURS.md`) | Couverture de bout en bout |
| Spécifications pages (`04-ux/SPECIFICATIONS_PAGES.md`) | Pages et états |
| Modèle de données (`05-architecture/MODELE_DONNEES.md`) | Entités et relations |
| Sécurité (`05-architecture/SECURITE_CONFIDENTIALITE.md`) | Autorisations, médias |
| Exigences transverses (`06-qualite/EXIGENCES_TRANSVERSES.md`) | Qualité, performance, a11y |
| Digital Experience Design System | Tokens, composants, hiérarchie |
| Digital Experience UX & Quality System | Parcours, états, feedback, quality gates |
| Digital Experience 3D & Motion Engineering System | Motion, scroll, performance |
| Code actuel (`src/`) | Ce qui existe réellement |

### 1.2 Classification

| Urgence | Définition |
|---|---|
| **Bloquante** | Empêche un parcours central ou une story de démarrer |
| **Importante** | Dégrade significativement la qualité ou la cohérence |
| **Modérée** | À traiter dans le sprint concerné |
| **Faible** | Amélioration, peut être reportée |

### 1.3 Incidence MVP

| Catégorie | Définition |
|---|---|
| **Nécessaire** | Sans quoi la MVP n’est pas exploitable |
| **Reportable** | Utile mais non bloquant pour la première version |
| **Hors MVP** | Évolution postérieure |

---

## 2. Lacunes fonctionnelles

### L-F01 — Page de récapitulatif stable non spécifiée

| Champ | Valeur |
|---|---|
| Domaine | Fonctionnel |
| Constat | D-42 exige un « récapitulatif stable » avant transmission WhatsApp, mais aucune story ne spécifie cette page : contenu, URL, durée de vie, accès. |
| Preuve | D-42/SRC-99 ; Q-203 ; `SPECIFICATIONS_ET_BACKLOG.md` §2 (ligne WhatsApp) |
| Conséquence | Sans page stable, le repli texte + liens (Q-206) devient le seul canal, et l’expérience visuelle promue n’est pas réalisée. |
| Urgence | **Importante** |
| Proposition | Spécifier la page de récapitulatif : URL stable, contenu (articles, variantes, quantités, prix validés ou masqués, références), durée de conservation, accès par lien signé ou identifiant opaque. |
| Story concernée | P2-B06 (demande) ou nouvelle story proposée |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Oui — nouvelle story ou extension de P2-B06 |

### L-F02 — Absence de confirmation côté client après envoi

| Champ | Valeur |
|---|---|
| Domaine | Fonctionnel |
| Constat | Le parcours s’arrête à l’ouverture de WhatsApp. Rien ne dit au client ce qui se passe ensuite : attente, délai, prochaine étape. |
| Preuve | `01_3_PERSONNALISATION_UX.md` §3 (parcours en 8 étapes) ; aucun état « demande envoyée » documenté |
| Conséquence | Le client ne sait pas si sa demande est partie, ni quoi faire s’il n’a pas de réponse. |
| Urgence | **Importante** |
| Proposition | Ajouter un état « demande préparée / transmise » avec message explicite : « Votre demande est prête. Envoyez le message pour la transmettre. Vina vous répondra sur WhatsApp. » |
| Story concernée | P2-B05 (extension) |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non — amélioration d’une story existante |

### L-F03 — Gestion des demandes introuvables ou expirées

| Champ | Valeur |
|---|---|
| Domaine | Fonctionnel |
| Constat | Aucune story ne prévoit le cas où un lien de récapitulatif ou une demande n’existe plus. |
| Preuve | `SPRINT_02` §3 (états de l’administration : « demande introuvable » mentionné, mais pas côté client) |
| Conséquence | Un client avec un lien expiré tombe sur une page d’erreur générique. |
| Urgence | Modérée |
| Proposition | Prévoir un état « demande introuvable » côté client avec message et action de retour. |
| Story concernée | P2-B06 |
| Incidence MVP | Reportable |
| Validation humaine | Non |

### L-F04 — Mentions légales et politique de confidentialité

| Champ | Valeur |
|---|---|
| Domaine | Fonctionnel / juridique |
| Constat | Aucune story ne prévoit les pages légales. Q-505 (analyse juridique) est ouvert. |
| Preuve | Q-505 ; `SECURITE_CONFIDENTIALITE.md` ; absence dans le backlog |
| Conséquence | Un site public sans mentions légales ni politique de confidentialité ne peut pas être mis en production dans un cadre conforme. |
| Urgence | **Bloquante pour la production** |
| Proposition | Ajouter deux pages (mentions légales, politique de confidentialité) avec contenu à fournir par le porteur après analyse juridique. |
| Story concernée | Nouvelle story proposée (P2-B14 ?) |
| Incidence MVP | **Nécessaire avant production** |
| Validation humaine | Oui — nouvelle story + contenu juridique |

### L-F05 — Page 404 et erreurs globales

| Champ | Valeur |
|---|---|
| Domaine | Fonctionnel / UX |
| Constat | Une page 404 existe dans le code (`NotFoundPage`), mais elle n’est pas dans le backlog et n’a pas de critères. |
| Preuve | `src/pages/NotFoundPage.tsx` ; absence dans le backlog |
| Conséquence | Faible — la page existe, mais sans spécification ni test. |
| Urgence | Faible |
| Proposition | Documenter la page 404 comme critère transversal (P2-B10). |
| Story concernée | P2-B10 |
| Incidence MVP | Nécessaire (déjà présente) |
| Validation humaine | Non |

### L-F06 — Gestion des états vides du catalogue

| Champ | Valeur |
|---|---|
| Domaine | Fonctionnel / UX |
| Constat | Aucune story ne spécifie ce qui s’affiche quand le catalogue est vide (aucune création publiée). |
| Preuve | `01_2_CATALOGUE.md` (structure) ; aucun état vide documenté |
| Conséquence | Un visiteur qui arrive avant la première publication voit une page blanche ou une erreur. |
| Urgence | **Importante** |
| Proposition | Prévoir un état vide explicite : « Les créations arrivent bientôt » avec appel à la personnalisation. |
| Story concernée | P2-B02 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

---

## 3. Lacunes techniques

### L-T01 — Modèle de données non implémenté

| Champ | Valeur |
|---|---|
| Domaine | Technique |
| Constat | Le modèle conceptuel existe (`MODELE_DONNEES.md`), mais aucune migration, aucun schéma réel, aucune table. |
| Preuve | `05-architecture/MODELE_DONNEES.md` ; absence de fichiers SQL dans le dépôt |
| Conséquence | **Toutes** les stories de données (catalogue, panier, demande, admin) sont bloquées. |
| Urgence | **Bloquante** |
| Proposition | Créer les migrations Supabase : catégories, créations, variantes, médias, paniers, lignes, demandes, comptes, rôles, paramètres, événements d’audit. |
| Story concernée | Nouvelle story technique proposée (P2-B15 ?) ou prérequis de P2-B02 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Oui — nouvelle story technique |

### L-T02 — Couche API non spécifiée

| Champ | Valeur |
|---|---|
| Domaine | Technique |
| Constat | Aucune story ne spécifie les endpoints, les contrats, les erreurs, l’authentification des appels. |
| Preuve | Absence dans le backlog ; `SPRINT_02` mentionne des concepts mais pas d’API |
| Conséquence | Le frontend ne peut pas être développé contre un contrat stable. |
| Urgence | **Bloquante** |
| Proposition | Spécifier les endpoints par domaine : catalogue (lecture publique), panier (lecture/écriture authentifiée), demande (création), admin (CRUD). |
| Story concernée | Nouvelle story technique proposée |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Oui |

### L-T03 — Authentification non implémentée

| Champ | Valeur |
|---|---|
| Domaine | Technique / sécurité |
| Constat | P2-B08 spécifie les rôles, mais rien n’est implémenté. Supabase Auth est retenu (D-27) mais non configuré. |
| Preuve | `src/` ne contient aucun code d’authentification |
| Conséquence | Panier serveur, demande, administration : tous bloqués. |
| Urgence | **Bloquante** |
| Proposition | Configurer Supabase Auth, sessions, rôles, récupération, révocation. |
| Story concernée | P2-B08 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Oui — dépend de Q-110 |

### L-T04 — Stratégie de médias non définie

| Champ | Valeur |
|---|---|
| Domaine | Technique |
| Constat | Aucune story ne spécifie : stockage (Supabase Storage ?), upload, droits, déclinaisons, CDN, formats, poids. |
| Preuve | `STRATEGIE_MEDIAS.md` (principes) ; absence de spécification technique |
| Conséquence | Le catalogue et la personnalisation (photo facultative) ne peuvent pas gérer les médias. |
| Urgence | **Importante** |
| Proposition | Spécifier : bucket public (catalogue) vs privé (références de demande), URL signées, formats acceptés, limites de poids, déclinaisons. |
| Story concernée | P2-B03 (extension) |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Oui — choix technique |

### L-T05 — Gestion des erreurs globale absente

| Champ | Valeur |
|---|---|
| Domaine | Technique / UX |
| Constat | Aucune error boundary React, aucune stratégie de gestion d’erreur réseau, aucun état « service indisponible ». |
| Preuve | `src/` ne contient aucune error boundary |
| Conséquence | Une erreur non gérée casse l’interface entière. |
| Urgence | **Importante** |
| Proposition | Ajouter une error boundary globale, des états d’erreur par domaine, un message « service indisponible » honnête. |
| Story concernée | P2-B10 (transverse) |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-T06 — Variables d’environnement et secrets

| Champ | Valeur |
|---|---|
| Domaine | Technique / sécurité |
| Constat | `.env.example` existe avec `VITE_WHATSAPP_DESTINATION`, mais aucune stratégie pour les secrets serveur (Supabase `service_role`, clés API). |
| Preuve | `.env.example` ; `SECURITE_CONFIDENTIALITE.md` |
| Conséquence | Risque d’exposition de secrets si la configuration n’est pas cadrée. |
| Urgence | **Importante** |
| Proposition | Documenter : variables publiques (`VITE_*`) vs serveur, jamais de `service_role` côté client, rotation, environnements séparés. |
| Story concernée | P2-B08 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-T07 — Absence de stratégie de tests d’intégration et E2E

| Champ | Valeur |
|---|---|
| Domaine | Technique / qualité |
| Constat | 36 tests (unitaires + composants), mais aucun test d’intégration (frontend ↔ API) ni E2E. |
| Preuve | `tests/` ; `vitest.config.ts` |
| Conséquence | Les parcours complets ne sont pas vérifiés. |
| Urgence | **Importante** |
| Proposition | Prévoir des tests d’intégration avec Supabase local (ou mock), et des tests E2E lorsque l’environnement le permet. |
| Story concernée | P2-B10 (transverse) |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-T08 — Absence de CI/CD

| Champ | Valeur |
|---|---|
| Domaine | Technique / exploitation |
| Constat | Aucun workflow GitHub Actions, aucune vérification automatique sur push. |
| Preuve | Absence de `.github/workflows/` |
| Conséquence | Les régressions ne sont détectées qu’au moment du commit local. |
| Urgence | Modérée |
| Proposition | Ajouter un workflow : typecheck, lint, test, build sur chaque push. |
| Story concernée | Nouvelle story technique proposée |
| Incidence MVP | Reportable |
| Validation humaine | Non |

---

## 4. Lacunes UX et visuelles

### L-U01 — Design tokens non finalisés

| Champ | Valeur |
|---|---|
| Domaine | UX / design |
| Constat | Les tokens CSS actuels (`--creart-*`) sont une « proposition de mise en œuvre » (Q-101). La palette, la typographie et les actifs ne sont pas validés. |
| Preuve | `src/styles/index.css` ; Q-101, Q-303, Q-305 |
| Conséquence | Le rendu visuel peut changer radicalement après validation de Vina. |
| Urgence | **Importante** |
| Proposition | Centraliser les tokens dans un fichier unique, documenter leur statut (proposition vs validé), prévoir leur remplacement sans casser les composants. |
| Story concernée | P2-B10 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Oui — validation métier de la palette |

### L-U02 — Bibliothèque de composants absente

| Champ | Valeur |
|---|---|
| Domaine | UX / design |
| Constat | Un seul composant métier existe (`PersonalizationForm`). Pas de boutons, cartes, champs, modales, etc. réutilisables. |
| Preuve | `src/components/` |
| Conséquence | Chaque nouvelle page réinventera ses propres styles. |
| Urgence | **Importante** |
| Proposition | Créer des primitives réutilisables (Button, Field, Card, Container, Stack) selon l’Atomic Design du Design System. |
| Story concernée | Nouvelle story technique proposée |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-U03 — Navigation et architecture de l’information non implémentées

| Champ | Valeur |
|---|---|
| Domaine | UX |
| Constat | Deux pages seulement (accueil, personnalisation). Pas de catalogue, pas de fiches, pas de panier, pas de demande. |
| Preuve | `src/app/routes.tsx` |
| Conséquence | Le parcours principal n’existe pas encore. |
| Urgence | **Bloquante pour le parcours** |
| Proposition | Implémenter la navigation selon `ARCHITECTURE_INFORMATION.md`. |
| Story concernée | P2-B02, P2-B04, P2-B06 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-U04 — États de chargement et squelettes absents

| Champ | Valeur |
|---|---|
| Domaine | UX |
| Constat | Aucun état de chargement, aucun squelette, aucun indicateur de progression. |
| Preuve | `src/` |
| Conséquence | L’interface peut sembler bloquée pendant les appels réseau. |
| Urgence | Modérée |
| Proposition | Prévoir des états de chargement par domaine (catalogue, panier, demande). |
| Story concernée | P2-B10 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-U05 — Accessibilité non auditée

| Champ | Valeur |
|---|---|
| Domaine | UX / qualité |
| Constat | La structure est sémantique, mais aucun audit (clavier, contrastes, lecteur d’écran, reflow). |
| Preuve | Phase E : 3 critères non vérifiés faute de navigateur |
| Conséquence | La conformité WCAG 2.2 AA n’est ni établie ni réfutée. |
| Urgence | **Importante** |
| Proposition | Audit automatisé (axe-core) + manuel dans un environnement avec navigateur. |
| Story concernée | P2-B10 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-U06 — Motion et scroll narratif non planifiés

| Champ | Valeur |
|---|---|
| Domaine | UX / motion |
| Constat | Le système 3D & Motion Engineering définit une hiérarchie du mouvement, mais aucune story ne planifie son application. |
| Preuve | `DIGITAL_EXPERIENCE_3D_MOTION_ENGINEERING_SYSTEM.md` ; absence dans le backlog |
| Conséquence | Soit le motion est ignoré (expérience plate), soit il est ajouté artificiellement (risque de compromettre la clarté). |
| Urgence | Modérée |
| Proposition | Définir une stratégie motion progressive : transitions d’état d’abord, scroll narratif ensuite, uniquement là où c’est justifié. Respecter `prefers-reduced-motion`. |
| Story concernée | P2-B10 (extension) |
| Incidence MVP | Reportable |
| Validation humaine | Oui — choix d’expérience |

### L-U07 — Responsive non vérifié

| Champ | Valeur |
|---|---|
| Domaine | UX |
| Constat | Aucune vérification sur mobile, tablette, desktop. |
| Preuve | Phase E : critère 10 non vérifié |
| Conséquence | Des débordements ou superpositions peuvent exister. |
| Urgence | **Importante** |
| Proposition | Vérification responsive dans chaque sprint touchant l’interface. |
| Story concernée | P2-B10 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

---

## 5. Lacunes qualité

### L-Q01 — Budgets de performance non définis

| Champ | Valeur |
|---|---|
| Domaine | Qualité |
| Constat | Les cibles EXQ-PERF-01 à 05 existent, mais aucun budget mesuré, aucun outil de mesure en place. |
| Preuve | `QUALITY_PLAN.md` §2.2 ; absence de Lighthouse/CI |
| Conséquence | La performance n’est pas suivie. |
| Urgence | Modérée |
| Proposition | Définir des budgets par type de page, mesurer en CI, alerter en cas de dépassement. |
| Story concernée | P2-B10 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-Q02 — SEO non planifié

| Champ | Valeur |
|---|---|
| Domaine | Qualité |
| Constat | Aucune story ne prévoit : sitemap, robots.txt, métadonnées, données structurées, URLs. |
| Preuve | `index.html` a un titre et une description, mais rien d’autre |
| Conséquence | Le référencement naturel est compromis. |
| Urgence | Modérée |
| Proposition | Ajouter un socle SEO : sitemap, robots, métadonnées par page, données structurées `Product` pour les fiches. |
| Story concernée | Nouvelle story proposée ou P2-B10 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-Q03 — Tests visuels absents

| Champ | Valeur |
|---|---|
| Domaine | Qualité |
| Constat | Aucun test de régression visuelle, aucune capture automatisée. |
| Preuve | Phase E : aucun navigateur |
| Conséquence | Les défauts visuels passent inaperçus. |
| Urgence | Modérée |
| Proposition | Prévoir des tests visuels (Playwright) lorsque l’environnement le permet. |
| Story concernée | P2-B10 |
| Incidence MVP | Reportable |
| Validation humaine | Non |

### L-Q04 — Sécurité non testée

| Champ | Valeur |
|---|---|
| Domaine | Qualité / sécurité |
| Constat | Aucun test allow/deny, aucun test de permissions, aucun test d’exposition de secrets. |
| Preuve | Phase E : N-11 non exécuté |
| Conséquence | Les autorisations ne sont pas vérifiées. |
| Urgence | **Importante** |
| Proposition | Prévoir des tests de permissions par rôle (visiteur, client, Vina, admin technique). |
| Story concernée | P2-B08 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

---

## 6. Lacunes opérationnelles

### L-O01 — Runbook d’exploitation absent

| Champ | Valeur |
|---|---|
| Domaine | Opérationnel |
| Constat | `SPRINT_03` propose un runbook minimal, mais rien n’est implémenté ni documenté dans `docs/`. |
| Preuve | `SPRINT_03` §3.2 ; absence dans `docs/` |
| Conséquence | En cas d’incident, aucune procédure. |
| Urgence | Modérée |
| Proposition | Rédiger un runbook : démarrage, arrêt, sauvegarde, restauration, incident, contacts. |
| Story concernée | P2-B11 |
| Incidence MVP | **Nécessaire avant production** |
| Validation humaine | Oui — contenu opérationnel |

### L-O02 — Sauvegardes non implémentées

| Champ | Valeur |
|---|---|
| Domaine | Opérationnel |
| Constat | Q-604 ouvert, aucune sauvegarde configurée, aucun test de restauration. |
| Preuve | Q-604 ; `QUALITY_PLAN.md` §5.6 |
| Conséquence | Perte de données possible. |
| Urgence | **Importante** |
| Proposition | Configurer les sauvegardes Supabase, documenter RPO/RTO, tester la restauration dans un environnement autorisé. |
| Story concernée | P2-B11 |
| Incidence MVP | **Nécessaire avant production** |
| Validation humaine | Oui — Q-604 |

### L-O03 — Administration mobile non vérifiée

| Champ | Valeur |
|---|---|
| Domaine | Opérationnel |
| Constat | L’administration est pensée mobile-first (`ADMINISTRATION_MOBILE.md`), mais rien n’est implémenté ni vérifié. |
| Preuve | `04-ux/ADMINISTRATION_MOBILE.md` ; absence de code admin |
| Conséquence | Vina ne pourra pas gérer le catalogue depuis son téléphone. |
| Urgence | **Importante** |
| Proposition | Implémenter l’administration mobile-first et la vérifier sur mobile. |
| Story concernée | P2-B06 |
| Incidence MVP | **Nécessaire** |
| Validation humaine | Non |

### L-O04 — Formation et documentation utilisateur absentes

| Champ | Valeur |
|---|---|
| Domaine | Opérationnel |
| Constat | Aucun guide pour Vina (gestion catalogue, médias, demandes, statuts). |
| Preuve | Absence dans `docs/` |
| Conséquence | Vina devra deviner comment utiliser l’administration. |
| Urgence | Modérée |
| Proposition | Rédiger un guide d’administration concis. |
| Story concernée | P2-B06 (extension) |
| Incidence MVP | Reportable |
| Validation humaine | Non |

---

## 7. Synthèse des lacunes

### 7.1 Par domaine

| Domaine | Bloquante | Importante | Modérée | Faible | Total |
|---|---:|---:|---:|---:|---:|
| Fonctionnel | 1 | 3 | 1 | 1 | 6 |
| Technique | 3 | 4 | 1 | 0 | 8 |
| UX / visuel | 1 | 4 | 2 | 0 | 7 |
| Qualité | 0 | 2 | 2 | 0 | 4 |
| Opérationnel | 0 | 2 | 2 | 0 | 4 |
| **Total** | **5** | **15** | **8** | **1** | **29** |

### 7.2 Par incidence MVP

| Incidence | Nombre |
|---|---:|
| Nécessaire | 21 |
| Reportable | 7 |
| Hors MVP | 1 |

### 7.3 Lacunes nécessitant une nouvelle User Story

| Lacune | Proposition | Validation requise |
|---|---|---|
| L-T01 | Story technique : modèle de données et migrations | Oui |
| L-T02 | Story technique : couche API | Oui |
| L-U02 | Story technique : bibliothèque de composants | Oui |
| L-T08 | Story technique : CI/CD | Oui |
| L-F04 | Story fonctionnelle : mentions légales et confidentialité | Oui |
| L-Q02 | Story fonctionnelle : socle SEO | Oui |

### 7.4 Lacunes traitables par clarification d’une story existante

| Lacune | Story | Action |
|---|---|---|
| L-F02 | P2-B05 | Ajouter l’état « demande préparée / transmise » |
| L-F03 | P2-B06 | Ajouter l’état « demande introuvable » |
| L-F06 | P2-B02 | Ajouter l’état vide du catalogue |
| L-T04 | P2-B03 | Spécifier la stratégie de médias |
| L-T05 | P2-B10 | Ajouter l’error boundary et les états d’erreur |
| L-T06 | P2-B08 | Documenter la gestion des secrets |
| L-U01 | P2-B10 | Centraliser et documenter les tokens |
| L-U04 | P2-B10 | Ajouter les états de chargement |
| L-U05 | P2-B10 | Planifier l’audit d’accessibilité |
| L-U07 | P2-B10 | Planifier la vérification responsive |
| L-Q01 | P2-B10 | Définir les budgets de performance |
| L-Q04 | P2-B08 | Ajouter les tests de permissions |
| L-O01 | P2-B11 | Rédiger le runbook |
| L-O03 | P2-B06 | Implémenter l’admin mobile-first |
| L-O04 | P2-B06 | Ajouter le guide d’administration |

---

## 8. Décisions validées

**Statut : validées par le porteur le 26 décembre 2026 (UTC) — phase F.**

| # | Décision | Résolution | Effet |
|---|---|---|---|
| D-F01 | Intégrer les 7 stories techniques proposées (modèle de données, API, environnements/secrets, composants, CI/CD, SEO, mentions légales) ? | **Validée — intégration complète** | Les 7 stories deviennent P2-B15 à P2-B21 et intègrent le backlog opérationnel |
| D-F02 | Transformer P2-B10 en critères transversaux + audit final ? | **Validée** | P2-B10 devient un ensemble de critères appliqués à chaque story, avec un audit final en Sprint 7 |
| D-F03 | Mettre à jour D-20 pour réintégrer les documents Digital Experience ? | **Validée** | Les trois systèmes Digital Experience sont applicables. D-20 est supersédé par la présente décision. Voir §8.1. |
| D-F04 | Traiter P2-B09 (suivi financier) comme procédure opérationnelle plutôt que story de code ? | **Validée** | P2-B09 devient une procédure opérationnelle documentée, pas une story de développement |
| D-F05 | Marquer P2-B01 comme prérequis satisfait ? | **Validée** | P2-B01 est marqué « prérequis satisfait » et sort du plan de sprints |

### 8.1 Mise à jour de D-20 — réintégration des systèmes Digital Experience

**Décision D-20 (historique) :** les documents Digital Experience étaient « mis de côté ».

**Décision phase F (D-F03) :** le porteur les réintroduit explicitement. Ils sont applicables comme référentiels de conception.

**Conséquences :**

- Les trois documents sont copiés dans `docs/02-DESIGN/` et font foi pour la conception.
- Leurs principes s’appliquent à chaque sprint touchant l’interface :
  - **Design System** : tokens, hiérarchie, composants réutilisables, états.
  - **UX & Quality System** : intention, parcours, feedback, états, quality gates.
  - **3D & Motion Engineering System** : motion comme architecture, hiérarchie du mouvement, `prefers-reduced-motion`.
- Le registre `Recherche documentaire/00-pilotage/REGISTRE_DECISIONS.md` **n’est pas modifié** (archive intacte). La présente décision fait foi dans `docs/`.

**Limite :** la sophistication visuelle ne doit jamais compromettre la clarté, la stabilité, l’accessibilité ou la performance. Le motion est construit progressivement, jamais imposé artificiellement.

### 8.2 Nouveau périmètre MVP

Le périmètre MVP est enrichi des 7 stories techniques intégrées :

| ID | Titre | Sprint | Type |
|---|---|---|---|
| P2-B15 | Modèle de données et migrations | 1 | Technique |
| P2-B16 | Couche API | 1 | Technique |
| P2-B17 | Environnements et secrets | 1 | Technique |
| P2-B18 | Bibliothèque de composants | 2 | Technique |
| P2-B19 | CI/CD | 7 | Technique |
| P2-B20 | Socle SEO | 3 | Technique |
| P2-B21 | Mentions légales et confidentialité | 7 | Fonctionnel / juridique |

Voir [`MVP_SCOPE.md`](MVP_SCOPE.md) §1bis pour le périmètre complet.

---

## 9. Sources

- [`PRODUCT_BACKLOG_AUDIT.md`](PRODUCT_BACKLOG_AUDIT.md) — audit du backlog.
- [`MVP_SCOPE.md`](MVP_SCOPE.md) — périmètre MVP.
- [`../02-DESIGN/DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md`](../02-DESIGN/DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md) — Design System.
- [`../02-DESIGN/DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md`](../02-DESIGN/DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md) — UX & Quality System.
- [`../02-DESIGN/DIGITAL_EXPERIENCE_3D_MOTION_ENGINEERING_SYSTEM.md`](../02-DESIGN/DIGITAL_EXPERIENCE_3D_MOTION_ENGINEERING_SYSTEM.md) — 3D & Motion Engineering System.
- `Recherche documentaire/04-ux/PARCOURS_UTILISATEURS.md` — parcours.
- `Recherche documentaire/04-ux/SPECIFICATIONS_PAGES.md` — pages.
- `Recherche documentaire/05-architecture/MODELE_DONNEES.md` — modèle de données.
- `Recherche documentaire/05-architecture/SECURITE_CONFIDENTIALITE.md` — sécurité.
- `Recherche documentaire/06-qualite/EXIGENCES_TRANSVERSES.md` — exigences transverses.
- [`../04-QUALITY/TEST_AND_ISSUE_REGISTER.md`](../04-QUALITY/TEST_AND_ISSUE_REGISTER.md) — registre des tests.
