# Inventaire des sources et recherches — Partie I

**Version :** 1.4 — inventaire du transfert integral ANBS
**Date :** 25 décembre 2026 (Africa/Lagos) — directive D-51/SRC-107
**Statut :** inventaire réel du workspace et des recherches tracées ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 ; aucune action applicative
**Lecture :** « inventorié » ne signifie pas « lu intégralement ». Le niveau de consultation est indiqué pour chaque fichier.
> **Note de transition PARTIE II :** les sections 1 à 6 décrivent l’inventaire et les contrôles de la PARTIE I. La PARTIE II documentaire a ensuite été autorisée (SRC-98/D-32), ses recommandations validées (SRC-99/D-33 à D-43), son séquencement tracé (SRC-100/D-44) et G2/G3 validés (SRC-101/D-45). Les fichiers du dossier `08-partie-ii/`, dont le prompt Sprint 01 autorisé en G4 et les livrables de consolidation D-47/SRC-103, la validation D-48/SRC-104 et la clôture D-49/SRC-105, sont listés ou tracés dans la section 7 ; le Blueprint source reste intact.

## 1. Comptage et méthode

Au début de cette nouvelle passe, `/home/user` contenait **40 fichiers : 37 Markdown et 3 PNG**. Les deux livrables créés pour cette Partie I sont :

- `07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md` ;
- `07-synthese/INVENTAIRE_SOURCES_ET_RECHERCHES.md`.

Après leur création, le workspace contient donc **42 fichiers : 39 Markdown et 3 PNG**. Aucun fichier source antérieur n’a été supprimé, déplacé ou fusionné.

La nouvelle **directive stack SRC-97** est également tracée dans [REGISTRE_SOURCES.md](../00-pilotage/REGISTRE_SOURCES.md) : Supabase + PostgreSQL, React + TypeScript + Tailwind CSS/CSS, exclusion de Shopify et WordPress, WhatsApp Cloud API, Netlify/Vercel privilégiés pour le benchmark et Cloudflare comme comparateur. D-27 à D-31 et Q-606 à Q-608 sont reliés au référentiel global.

Le nouveau **PROMPT MAÎTRE ANBS’ Créart — Partie I** a été reçu dans la conversation ; il n’existe pas comme fichier distinct dans le workspace. Il est tracé comme **SRC-96** dans [REGISTRE_SOURCES.md](../00-pilotage/REGISTRE_SOURCES.md), avec les contradictions, divergences et points à vérifier CF-01, CF-02, CF-03, CF-04, CF-05, CF-06, CF-07 et CF-08 conservés dans le référentiel de consolidation.

Méthode : inventaire des fichiers, recherche de code/configurations, inspection de l’absence de dépôt Git, lecture des titres/en-têtes de tous les Markdown, puis lecture ciblée ou intégrale des sources nécessaires à la consolidation.

## 2. Sources locales réellement accessibles

### 2.1 Pilotage — `00-pilotage/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [AUDIT_CADRAGE_ANBS_CREART.md](../00-pilotage/AUDIT_CADRAGE_ANBS_CREART.md) | Sections 1 à 8 relues ; document historique | Vision, contradictions C-01 à C-04, actifs et cadrage |
| [JOURNAL_RECHERCHE.md](../00-pilotage/JOURNAL_RECHERCHE.md) | Lu intégralement | Travaux antérieurs, contrôles et limites |
| [PLAN_DIRECTEUR_RECHERCHE.md](../00-pilotage/PLAN_DIRECTEUR_RECHERCHE.md) | Sections 1 à 4 relues ; fin inventoriée | Phases, dépendances et gouvernance historique |
| [REGISTRE_DECISIONS.md](../00-pilotage/REGISTRE_DECISIONS.md) | Lu intégralement ; actualisé avec SRC-97 | D-01 à D-31, informations I-01 à I-04 et propositions |
| [REGISTRE_QUESTIONS_OUVERTES.md](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md) | Lu intégralement ; actualisé avec SRC-96/SRC-97 | 48 questions historiques, Q-606 à Q-608 et 8 repères CF |
| [REGISTRE_RISQUES.md](../00-pilotage/REGISTRE_RISQUES.md) | Lu intégralement ; actualisé avec SRC-97 | RSK-01 à RSK-21, sans nouveau risque numéroté |
| [REGISTRE_SOURCES.md](../00-pilotage/REGISTRE_SOURCES.md) | Lu intégralement ; SRC-96/SRC-97 ajoutés | SRC-01 à SRC-97, dates, URL et limites de lecture |

