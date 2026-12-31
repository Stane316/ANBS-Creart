# Plan officiel des sprints — ANBS’ Créart

**Version :** 1.0 — phase F
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Roadmap :** [`DEVELOPMENT_ROADMAP.md`](DEVELOPMENT_ROADMAP.md)
**Suivi :** [`SPRINT_TRACKING.md`](SPRINT_TRACKING.md)

> **Règle.** Ce plan organise l’exécution du Product Backlog. Il ne modifie pas
> le périmètre. Les stories marquées « proposée » nécessitent une validation
> humaine avant adoption (voir
> [`PRODUCT_GAP_ANALYSIS.md`](../01-PRODUCT/PRODUCT_GAP_ANALYSIS.md) §8).

---

## 1. Vue d’ensemble

**Décisions validées (D-F01 à D-F05) intégrées le 26 décembre 2026 (UTC).**

| # | Nom | Stories | Prérequis | Statut |
|---|---|---|---|---|
| 1 | Socle de données et d’authentification | P2-B08, P2-B15, P2-B16, P2-B17 | Aucun | **Planifié — en cours** |
| 2 | Design system et composants | P2-B18 + critères transversaux P2-B10 | Sprint 1 | Planifié |
| 3 | Catalogue et médias | P2-B02, P2-B03, P2-B20 | Sprint 2 | Planifié |
| 4 | Panier et demande | P2-B04, P2-B05, P2-B06 (partielle) | Sprint 3 | Planifié |
| 5 | Administration | P2-B06 (reste) + procédure P2-B09 | Sprint 4 | Planifié |
| 6 | Transmission WhatsApp | P2-B07 | Sprint 4 | Planifié |
| 7 | Exploitation et déploiement | P2-B11, P2-B12, P2-B19, P2-B21 | Sprint 6 | Planifié |

**Notes :**

- P2-B01 est un **prérequis satisfait** (D-F05) — pas de sprint.
- P2-B09 est une **procédure opérationnelle** (D-F04) — documentée, pas de code.
- P2-B10 est un ensemble de **critères transversaux** (D-F02) — appliqués à chaque story, audit final en Sprint 7.
- Les systèmes Digital Experience sont **applicables** (D-F03) — voir `docs/02-DESIGN/`.

---

## 2. SPRINT 1 — Socle de données et d’authentification

### A. Identification

| Champ | Valeur |
|---|---|
| Numéro | 1 |
| Nom | Socle de données et d’authentification |
| Position | Premier sprint d’implémentation |
| Priorité | Critique — débloque tout le reste |
| Statut initial | Planifié |

### B. Objectif

Avoir une base de données PostgreSQL (Supabase) avec un schéma versionné, une authentification fonctionnelle, des rôles définis et une couche API documentée, de sorte que toutes les stories suivantes puissent lire et écrire des données de manière sécurisée.

### C. User Stories affectées

| ID | Titre | Priorité | Valeur | Justification | Critères concernés |
|---|---|---|---|---|---|
| P2-B08 | Authentification, rôles et sécurité | Critique | Sécuriser l’accès aux données | Sans auth, ni panier, ni demande, ni admin | Matrice de permissions, médias publics/privés, secrets, journaux, révocation |
| P2-B15 | Modèle de données et migrations | Critique | Fondation de toutes les données | Aucune story ne porte le schéma | Schéma versionné, migrations réversibles, données de démonstration marquées |
| P2-B16 | Couche API | Critique | Contrat stable entre frontend et backend | Aucune story ne spécifie les endpoints | Endpoints documentés, erreurs typées, authentification, tests |
| P2-B17 | Environnements et secrets | Importante | Séparer dev/test/prod, protéger les secrets | Aucun secret ne doit être exposé | Variables documentées, `.env` ignoré, rotation, environnements séparés |

### D. Prérequis et dépendances

| Type | Élément | État |
|---|---|---|
| Sprint précédent | Aucun | — |
| Story dépendante | Aucune | — |
| Fondation technique | Socle frontend (phase D) | **Satisfait** |
| Décision validée | D-27 (Supabase + PostgreSQL) | **Satisfait** |
| Décision validée | D-34 (panier serveur) | **Satisfait** |
| Prérequis externe | Q-110 (qui administre) | **Ouvert** — modèle de rôles minimal en attendant |
| Prérequis externe | Q-606 (hébergement) | **Ouvert** — configuration locale possible |

### E. Tâches techniques indicatives