### 2.2 Cadrage — `01-cadrage/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [BILAN_PHASE_1.md](../01-cadrage/BILAN_PHASE_1.md) | Lu intégralement | Validation historique et réserves |
| [INVENTAIRE_ACTIFS.md](../01-cadrage/INVENTAIRE_ACTIFS.md) | Lu intégralement | Actifs réels, manquants et droits |
| [PROFILS_SCENARIOS.md](../01-cadrage/PROFILS_SCENARIOS.md) | Sections 1 à 7 relues ; document inventorié | Profils et scénarios clients/admin |
| [REGLES_METIER.md](../01-cadrage/REGLES_METIER.md) | Lu intégralement | Types d’offre, cycle de vie et R-01 à R-11 |

### 2.3 Commande — `02-commande/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [ETUDE_WHATSAPP.md](../02-commande/ETUDE_WHATSAPP.md) | Inventorié ; en-tête/titres examinés, non relu intégralement | Étude des options WhatsApp et limites |
| [SCENARIOS_PANIER.md](../02-commande/SCENARIOS_PANIER.md) | Inventorié ; en-tête/titres examinés, non relu intégralement | Scénarios de sélection et tests futurs |
| [SPECIFICATION_PANIER.md](../02-commande/SPECIFICATION_PANIER.md) | Inventorié ; en-tête/titres examinés, non relu intégralement | Panier serveur et cycle de demande |

**Réserve :** ces trois documents sont utilisés comme références inventoriées, pas comme preuve que leurs scénarios ont été exécutés. Leur lecture intégrale pourra être faite lors d’une étape ultérieure explicitement autorisée si nécessaire.

### 2.4 Marque — `03-marque/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [ETUDE_TYPOGRAPHIE.md](../03-marque/ETUDE_TYPOGRAPHIE.md) | Inventorié ; en-tête/titres examinés | Candidats typographiques et licences |
| [PLATEFORME_MARQUE.md](../03-marque/PLATEFORME_MARQUE.md) | Inventorié ; en-tête/titres examinés | Positionnement et promesse à valider |
| [STRATEGIE_MEDIAS.md](../03-marque/STRATEGIE_MEDIAS.md) | Inventorié ; en-tête/titres examinés | Photos/vidéos, droits et optimisation |
| [TERRITOIRES_CREATIFS.md](../03-marque/TERRITOIRES_CREATIFS.md) | Inventorié ; en-tête/titres examinés | T1/T2/T3 et palettes |

Moodboards PNG inventoriés, non utilisés comme photos produit :

- `03-marque/moodboards/T1_FIL_ET_TERRE.png` ;
- `03-marque/moodboards/T2_VIOLET_D_ATELIER.png` ;
- `03-marque/moodboards/T3_LIN_ET_ENCRE.png`.

### 2.5 UX — `04-ux/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [ADMINISTRATION_MOBILE.md](../04-ux/ADMINISTRATION_MOBILE.md) | Lu intégralement | Tâches, états, accessibilité et tests ADM-T |
| [ARCHITECTURE_INFORMATION.md](../04-ux/ARCHITECTURE_INFORMATION.md) | Inventorié ; en-tête/titres examinés | Arborescence et taxonomie |
| [MOTION_ET_INTERACTIONS.md](../04-ux/MOTION_ET_INTERACTIONS.md) | Inventorié ; en-tête/titres examinés | Motion, mouvement réduit et 3D |
| [PARCOURS_UTILISATEURS.md](../04-ux/PARCOURS_UTILISATEURS.md) | Inventorié ; en-tête/titres examinés | Parcours critiques et replis |
| [PERSONNALISATION.md](../04-ux/PERSONNALISATION.md) | Lu intégralement | Formulaire léger, champs et WhatsApp |
| [SPECIFICATIONS_PAGES.md](../04-ux/SPECIFICATIONS_PAGES.md) | Inventorié ; en-tête/titres examinés | Pages, cartes, fiches et états |

Les six documents sont des propositions UX non testées ; ils ne sont pas des maquettes validées ou du code.

### 2.6 Architecture — `05-architecture/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [COUTS_DEPENDENCIES.md](../05-architecture/COUTS_DEPENDENCIES.md) | Inventorié ; en-tête/titres examinés | Coûts, quotas et dépendances |
| [ETUDE_OPTIONS.md](../05-architecture/ETUDE_OPTIONS.md) | Sections 1 à 3 relues ; reste inventorié | Cinq familles d’architecture et scénarios |
| [MODELE_DONNEES.md](../05-architecture/MODELE_DONNEES.md) | Sections 1 à 5 relues ; reste inventorié | Modèle conceptuel, aucun SQL |
| [SECURITE_CONFIDENTIALITE.md](../05-architecture/SECURITE_CONFIDENTIALITE.md) | Inventorié ; en-tête/titres examinés | Autorisations, médias, secrets et obligations |

`05-architecture/ARCHITECTURE_CIBLE.md` est absent et ne doit pas être créé pour masquer cette absence.

### 2.7 Qualité — `06-qualite/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [EXIGENCES_TRANSVERSES.md](../06-qualite/EXIGENCES_TRANSVERSES.md) | Lu intégralement | Performance, SEO, WCAG, sécurité, sauvegardes et EXQ |
| [PLAN_VALIDATION.md](../06-qualite/PLAN_VALIDATION.md) | Lu intégralement | VAL et scénarios futurs non exécutés |

### 2.8 Synthèse — `07-synthese/`

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [BILAN_DECISIONS.md](../07-synthese/BILAN_DECISIONS.md) | Inventorié ; source de vérité secondaire historiquement présentée | 52 repères ARB et statuts |
| [BILAN_PROGRAMME.md](../07-synthese/BILAN_PROGRAMME.md) | Lu intégralement | Bilan des phases et préparation historique |
| [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md) | Lu intégralement ; actualisé avec SRC-97 | Source de vérité D-13 à D-31/SRC-95/SRC-97 |
| [EXIGENCES_MVP.md](../07-synthese/EXIGENCES_MVP.md) | Lu intégralement | MVP consolidé et critères |
| [REFERENTIEL_GLOBAL_PARTIE_I.md](REFERENTIEL_GLOBAL_PARTIE_I.md) | **Nouveau livrable de cette passe** | Consolidation, contradictions et arrêt |
| [INVENTAIRE_SOURCES_ET_RECHERCHES.md](INVENTAIRE_SOURCES_ET_RECHERCHES.md) | **Nouveau livrable de cette passe** | Présent inventaire et limites |

### 2.9 Racine et source initiale

| Fichier | Consultation dans cette passe | Usage |
|---|---|---|
| [INDEX.md](../INDEX.md) | Lu intégralement | Navigation et versions |
| [README.md](../README.md) | Lu intégralement | Point d’entrée et règles actuelles |
| [BLUEPRINT_ANBS_CREART.md](../../BLUEPRINT_ANBS_CREART.md) | Lecture intégrale antérieure tracée SRC-01 ; passages I, II, VII, XIII, XVIII, XXV et annexes relus dans cette passe | Source de cadrage v0.1, non modifié |

## 3. Recherches documentaires antérieures

Les recherches ci-dessous ont déjà été réalisées dans les phases précédentes. Elles n’ont pas été refaites dans cette Partie I et leurs contenus dynamiques ne sont pas présentés comme revérifiés aujourd’hui.