| Domaine | Tâches |
|---|---|
| Architecture | Schéma conceptuel → schéma réel ; conventions de nommage ; relations ; index |
| Données | Migrations Supabase ; seed de démonstration ; politiques RLS (Row Level Security) |
| API | Contrats par domaine ; erreurs typées ; pagination ; validation des entrées |
| Sécurité | Authentification Supabase ; sessions ; rôles ; refus par défaut ; aucun `service_role` côté client |
| Configuration | `.env.example` complet ; variables publiques vs serveur ; environnements |
| Tests | Tests d’intégration de base ; tests de permissions ; tests de migrations |

### F. Vérifications qualité

| Contrôle | Méthode |
|---|---|
| Fonctionnement | Migrations appliquées ; authentification testée ; endpoints répondent |
| Tests automatisés | Tests d’intégration ; tests de permissions |
| Régressions | Chaîne complète (`npm run verify`) |
| Sécurité | Aucun secret dans le code ; refus par défaut ; RLS actif |
| Stabilité | Build réussi ; typecheck ; lint |

### G. Critères de validation du sprint

- [ ] Le schéma de données est versionné et appliqué.
- [ ] L’authentification fonctionne (inscription, connexion, déconnexion, récupération).
- [ ] Les rôles sont définis et testés (visiteur, client, Vina, admin technique).
- [ ] Les endpoints de base répondent et sont documentés.
- [ ] Aucun secret n’est exposé côté client.
- [ ] Les politiques RLS refusent par défaut.
- [ ] La chaîne de vérification complète passe.
- [ ] Les données de démonstration sont marquées comme telles.

### H. Résultat attendu

Après ce sprint, le produit dispose d’une fondation de données et de sécurité sur laquelle toutes les fonctionnalités suivantes peuvent être construites. Un utilisateur peut se créer un compte, se connecter, et accéder uniquement aux ressources que son rôle autorise.

---

## 3. SPRINT 2 — Design system et composants

### A. Identification

| Champ | Valeur |
|---|---|
| Numéro | 2 |
| Nom | Design system et composants |
| Position | Deuxième sprint |
| Priorité | Importante — conditionne la cohérence de toute l’interface |
| Statut initial | Planifié |

### B. Objectif

Disposer d’une bibliothèque de composants réutilisables, accessibles et cohérents avec le Design System, utilisables par toutes les pages futures sans réinvention.

### C. User Stories affectées

| ID | Titre | Priorité | Valeur | Justification | Critères concernés |
|---|---|---|---|---|---|
| P2-B10 | UX, responsive et accessibilité (partielle) | Importante | Cohérence et accessibilité | Composants = fondation de l’UX | États, clavier, reflow, contrastes, mouvement réduit |
| **P2-B18** (proposée) | Bibliothèque de composants | Importante | Réutilisabilité | Aucune story ne porte les primitives | Primitives, composants, patterns, tests |

### D. Prérequis et dépendances

| Type | Élément | État |
|---|---|---|
| Sprint précédent | Sprint 1 | **Requis** (les composants de formulaire ont besoin de l’auth) |
| Fondation technique | Socle frontend | **Satisfait** |
| Décision validée | D-43 (Tailwind + CSS) | **Satisfait** |
| Référence | Digital Experience Design System | **Disponible** (docs/02-DESIGN/) |
| Prérequis externe | Q-101, Q-303, Q-305 (palette, typo) | **Ouvert** — tokens provisoires documentés |

### E. Tâches techniques indicatives

| Domaine | Tâches |
|---|---|
| Tokens | Centraliser les tokens (couleur, typo, spacing, radius, motion, breakpoints) ; documenter leur statut |
| Primitives | Container, Stack, Grid, Text, Heading, Button, Icon, Divider |
| Composants | Field, Select, Textarea, Card, Badge, Alert, Modal, Toast |
| États | Default, hover, focus, active, disabled, loading, success, error, empty |
| Accessibilité | Labels, focus visible, contrastes, clavier, `prefers-reduced-motion` |
| Tests | Tests de rendu et d’interaction pour chaque composant |

### F. Vérifications qualité

| Contrôle | Méthode |
|---|---|
| Fonctionnement | Chaque composant rendu et interactif |
| Tests automatisés | Tests de composants (vitest + testing-library) |
| Accessibilité | Structure sémantique ; `aria-*` ; focus visible |
| Responsive | Vérification sur 3 largeurs (si navigateur disponible) |
| Cohérence | Tokens utilisés partout ; aucune valeur arbitraire |

### G. Critères de validation du sprint