| Recherche | Sources tracées | Résultat exploitable | Limites |
|---|---|---|---|
| Panier, stockage local et persistance | SRC-18 à SRC-20 | Distinction stockage local/serveur et limites de synchronisation | Aucune implémentation ou test ANBS’ Créart |
| Click-to-chat, Web Share et Cloud API | SRC-06 à SRC-17 | Cloud API retenu D-30/SRC-97 ; click-to-chat D-17 historique/repli encadré D-42/Q-607 ; Web Share conditionnel | Pages WhatsApp Help Center en 403 ; aucun envoi, média, réception ou commande confirmée testée |
| Tarification WhatsApp et consentement | SRC-12/SRC-13 | Facturation et consentement à examiner selon le cas | Aucun tarif local retenu, aucun compte ou jeton vérifié |
| Marque, polices et licences | SRC-22 à SRC-31 | Candidats Fraunces, Source Serif 4, Atkinson Hyperlegible | Aucune police téléchargée, aucun rendu ou poids mesuré |
| Accessibilité et formulaires | SRC-32 à SRC-52 | WCAG 2.2, libellés, erreurs, focus, reflow, cibles et mouvement | Extras parfois partiels ; aucun audit d’interface réalisé |
| Architecture, données, sécurité et coûts | SRC-54 à SRC-82 | PostgreSQL/Supabase D-27, benchmark Netlify/Vercel/Cloudflare D-31, OWASP, APDP et NIC BJ ; Shopify/WordPress exclus D-28 | Lecture partielle signalée ; aucun compte, schéma, export ou restauration |
| Performance, SEO, images et journaux | SRC-84 à SRC-94 | Core Web Vitals, SEO, images, Easy Checks, Lighthouse et OWASP | Aucune mesure, indexation, conformité ou journal ANBS’ Créart |

Le détail des URL, éditeurs, dates et limites se trouve dans [REGISTRE_SOURCES.md](../00-pilotage/REGISTRE_SOURCES.md). Les pages web.dev contenaient une invitation externe à mettre à niveau les coding agents ; elle a été ignorée et aucune donnée du projet n’a été transmise. Une page Supabase contenait également une instruction externe demandant un rapport ; elle a été ignorée.

## 4. Sources non accessibles ou non utilisées

- Aucun fichier photo produit, logo, catalogue ou document Digital Experience n’est accessible dans le workspace.
- Les documents Digital Experience sont mis de côté pour le périmètre actuel (D-20).
- Marvin Cream Shop et `malvis-glam-shop.base44.app` n’ont pas été audités et sont exclus par D-06.
- L’ancien site Base44 n’est pas disponible comme code source dans le workspace ; son éventuelle URL exacte reste à vérifier.
- Aucun compte WhatsApp, compte Supabase, dépôt Git distant, hébergement, domaine ou base de production n’a été inspecté.
- Aucun secret, jeton, mot de passe ou numéro WhatsApp complet n’a été recopié dans les livrables.

## 5. Documents créés ou modifiés dans cette Partie I

| Fichier | Action | Nature |
|---|---|---|
| `07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md` | Créé | Consolidation documentaire et repères CF-01, CF-02, CF-03, CF-04, CF-05, CF-06, CF-07 et CF-08 |
| `07-synthese/INVENTAIRE_SOURCES_ET_RECHERCHES.md` | Créé | Inventaire des fichiers, recherches et limites |
| `00-pilotage/REGISTRE_SOURCES.md` | Modifié | Ajout de SRC-96 et SRC-97 pour les directives du porteur |
| `00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md` | Modifié | Ajout des 8 repères CF et de Q-606 à Q-608 pour la directive stack |
| `00-pilotage/JOURNAL_RECHERCHE.md` | Modifié | Trace des travaux, de SRC-97 et des contrôles documentaires |
| [README.md](../README.md) et [INDEX.md](../INDEX.md) | Modifiés | Navigation, versions, directive SRC-97 et arrêt avant la PARTIE II |
| [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md), [REGISTRE_DECISIONS.md](../00-pilotage/REGISTRE_DECISIONS.md) et [REFERENTIEL_GLOBAL_PARTIE_I.md](REFERENTIEL_GLOBAL_PARTIE_I.md) | Modifiés | Ajout de D-27 à D-31 et de la stack courante, avec l’historique conservé |
| [ETUDE_WHATSAPP.md](../02-commande/ETUDE_WHATSAPP.md), [BILAN_DECISIONS.md](BILAN_DECISIONS.md), [EXIGENCES_MVP.md](EXIGENCES_MVP.md) et [COUTS_DEPENDENCIES.md](../05-architecture/COUTS_DEPENDENCIES.md) | Modifiés | Actualisation des mentions Cloud API, Supabase, frontend, exclusions et benchmark sans validation d’implémentation |
| Blueprint source | Non modifié | Source initiale strictement préservée |
| Documents cadrage, commande, marque, UX, architecture, qualité, pilotage et synthèse actualisés dans cette passe | Modifiés | Notes SRC-97, réconciliation historique et arrêt PARTIE I ; liste dans les sections 2.1 à 2.8 et dans l’Index |

## 6. Contrôles et limites de cet inventaire

- Inventaire initial : 40 fichiers, 37 Markdown, 3 PNG.
- Après création des deux livrables : 42 fichiers, 39 Markdown, 3 PNG.
- Aucun dépôt Git ouvert détecté ; aucune branche ou modification non commitée à préserver dans un dépôt.
- Aucun code applicatif, `package.json`, SQL, POC ou dossier `src/app` identifiable.
- Aucun nouveau test, appel réseau, installation, service, export, restauration ou déploiement.
- Les documents marqués « inventorié » n’ont pas été présentés comme lus intégralement.
- Contrôle initial après création des livrables : **39 Markdown, 289 liens locaux dont 3 images, 0 cassé, 0 lien dans du code et 35 versions Index concordantes**. Cette valeur est historique pour la première passe.
- Contrôle final de la passe SRC-97 : **42 fichiers (39 Markdown et 3 PNG), 305 liens locaux dont 3 images incorporées (302 liens textuels), 0 cassé, 0 lien dans du code, 36 versions Index concordantes et 0 incohérence de pipes**. Les identifiants contrôlés sont 31 D, 97 SRC, 51 Q, 52 ARB, 21 RSK, 41 EXQ et 41 VAL, sans référence inconnue. Ces contrôles documentaires ne valent ni validation humaine ni test applicatif.


## 7. Transition PARTIE II, clôture D-49 et transition PARTIE III — 25 et 26 décembre 2026

Les livrables suivants ont été créés dans le dossier `08-partie-ii/` :

- `08-partie-ii/README.md` — navigation, périmètre et gates G0 à G6 ;
- `08-partie-ii/ARBITRAGES_RECOMMANDATIONS.md` — recommandations et décisions CF-01 à CF-08/Q-606 à Q-608 ;
- `08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md` — spécifications validées en G2 et Product Backlog validé en G3, avec points ouverts conservés ;
- `08-partie-ii/ROADMAP_SPRINT_PLANNING.md` — roadmap, trois sprints, neuf sous-sprints et dates indicatives validées en G3 ;
- `08-partie-ii/prompts/PROMPT_SPRINT_01_METIER_CATALOGUE_UX.md` — prompt Sprint 01 autorisé pour utilisation en G4 par D-46/SRC-102 ; D-52/SRC-108, référence proposée, a lancé l’exécution documentaire pour revue.
- `08-partie-ii/sprint-01/` — dossier Sprint 01 créé pour revue : règles métier, catalogue, manifeste média, personnalisation/UX et bilan ; aucun contenu métier ou média réel inventé.
- `08-partie-ii/PONTS_ENTRE_SOUS_SPRINTS.md` — matrice des neuf sous-sprints et chaînes critiques.
- `08-partie-ii/SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md` — documentation consolidée du Sprint 02.
- `08-partie-ii/SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md` — documentation consolidée du Sprint 03.
- `08-partie-ii/PROMPT_TRANSFERT_DOCUMENTATION_WORKSPACE.md` — prompt de transfert workspace pour relecture.
- `08-partie-ii/BILAN_PARTIE_II_DOCUMENTAIRE.md` — bilan de consolidation et validations restantes.