- [ ] Les tokens sont centralisés et documentés.
- [ ] Les primitives et composants sont créés et testés.
- [ ] Chaque composant a ses états définis.
- [ ] L’accessibilité est intégrée (labels, focus, contrastes).
- [ ] `prefers-reduced-motion` est respecté.
- [ ] La chaîne de vérification complète passe.
- [ ] Un guide de composants est rédigé.

### H. Résultat attendu

Après ce sprint, toute nouvelle page peut être construite en assemblant des composants existants, avec une cohérence visuelle et une accessibilité garanties dès la conception.

---

## 4. SPRINT 3 — Catalogue et médias

### A. Identification

| Champ | Valeur |
|---|---|
| Numéro | 3 |
| Nom | Catalogue et médias |
| Position | Troisième sprint |
| Priorité | Critique — cœur de l’offre |
| Statut initial | Planifié |

### B. Objectif

Afficher les créations avec leurs catégories, fiches détaillées et médias, en gérant les états vides, les erreurs et les droits, avec des données de démonstration clairement marquées en attendant le contenu réel.

### C. User Stories affectées

| ID | Titre | Priorité | Valeur | Justification | Critères concernés |
|---|---|---|---|---|---|
| P2-B02 | Catalogue, catégories et fiches | Critique | Cœur de l’offre | Sans catalogue, pas de produit | Taxonomie, fiches, prix validés ou masqués, disponibilité, variantes |
| P2-B03 | Inventaire et manifeste des médias | Importante | Médias avec droits | Sans médias, fiches incomplètes | Originaux, associations, droits, déclinaisons |

### D. Prérequis et dépendances

| Type | Élément | État |
|---|---|---|
| Sprint précédent | Sprint 2 | **Requis** |
| Story dépendante | P2-B08 (auth) | **Requis** (Sprint 1) |
| Décision validée | D-24 (types de création), D-25 (prix), D-35 (deux modes) | **Satisfait** |
| Prérequis externe | Q-101 à Q-106 (règles métier) | **Ouvert** — données de démonstration |
| Prérequis externe | Q-113 (médias et droits) | **Ouvert** — placeholders |

### E. Tâches techniques indicatives

| Domaine | Tâches |
|---|---|
| Données | Tables catégories, créations, variantes, médias ; relations ; index |
| API | Lecture publique du catalogue ; filtres ; pagination |
| Interface | Page catalogue ; page fiche ; composants de carte ; navigation |
| Médias | Upload ; stockage ; droits ; déclinaisons ; URL signées |
| États | Vide, chargement, erreur, indisponible |
| SEO | Métadonnées ; données structurées `Product` ; sitemap |
| Tests | Tests de rendu ; tests d’intégration ; tests des états |

### F. Vérifications qualité

| Contrôle | Méthode |
|---|---|
| Fonctionnement | Catalogue affiché ; fiches accessibles ; médias chargés |
| Tests automatisés | Tests de composants ; tests d’intégration |
| Régressions | Chaîne complète |
| Responsive | 3 largeurs |
| Accessibilité | Labels ; alternatives ; contrastes |
| SEO | Métadonnées ; sitemap ; robots |
| Performance | Poids des images ; lazy loading |

### G. Critères de validation du sprint

- [ ] Le catalogue affiche des créations avec catégories.
- [ ] Les fiches détaillées sont accessibles.
- [ ] Les médias sont affichés avec leurs droits documentés.
- [ ] L’état vide est explicite.
- [ ] Les prix sont masqués tant que Q-102 n’est pas résolu.
- [ ] Les données de démonstration sont marquées.
- [ ] Le SEO de base est en place.
- [ ] La chaîne de vérification complète passe.

### H. Résultat attendu

Après ce sprint, un visiteur peut parcourir les créations, consulter leurs détails et comprendre l’offre, même si le contenu réel attend encore la validation de Vina.

---

## 5. SPRINT 4 — Panier et demande

### A. Identification

| Champ | Valeur |
|---|---|
| Numéro | 4 |
| Nom | Panier et demande |
| Position | Quatrième sprint |
| Priorité | Critique — parcours de conversion |
| Statut initial | Planifié |

### B. Objectif

Permettre à un visiteur de sélectionner plusieurs créations, de préparer une demande structurée (personnalisation ou commande), et d’obtenir un récapitulatif stable prêt à transmettre.

### C. User Stories affectées