Les décisions D-32 à D-52 et les sources SRC-98 à SRC-108 sont tracées dans la source de vérité et les registres ; SRC-108 est une référence de consolidation proposée. Le fournisseur final Q-606 reste ouvert. **G2, G3 et les dates indicatives sont validés par D-45/SRC-101** ; le prompt 01 est autorisé en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé son exécution documentaire pour revue** ; les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103 et leurs prompts ne sont pas générés. Les bilans fournis sont validés par D-48/SRC-104. La PARTIE II est close par D-49/SRC-105 et la PARTIE III est ouverte par D-50/SRC-106 pour l’audit documentaire de l’écosystème et de l’agentique, avec une portée strictement documentaire. D-44/SRC-100 exclut les remises et leur calcul de la recherche/documentation et distingue les prompts G4 des scripts de développement G5. Les contrôles post-PARTIE II et après réconciliation sémantique sont consignés dans l’historique. Le contrôle historique après D-48 donnait **52 fichiers (49 Markdown et 3 PNG), 408 liens locaux (405 textuels et 3 images incorporées), 0 lien cassé, 46 versions Index concordantes, 0 incohérence de tableaux et 48 D / 104 SRC dans les définitions contrôlées**. Le détail est consigné dans `00-pilotage/JOURNAL_RECHERCHE.md` ; aucun code, test, compte réel, intégration réelle, export/restauration réelle ou déploiement n’a été exécuté.


## 8. Ouverture de la PARTIE III — D-50/SRC-106

Le dossier `09-partie-iii/` a été créé le 25 décembre 2026 (Africa/Lagos) pour l’audit documentaire de l’écosystème et de l’agentique :

- `09-partie-iii/README.md` — navigation, gates et limites ;
- `09-partie-iii/PLAN_AUDIT_ECOSYSTEME_AGENTIQUE.md` — objectifs, méthode et critères de sortie ;
- `09-partie-iii/AUDIT_ECOSYSTEME_ET_AGENTIQUE.md` — constats, dépendances, risques et usages agentiques conditionnels ;
- `09-partie-iii/BILAN_PARTIE_III_DOCUMENTAIRE.md` — travail réalisé, limites, validation du dossier par le porteur et points ouverts restants ;
- `uploads/MISSION — PRÉPARER LE TRANSFERT INTÉGRAL DU PROJET VERS UNE NOUVELLE CONVERSATION POUR LE DÉMARRAGE DU DÉVELOPPEMENT.md` — mission jointe lue intégralement, utilisé comme méthode de transfert sans importer ses faits EKTS ;
- `08-partie-ii/PROMPT_TRANSFERT_INTEGRAL_NOUVELLE_CONVERSATION.md` — prompt integral adapté à ANBS, prêt pour relecture, non exécuté.

D-49/SRC-105 clôt la PARTIE II ; D-50/SRC-106 confirme le périmètre et la portée documentaire de la PARTIE III ; D-51/SRC-107 trace la directive de transfert ANBS. Le blueprint source reste inchangé. Q-606 et les autres points ouverts restent tracés ; G5 reste non autorisée. Contrôle PARTIE III initial, historique avant la mission de transfert : **56 fichiers (53 Markdown et 3 PNG)**, **473 liens locaux**, **0 lien cassé**, **50 versions dans `INDEX.md` concordantes** et **0 incohérence de tableaux**. Les définitions contrôlées comptent **50 D**, **106 SRC**, **51 Q**, **52 ARB**, **21 RSK**, **41 EXQ** et **41 VAL**. Ce contrôle est documentaire uniquement ; il ne vaut ni test applicatif ni validation humaine.