| ID | Titre | Priorité | Valeur | Justification | Critères concernés |
|---|---|---|---|---|---|
| P2-B04 | Panier serveur et persistance | Critique | Sélection multi-articles | Cœur du parcours | Lignes, variantes, quantités, identifiants, autorisations, instantanés |
| P2-B05 | Formulaire de personnalisation | Critique | Demande personnalisée | Déjà partiellement fait | Champs, références facultatives, consentement, sélecteur de lots |
| P2-B06 | Demande serveur (partielle) | Critique | Demande enregistrée | Sans demande, pas de suivi | Création serveur avant transmission, récapitulatif stable |

### D. Prérequis et dépendances

| Type | Élément | État |
|---|---|---|
| Sprint précédent | Sprint 3 | **Requis** |
| Story dépendante | P2-B02 (catalogue), P2-B08 (auth) | **Requis** |
| Décision validée | D-34 (panier serveur), D-36 (formulaire), D-42 (récapitulatif) | **Satisfait** |
| Prérequis externe | Q-205/Q-503 (mécanisme de demande) | **Ouvert** — à spécifier |
| Prérequis externe | Q-107 (champs exacts) | **Ouvert** — champs proposés |

### E. Tâches techniques indicatives

| Domaine | Tâches |
|---|---|
| Données | Tables paniers, lignes, demandes ; instantanés ; clé d’idempotence |
| API | Panier (CRUD), demande (création), récapitulatif (lecture) |
| Interface | Page panier ; page demande ; formulaire complet ; récapitulatif |
| Logique | Identifiant opaque ; autorisations ; fusion des lignes ; calculs (sans prix tant que Q-102 ouvert) |
| États | Vide, chargement, erreur, succès, indisponible |
| Tests | Tests de parcours ; tests d’intégration ; tests des cas limites |

### F. Vérifications qualité

| Contrôle | Méthode |
|---|---|
| Fonctionnement | Parcours complet : sélection → panier → demande → récapitulatif |
| Tests automatisés | Tests de composants ; tests d’intégration ; tests de parcours |
| Régressions | Chaîne complète |
| Responsive | 3 largeurs |
| Accessibilité | Formulaire ; erreurs ; focus |
| Performance | Pas de calcul lourd ; pas de requête inutile |

### G. Critères de validation du sprint

- [ ] Le panier persiste côté serveur.
- [ ] Le formulaire de personnalisation est complet.
- [ ] La demande est créée côté serveur avant transmission.
- [ ] Le récapitulatif stable est accessible par URL.
- [ ] Aucun statut de réception n’est déduit d’un clic.
- [ ] Les cas limites sont traités (panier vide, demande introuvable).
- [ ] La chaîne de vérification complète passe.

### H. Résultat attendu

Après ce sprint, un visiteur peut sélectionner des créations, préparer une demande complète et obtenir un récapitulatif stable, prêt à être transmis.

---

## 6. SPRINT 5 — Administration

### A. Identification

| Champ | Valeur |
|---|---|
| Numéro | 5 |
| Nom | Administration |
| Position | Cinquième sprint |
| Priorité | Critique — opérationnel pour Vina |
| Statut initial | Planifié |

### B. Objectif

Permettre à Vina de gérer le catalogue, les médias et les demandes depuis un téléphone, avec des statuts clairs, des actions d’annulation et une interface accessible.

### C. User Stories affectées

| ID | Titre | Priorité | Valeur | Justification | Critères concernés |
|---|---|---|---|---|---|
| P2-B06 | Demande serveur et administration (reste) | Critique | Suivi des demandes | Vina doit voir et traiter les demandes | Listes, détails, statuts, annulation, ventes validées |
| P2-B09 | Suivi financier manuel | Importante | Suivi hors site | Procédure manuelle, pas de code | Rubriques, règles, accès, conservation |

### D. Prérequis et dépendances

| Type | Élément | État |
|---|---|---|
| Sprint précédent | Sprint 4 | **Requis** |
| Story dépendante | P2-B04, P2-B06 (partielle), P2-B08 | **Requis** |
| Décision validée | D-05, D-26, D-38, D-39 | **Satisfait** |
| Prérequis externe | Q-112 (statuts), Q-108 (rubriques) | **Ouvert** — valeurs proposées |
| Prérequis externe | Q-110 (personnes admin) | **Ouvert** |

### E. Tâches techniques indicatives

| Domaine | Tâches |
|---|---|
| Interface | Liste des demandes ; détail ; gestion catalogue ; gestion médias |
| Logique | Statuts ; transitions ; annulation ; ventes validées |
| Sécurité | Rôles ; permissions ; refus par défaut |
| Mobile | Mobile-first ; cibles tactiles ; reflow |
| États | Vide, chargement, erreur, hors ligne, permission refusée, introuvable |
| Documentation | Guide d’administration |
| Tests | Tests de permissions ; tests de parcours admin |

### F. Vérifications qualité

| Contrôle | Méthode |
|---|---|
| Fonctionnement | Vina peut gérer catalogue, médias, demandes |
| Tests automatisés | Tests de permissions ; tests de composants |
| Régressions | Chaîne complète |
| Responsive | Mobile en priorité |
| Accessibilité | Clavier ; focus ; libellés |
| Sécurité | Aucun accès non autorisé |

### G. Critères de validation du sprint

- [ ] Vina peut voir la liste des demandes.
- [ ] Vina peut voir le détail d’une demande.
- [ ] Vina peut changer les statuts selon les règles validées.
- [ ] Vina peut annuler une demande.
- [ ] Vina peut gérer le catalogue et les médias.
- [ ] L’administration est utilisable sur mobile.
- [ ] Le guide d’administration est rédigé.
- [ ] La chaîne de vérification complète passe.

### H. Résultat attendu

Après ce sprint, Vina peut exploiter le produit de manière autonome depuis son téléphone : gérer les créations, les médias et suivre les demandes.

---

## 7. SPRINT 6 — Transmission WhatsApp

### A. Identification

| Champ | Valeur |
|---|---|
| Numéro | 6 |
| Nom | Transmission WhatsApp |
| Position | Sixième sprint |
| Priorité | Critique — canal de transmission |
| Statut initial | Planifié |

### B. Objectif

Permettre la transmission d’une demande via WhatsApp, avec un récapitulatif stable, un click-to-chat comme repli et, si Q-607 est résolu, une intégration Cloud API.

### C. User Stories affectées

| ID | Titre | Priorité | Valeur | Justification | Critères concernés |
|---|---|---|---|---|---|
| P2-B07 | Intégration WhatsApp | Critique | Canal de transmission | Sans transmission, pas de demande | Parcours Cloud API/click-to-chat, consentement, médias, webhooks, coûts, autorisations |

### D. Prérequis et dépendances

| Type | Élément | État |
|---|---|---|
| Sprint précédent | Sprint 4 | **Requis** |
| Story dépendante | P2-B06 (demande) | **Requis** |
| Décision validée | D-30 (Cloud API), D-42 (cadre) | **Satisfait** |
| Prérequis externe | Q-607 (configuration) | **Ouvert** — click-to-chat en repli |
| Prérequis externe | Q-201 (compte WhatsApp) | **Ouvert** |

### E. Tâches techniques indicatives

| Domaine | Tâches |
|---|---|
| Interface | Bouton de transmission ; état « demande prête » ; confirmation |
| Logique | Construction du message ; URL click-to-chat ; repli texte |
| Intégration | Cloud API (si Q-607 résolu) ; webhooks ; statuts |
| Consentement | Formulation ; preuve ; conservation |
| États | Succès, erreur, indisponible, repli |
| Tests | Tests de construction du message ; tests de repli |

### F. Vérifications qualité

| Contrôle | Méthode |
|---|---|
| Fonctionnement | Transmission via click-to-chat ; repli texte |
| Tests automatisés | Tests de construction ; tests de repli |
| Régressions | Chaîne complète |
| Accessibilité | Bouton ; focus ; annonce |
| Sécurité | Aucun secret exposé ; consentement |

### G. Critères de validation du sprint

- [ ] Le message est construit correctement.
- [ ] Le click-to-chat fonctionne.
- [ ] Le repli texte + liens est disponible.
- [ ] L’état « demande prête » est explicite.
- [ ] Aucun envoi automatique n’est déduit d’un clic.
- [ ] Le consentement est documenté.
- [ ] La chaîne de vérification complète passe.

### H. Résultat attendu

Après ce sprint, un visiteur peut transmettre sa demande via WhatsApp, avec un repli texte si l’application n’est pas disponible.

---

## 8. SPRINT 7 — Exploitation et déploiement

### A. Identification

| Champ | Valeur |
|---|---|
| Numéro | 7 |
| Nom | Exploitation et déploiement |
| Position | Septième sprint |
| Priorité | Critique — mise en production |
| Statut initial | Planifié |

### B. Objectif

Mettre le produit en production de manière sûre et maintenable : sauvegardes, runbook, performance, accessibilité, déploiement.

### C. User Stories affectées

| ID | Titre | Priorité | Valeur | Justification | Critères concernés |
|---|---|---|---|---|---|
| P2-B11 | Sauvegardes, export et portabilité | Critique | Continuité | Sans sauvegarde, risque de perte | Base + originaux, manifestes, droits, RPO/RTO |
| P2-B12 | Comparaison d’hébergement | Critique | Choix du fournisseur | Sans hébergement, pas de production | Comparaison, critères, sources datées, propriété des comptes |

### D. Prérequis et dépendances

| Type | Élément | État |
|---|---|---|
| Sprint précédent | Sprint 6 | **Requis** |
| Story dépendante | Toutes | **Requis** |
| Décision validée | D-41 (méthode d’hébergement) | **Satisfait** |
| Prérequis externe | Q-606 (fournisseur final) | **Ouvert** |
| Prérequis externe | Q-604 (RPO/RTO) | **Ouvert** |
| Prérequis externe | Q-505 (analyse juridique) | **Ouvert** |

### E. Tâches techniques indicatives

| Domaine | Tâches |
|---|---|
| Sauvegardes | Configuration Supabase ; exports ; conservation ; test de restauration |
| Runbook | Démarrage, arrêt, sauvegarde, restauration, incident, contacts |
| Performance | Budgets ; mesures ; optimisation ; Core Web Vitals |
| Accessibilité | Audit automatisé ; audit manuel ; corrections |
| SEO | Vérification finale ; sitemap ; robots ; métadonnées |
| Déploiement | Configuration ; CI/CD ; environnements ; domaine |
| Mentions légales | Pages ; contenu ; analyse juridique |

### F. Vérifications qualité

| Contrôle | Méthode |
|---|---|
| Fonctionnement | Production accessible ; parcours complets |
| Tests automatisés | Chaîne complète ; tests E2E si possible |
| Performance | Lighthouse ; Core Web Vitals ; budgets |
| Accessibilité | axe-core ; audit manuel |
| SEO | Vérification des pages ; sitemap ; robots |
| Sécurité | Audit ; secrets ; permissions |
| Exploitation | Runbook testé ; restauration testée |

### G. Critères de validation du sprint

- [ ] Les sauvegardes sont configurées et testées.
- [ ] Le runbook est rédigé et testé.
- [ ] Les budgets de performance sont mesurés et respectés.
- [ ] L’audit d’accessibilité est réalisé.
- [ ] Le SEO est vérifié.
- [ ] Le déploiement est réussi (si Q-606 résolu).
- [ ] Les mentions légales sont en place (si Q-505 résolu).
- [ ] La chaîne de vérification complète passe.

### H. Résultat attendu

Après ce sprint, le produit est en production, sauvegardé, documenté et maintenable. Vina peut l’exploiter en confiance.

---

## 9. Cohérence entre les sprints

| Sprint | Prépare | Dépend de |
|---|---|---|
| 1 | 2, 3, 4, 5, 6, 7 | — |
| 2 | 3, 4, 5, 6 | 1 |
| 3 | 4, 5 | 2 |
| 4 | 5, 6 | 3 |
| 5 | 7 | 4 |
| 6 | 7 | 4 |
| 7 | — | 5, 6 |

**Aucun cycle.** Chaque sprint prépare le suivant.

---

## 10. Ce qui n’est pas dans ce plan

| Élément | Raison |
|---|---|
| P2-B13 | Exclu — post-MVP |
| Paiement en ligne | Exclu — D-14 |
| Livraison automatisée | Exclu — Q-109 |
| Multilingue / multi-devises | Exclu — D-37 |
| CRM complet | Exclu — D-38, D-39 |
| Remises | Exclu — D-44 |
| 3D avancée | Optionnelle, non imposée |

---

## 11. Sources

- [`DEVELOPMENT_ROADMAP.md`](DEVELOPMENT_ROADMAP.md) — roadmap.
- [`PRODUCT_BACKLOG_AUDIT.md`](../01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md) — audit du backlog.
- [`PRODUCT_GAP_ANALYSIS.md`](../01-PRODUCT/PRODUCT_GAP_ANALYSIS.md) — analyse des lacunes.
- [`SPRINT_TRACKING.md`](SPRINT_TRACKING.md) — suivi centralisé.
- `Recherche documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md` — backlog de référence.
- `Recherche documentaire/08-partie-ii/ROADMAP_SPRINT_PLANNING.md` — roadmap documentaire.
