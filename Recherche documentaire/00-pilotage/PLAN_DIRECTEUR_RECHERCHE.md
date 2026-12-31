# Plan directeur de recherche — ANBS’ Créart

> **Note historique de transition PARTIE II (25 et 26 décembre 2026 ; SRC-101 en UTC) :** les formulations antérieures ci-dessous sont conservées comme historique à SRC-96/SRC-97. Les statuts courants sont : PARTIE II documentaire autorisée (D-32/SRC-98) ; panier serveur confirmé (D-34) ; Bénin, français uniquement et franc CFA confirmés (D-37) ; Q-606 reste ouvert pour le fournisseur final ; Q-607/Q-608 sont encadrés par D-42/D-43 ; séquencement tracé par D-44/SRC-100 ; **G2/G3 et dates indicatives validés par D-45/SRC-101 ; prompt 01 autorisé en G4 par D-46/SRC-102 ; sprints 02/03 documentaires consolidés pour revue par D-47/SRC-103**. Les points ouverts restent tracés ; aucune implémentation.

> **Note de transition PARTIE III (D-50/SRC-106) :** la PARTIE II est close par D-49/SRC-105. La PARTIE III est ouverte pour l’audit documentaire de l’écosystème et de l’agentique, avec une portée strictement documentaire. Les phases ci-dessous restent l’historique du plan ; le dossier courant est `09-partie-iii/`. G6 est limité à cette documentation et G5 reste non autorisée.

**Version :** 2.4 — transition vers l’audit PARTIE III
**Date :** 25 décembre 2026 (Africa/Lagos) — clarification D-50/SRC-106
**Statut :** plan historique conservé ; PARTIE II close par D-49/SRC-105 ; **PARTIE III documentaire ouverte pour l’audit de l’écosystème et de l’agentique par D-50/SRC-106** ; G5 non autorisée
**Périmètre :** plan historique PARTIE I/II conservé ; état courant : audit documentaire PARTIE III de l’écosystème et de l’agentique ; aucune implémentation, test ou déploiement réalisé

> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL D-27, React + TypeScript + Tailwind CSS/CSS D-29 et Cloud API D-30 ; Shopify et WordPress sont exclus D-28 ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare comparé D-31. Les mentions historiques « Supabase piste principale », « Cloud API non retenu » et click-to-chat D-17 restent tracées comme historique/repli encadré D-42/Q-607. À cette date SRC-97, Q-606 à Q-608 étaient ouverts et la PARTIE II n’était pas autorisée ; SRC-98/SRC-99 actualisent ensuite ces statuts : Q-606 reste ouvert pour le fournisseur final, Q-607/Q-608 sont encadrés par D-42/D-43, et la PARTIE II documentaire est autorisée par D-32. Aucune implémentation.


## 1. Synthèse et objectifs

Le plan transforme le blueprint et le prompt maître en un programme progressif, vérifiable et pédagogique. Il part de l’audit de cadrage, puis traite d’abord les incertitudes qui peuvent modifier le périmètre : règles métier, panier multi-articles et transmission WhatsApp. Viennent ensuite la marque, l’UX, l’architecture technique et la qualité transversale.

Objectifs de recherche :

1. Consolider les besoins métier, les publics, les contenus et les actifs.
2. Établir la faisabilité réelle du panier et de la demande WhatsApp avec références visuelles.
3. Construire des candidats d’identité, de typographie et de médias justifiés.
4. Définir l’architecture de l’information et les parcours, y compris l’administration mobile.
5. Comparer des architectures proportionnées, leurs données, leurs coûts et leurs risques.
6. Définir les exigences de performance, SEO, accessibilité, sécurité et validation.
7. Préparer une synthèse exploitable pour l’implémentation et les spécifications, puis examiner les prompts de sprints sans produire prématurément code dans ce document.

## 2. Questions qui structurent le programme

Les arbitrages communiqués le 25 décembre 2026 fixent le cadrage suivant :

- le **panier multi-articles est inclus au MVP initial** ;
- Vina doit recevoir un **récapitulatif visuellement fiable** : photos si possible, sinon page ou récapitulatif visuel consultable via un lien stable ;
- la personnalisation suit un parcours **formulaire léger + WhatsApp** ;
- l’administration doit permettre de consulter la **liste et le détail des demandes** ; les statuts avancés restent à évaluer.

Les questions de recherche restantes portent sur les règles commerciales, les actifs et droits, les champs et téléversements de personnalisation, les tâches exactes de Vina, la configuration du compte WhatsApp, la page stable et l’enregistrement des demandes. Le détail est tracé dans `AUDIT_CADRAGE_ANBS_CREART.md`.

## 3. Phases, dépendances et critères de sortie

Le plan organise les phases et leurs validations. Les autorisations D-09, D-10 et D-11 sont tracées explicitement ; elles ne closent pas les phases précédentes. D-12/SRC-83 concerne les bilans effectivement fournis : chaque clôture reste explicite, et aucun bilan absent n’est créé rétroactivement.

### Phase 1 — Cadrage métier, publics et actifs

**État :** bilan validé par le porteur le 25 décembre 2026 comme condition de passage ; les règles R-01 à R-11 restent partielles ou ouvertes et les actifs manquants restent tracés.

**Identité et justification.** Cette phase lève les incertitudes qui conditionnent tous les autres travaux. Elle vérifie les trois types d’offre — unique, reproductible et adapté à un client — le cycle de vie d’une création et les tâches réelles de Vina.

**Périmètre inclus.** Catégories et volume du catalogue ; prix, variantes, disponibilité, réservation, délais et capacité ; personnalisation ; paiement hors ligne, livraison, retrait et retours ; profils et scénarios ; tâches d’administration ; inventaire des photos et droits ; logo ou supports effectivement fournis.

**Périmètre exclu.** Audit de Marvin Cream Shop, choix de stack, maquettes définitives et roadmap de sprints.

**Dépendances.** Validation du présent plan et transmission des actifs disponibles.

**Effort relatif :** moyen, avec une dépendance forte à la disponibilité de Vina et des contenus.

**Programme de travail.** Entretiens ou atelier avec Vina ; cartographie des règles métier ; scénarios client et administrateur ; inventaire des photos avec correspondance produit/image et statut des droits ; identification des informations manquantes.

**Sources à privilégier.** Documents et actifs fournis par Vina ; échanges de cadrage ; documentation officielle seulement pour les questions techniques qui apparaissent.

**Livrables proposés.**

- `01-cadrage/REGLES_METIER.md` : types d’offre, états, règles commerciales et responsables de validation.
- `01-cadrage/PROFILS_SCENARIOS.md` : visiteurs, clients et tâches de Vina.
- `01-cadrage/INVENTAIRE_ACTIFS.md` : photos, logo, droits, qualité, doublons et besoins manquants.
- `01-cadrage/BILAN_PHASE_1.md` : résultats, critères, inconnues et condition de passage.
- Mise à jour des registres de questions, décisions et risques.

**Critères d’acceptation.** Chaque règle critique est validée ou explicitement marquée ouverte avec un responsable ; les trois types d’offre et le cycle de demande sont clairs ; aucune photo n’est associée à un produit sur une supposition ; les tâches d’administration sont cartographiées.

**Pédagogie.** Distinguer produit disponible et prestation personnalisée ; disponibilité, réservation, demande et commande confirmée ; données, contenus et médias. Exercice : faire décrire par Vina le parcours complet d’une pièce unique puis d’une pièce reproductible.

### Phase 2 — Panier multi-articles et faisabilité WhatsApp

**État historique / courant SRC-97 :** recherche documentaire réalisée ; panier serveur D-15 confirmé par D-34 ; Cloud API retenu D-30, avec click-to-chat D-17 en historique/repli encadré D-42/Q-607. La création serveur avant transmission reste à valider en G2, puis à implémenter/vérifier après autorisation explicite. Aucun `BILAN_PHASE_2` n’est créé rétroactivement ; aucun test n’est exécuté.

**Identité et justification.** Cette phase est prioritaire parce qu’une promesse non vérifiée sur les images ou une perte de sélection peut rendre le parcours central inexploitable.

**Périmètre inclus — panier serveur confirmé par D-34 :** ajout, variantes, quantités, suppression, retour au catalogue, rafraîchissement, panier vide et article indisponible avec persistance serveur (D-15) ; distinction entre demande, réception, confirmation et paiement/acompte sur WhatsApp hors site ; récapitulatif stable et Cloud API retenu D-30/SRC-97, avec click-to-chat D-17 en historique/repli encadré D-42/Q-607, sans envoi automatique présumé.

**Périmètre historique exclu.** Envoi automatique non documenté, contournement des restrictions et intégration de production. Le développement final n’était pas produit dans le livrable documentaire de phase 2 ; D-22/SRC-95 est historique/subordonné à l’arrêt PARTIE I/SRC-96, sans production automatique. À cette date, la PARTIE II n’était pas autorisée ; SRC-98 autorise ensuite la PARTIE II documentaire, sans autoriser l’implémentation.

**Dépendances.** Phase 1 et exigence visuelle validée : récapitulatif fiable, avec photos si possible et repli visuel si nécessaire.

**Effort relatif :** élevé, en raison des preuves, des appareils et des scénarios à tester.

**Programme de travail.** Spécifier et implémenter les scénarios serveur et WhatsApp ; comparer les médias, autorisations, consentement, coûts, quotas et le repli conditionnel si nécessaire ; consulter la documentation officielle. Aucun environnement fictif séparé n’est présumé ; comptes réels ou intégrations restent à autoriser.

**Sources à privilégier.** Documentation officielle WhatsApp Business Platform et click-to-chat ; spécification Web Share API et documentation de compatibilité ; politiques et tarifications officielles datées.

**Livrables proposés.**

- `02-commande/SPECIFICATION_PANIER.md` : modèle de sélection, règles et scénarios.
- `02-commande/ETUDE_WHATSAPP.md` : options, capacités prouvées, limites, coûts et solutions de repli.
- `02-commande/SCENARIOS_PANIER.md` : cas nominaux, erreurs et tests d’acceptation.
- `02-commande/poc/` uniquement si un test de faisabilité est autorisé ; clairement marqué expérimental.

**Critères d’acceptation.** Chaque option est classée possible, conditionnelle ou impossible avec source et date ; une stratégie principale et une stratégie de repli sont proposées ; aucun média n’est annoncé comme joignable sans preuve ; les scénarios de panier sont couverts ; la stratégie de repli retenue est soumise à Vina.

**Pédagogie.** Différence entre préremplissage d’un texte, ouverture d’une conversation, partage natif et API officielle ; persistance d’un panier ; lien WhatsApp et confirmation de commande. Exercice : tracer ce qui se passe lorsqu’un client sélectionne deux créations, revient au catalogue puis rouvre le panier.

### Phase 3 — Marque, identité, typographie et médias

**État :** recherche documentaire créée depuis D-09. D-19 acte ensuite T2 comme direction créative préférée, sans palette finale ; les actifs, droits/consentements photos/vidéos et la typographie restent à valider. D-20 met les documents Digital Experience de côté pour le périmètre actuel.

**Identité et justification.** La direction artistique doit servir la marque artisanale et les photos avant d’être traduite en composants ou technologies.

**Périmètre inclus.** Positionnement, personnalité, promesse, territoires créatifs, scénarios de palette dont le violet, rôles chromatiques et contrastes, textures et composition, familles typographiques et licences, stratégie photographique et principes de narration.

**Périmètre exclu.** Choix définitif sans validation de Vina, copie d’une identité existante et accumulation d’effets 3D.

**Dépendances.** Phase 1 et inventaire des actifs.

**Effort relatif :** moyen à élevé selon le volume photographique.

**Programme de travail.** Atelier de marque ; comparaison de territoires ; étude des rôles de couleurs et des états ; évaluation des typographies sur titres, textes, prix, formulaires et mobile ; audit photographique ; définition des besoins de prises de vue manquantes.

**Sources à privilégier.** Préférences et actifs de Vina ; licences officielles des polices ; référentiels de design et d’accessibilité crédibles. Les documents Digital Experience sont mis de côté par D-20 ; toute réutilisation exige une nouvelle demande explicite.

**Livrables créés en phase 3 — propositions actualisées.** T2 est la direction préférée ; palette, typographie et actifs finaux restent à valider.

- `03-marque/PLATEFORME_MARQUE.md`.
- `03-marque/TERRITOIRES_CREATIFS.md` avec trois moodboards génératifs argumentés.
- `03-marque/ETUDE_TYPOGRAPHIE.md` avec usages, licences, poids non mesurés et limites.
- `03-marque/STRATEGIE_MEDIAS.md` avec direction photo et règles d’optimisation proposées.

**Critères d’acceptation.** Les propositions sont distinguées des décisions ; le violet est exploré sans être imposé ; chaque recommandation de couleur ou de police est justifiée ; les droits et lacunes photos sont connus ; aucune identité n’est copiée.

**Pédagogie.** Tokens de design, échelle typographique, contraste, images responsives et droits de contenu. Exercice : expliquer pourquoi une photo de crochet nécessite plusieurs dimensions et formats plutôt qu’un fichier unique.

### Phase 4 — Architecture de l’information et UX

**État :** propositions UX actualisées avec SRC-95. La séparation public/privé est demandée ; l’arborescence simple, les quatre parcours et les états sont à valider avant spécialisation ; tests après spécification/implémentation. Q-401 reste une réserve historique et Q-402/Q-403 sont partielles.

**Identité et justification.** Cette phase traduit les besoins et la direction créative en parcours compréhensibles, sans préjuger de la technologie. La palette, la typographie et les actifs finaux de phase 3 restent à valider (Q-402) ; T2 est la direction préférée (D-19).

**Périmètre inclus.** Accueil et hiérarchie de l’offre ; catalogue, catégories, filtres et états vides ; cartes et fiches produits ; galeries ; intégration du panier ; personnalisation ; contact et réassurance ; administration mobile ; intentions de motion et évaluation éventuelle de la 3D.

**Périmètre historique exclu.** Le développement des composants et le choix visuel définitif n’étaient pas réalisés dans la phase 4 documentaire. D-22/SRC-95 demandait historiquement l’implémentation directe, mais SRC-96 imposait alors l’arrêt après PARTIE I ; le choix visuel final reste à valider. À cette date, aucune PARTIE II n’était autorisée ; SRC-98 autorise ensuite la PARTIE II documentaire.

**Dépendances.** Phases 1 à 3, parcours de personnalisation hybride et besoin de liste/détail des demandes dans l’administration.

**Effort relatif :** élevé.

**Programme de travail.** Arborescence de contenu ; parcours utilisateurs ; spécifications des pages et états ; comparaison entre formulaire et WhatsApp guidé ; cartographie des tâches administratives sur petit écran ; critères d’interaction, de repli et de mouvement réduit.

**Sources à privilégier.** Résultats des phases précédentes ; recherches UX et systèmes de design documentés ; standards d’accessibilité. Les documents Digital Experience sont mis de côté par D-20 ; toute réutilisation exige une nouvelle demande explicite.

**Livrables créés en phase 4 — propositions actualisées ; arborescence et parcours à valider.**

- `04-ux/ARCHITECTURE_INFORMATION.md`.
- `04-ux/PARCOURS_UTILISATEURS.md`.
- `04-ux/SPECIFICATIONS_PAGES.md`.
- `04-ux/PERSONNALISATION.md`.
- `04-ux/ADMINISTRATION_MOBILE.md`.
- `04-ux/MOTION_ET_INTERACTIONS.md`, seulement si utile.

**Critères d’acceptation.** Tous les parcours critiques sont reliés de bout en bout ; les états vide, erreur et indisponible sont prévus ; les informations essentielles ne dépendent pas d’une animation ; les tâches mobiles sont testables ; la 3D est justifiée ou écartée.

**État documentaire des critères :** les six livrables couvrent ces points sous forme de propositions. Les parcours, formulaires, états, tâches mobiles et mouvements restent à tester après autorisation (Q-403). La 3D n’est pas imposée (D-13) et sera réexaminée seulement si sa valeur et son budget sont démontrés. Aucun critère de validation humaine n’est coché.

**Pédagogie.** Architecture de l’information, parcours utilisateurs, états d’interface, formulaires accessibles et `prefers-reduced-motion`. Exercice : vérifier qu’un visiteur comprend ce qui sera envoyé à Vina avant de quitter la fiche ou le panier.

### Phase 5 — Architecture technique, données, sécurité et coûts

**État :** propositions techniques actualisées avec D-15 et D-27/SRC-97. Supabase + PostgreSQL est retenu pour base/authentification/persistance ; React + TypeScript + Tailwind CSS/CSS D-29, Cloud API D-30 et benchmark D-31 sont tracés. Q-606 reste ouvert pour le fournisseur final ; Q-607/Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier ; `ARCHITECTURE_CIBLE.md` reste absent.

**Identité et justification.** Le choix technique doit répondre aux besoins validés et non l’inverse.

**Périmètre inclus.** Comparaison de familles de solutions pour le site public et l’administration ; modèle conceptuel des produits, catégories, médias, variantes, panier, demandes et paramètres ; authentification et autorisations ; stockage et optimisation des images ; hébergement, domaine, sauvegardes, export, quotas, coûts et dépendances ; confidentialité et obligations applicables au Bénin.

**Périmètre exclu.** Architecture définitive non validée, secrets dans les documents et déploiement.

**Dépendances.** Phases 1, 2, 4 et les besoins de la phase 3.

**Effort relatif :** moyen à élevé.

**Programme de travail.** Définir les critères et contraintes éliminatoires ; comparer des alternatives simples, gérées et open source lorsque pertinentes ; vérifier documentation, prix et quotas à la date de consultation ; tester seulement les incertitudes critiques et dans un contexte explicitement autorisé.

**Sources à privilégier.** Documentation officielle, notes de version, tarifications et politiques des fournisseurs ; sources réglementaires faisant autorité pour le Bénin ; audits ou tests reproductibles.

**Livrables créés en phase 5 — propositions à valider.**

- `05-architecture/ETUDE_OPTIONS.md`.
- `05-architecture/MODELE_DONNEES.md`.
- `05-architecture/SECURITE_CONFIDENTIALITE.md`.
- `05-architecture/COUTS_DEPENDENCIES.md`.
- `05-architecture/ARCHITECTURE_CIBLE.md` uniquement après validation humaine.

**Critères d’acceptation.** Les alternatives sont comparées sur des scénarios concrets ; les coûts et limites sont datés ; les données et contrôles de sécurité sont traçables ; l’exportabilité et la sortie d’un service sont examinées. La mention historique « Supabase piste principale » (D-16) est remplacée par le choix courant **Supabase + PostgreSQL** (D-27/SRC-97), sans stack complète validée ni implémentée.

**État documentaire des critères :** les quatre livrables couvrent ces points sous forme de propositions. Les tarifs R2 sont conservés en deux scénarios en raison d’une divergence de présentation entre SRC-68 et SRC-73. Aucune validation humaine, analyse juridique complète, export ou restauration n’est coché.

**Pédagogie.** Interface publique, backend et CMS, modèle relationnel, authentification versus autorisation, stockage objet, CDN, sauvegarde et export. Exercice : expliquer comment Vina peut changer de produit sans perdre ses photos et ses contenus.

### Phase 6 — Exigences transverses, validation et synthèse

**État :** D-12/SRC-83 a validé les bilans fournis et autorisé la phase 6 documentaire. La phase 6 est maintenant terminée ; les quatre livrables, le bilan des décisions et la source de vérité [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md) ont été consolidés avec SRC-95. Aucun test n’est exécuté. Q-602 est résolue comme cible WCAG ; les autres questions de phase 6 sont partielles ou ouvertes selon le registre.

**Identité et justification.** Cette phase consolide la qualité et prépare une décision de conception ou de réalisation sans masquer les incertitudes restantes.

**Périmètre inclus.** Performance et Core Web Vitals ; images responsives ; SEO proportionné ; accessibilité ; sécurité ; tests fonctionnels, visuels, responsive, d’accessibilité et de performance ; observabilité, maintenance et sauvegardes ; classification MVP/évolutions ; bilan global.

**Périmètre exclu de cette consolidation.** Roadmap de sprints, prompts d’implémentation et code final ; ces éléments seront examinés ensuite contre la source de vérité.

**Dépendances.** Toutes les phases précédentes.

**Effort relatif :** moyen.

**Programme de travail.** Définir des budgets et critères mesurables ; relier chaque exigence à un test ; établir le plan de validation ; contrôler la cohérence métier, marque, UX, technique et documentaire.

**Sources à privilégier.** W3C/WCAG et autres standards reconnus ; documentation officielle des plateformes et navigateurs ; méthodes de test reproductibles ; résultats des phases précédentes.

**Livrables de phase 6 et consolidation — statuts actualisés.**

- `06-qualite/EXIGENCES_TRANSVERSES.md`.
- `06-qualite/PLAN_VALIDATION.md`.
- `07-synthese/EXIGENCES_MVP.md`.
- `07-synthese/BILAN_PROGRAMME.md`.
- Mise à jour de `INDEX.md` et de tous les registres.
- Complément de synthèse : `07-synthese/BILAN_DECISIONS.md`, avec les 52 repères ARB reclassés.
- Source de vérité : `07-synthese/DECISIONS_ET_DIRECTIVES.md`, directives D-13 à D-31/SRC-95 et SRC-97.

**Critères d’acceptation.** Les critères sont observables ; les tests sont reliés aux exigences ; les risques et inconnues sont explicitement listés ; le statut de préparation à la conception est justifié ; aucun fichier ne compense une décision manquante.

**État documentaire des critères :** les exigences sont reliées aux scénarios de test futurs et les inconnues sont explicites. Core Web Vitals sont une référence avec budgets à fixer, WCAG 2.2 AA est une cible validée à évaluer, et la phase 6 documentaire est terminée. La PARTIE I est validée ; D-22/D-23 sont historiques/subordonnés à l’arrêt SRC-96 ; la PARTIE II documentaire est autorisée par D-32/SRC-98, sans implémentation, test ou production automatique.

**Pédagogie.** Core Web Vitals, textes alternatifs, focus clavier, mouvement réduit, tests unitaires/intégration/end-to-end et restauration. Exercice : choisir le test qui vérifierait qu’une modification de prix par Vina apparaît correctement sur le site public.

## 4. Ordre et validations humaines

1. Validation du plan directeur ; les arbitrages Q-01 à Q-04 sont déjà reçus.
2. Bilan de phase 1 validé le 25 décembre 2026 ; les règles métier restantes restent à faire valider avec Vina.
3. Spécifier Cloud API D-30, le récapitulatif stable et le repli click-to-chat D-17 encadré par D-42 ; le repli texte + liens reste conditionnel. Aucun envoi automatique, test ou intégration n’est réalisé sans autorisation explicite.
4. T2 est la direction préférée D-19 ; palette, typographie, actifs et droits/consentements restent à valider avec Vina après comparaison avec les photos réelles.
5. Valider l’arborescence simple et les quatre parcours avant spécialisation ; spécifier les champs et l’administration D-26, puis tester après implémentation dans le cadre autorisé.
6. Documenter Supabase + PostgreSQL retenu D-27/SRC-97, React + TypeScript + Tailwind CSS/CSS D-29 et le benchmark D-31 sans créer `ARCHITECTURE_CIBLE.md` sans validation humaine ; préciser hébergement final Q-606, comptes, coûts et sécurité.
7. Phase 6 documentaire terminée et directives consolidées. La PARTIE I est validée ; la PARTIE II est close par D-49/SRC-105. **D-45/SRC-101 valide G2, G3 et les dates indicatives ; le prompt Sprint 01 est autorisé en G4 par D-46/SRC-102 ; D-52/SRC-108, référence proposée, a lancé son exécution documentaire pour revue ; les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103.** D-50/SRC-106 ouvre ensuite la PARTIE III pour l’audit documentaire de l’écosystème et de l’agentique. Aucune implémentation ou production sans décision humaine distincte en G5.

## 5. Plan documentaire proposé

L’arborescence documentaire existe. La phase 6 est terminée ; D-22/SRC-95 demandait historiquement l’implémentation directe, mais SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire. Aucun dossier POC ou code final n’a été créé dans cette consolidation.

```text
ANBS-CREART/
├── README.md
├── INDEX.md
├── 00-pilotage/
│   ├── PLAN_DIRECTEUR_RECHERCHE.md
│   ├── AUDIT_CADRAGE_ANBS_CREART.md
│   ├── REGISTRE_DECISIONS.md
│   ├── REGISTRE_QUESTIONS_OUVERTES.md
│   ├── REGISTRE_RISQUES.md
│   ├── REGISTRE_SOURCES.md
│   └── JOURNAL_RECHERCHE.md
├── 01-cadrage/
│   ├── REGLES_METIER.md
│   ├── PROFILS_SCENARIOS.md
│   ├── INVENTAIRE_ACTIFS.md
│   └── BILAN_PHASE_1.md
├── 02-commande/
│   ├── SPECIFICATION_PANIER.md
│   ├── ETUDE_WHATSAPP.md
│   ├── SCENARIOS_PANIER.md
│   └── poc/                         # seulement si un test est autorisé
├── 03-marque/
│   ├── PLATEFORME_MARQUE.md
│   ├── TERRITOIRES_CREATIFS.md
│   ├── ETUDE_TYPOGRAPHIE.md
│   └── STRATEGIE_MEDIAS.md
├── 04-ux/
│   ├── ARCHITECTURE_INFORMATION.md
│   ├── PARCOURS_UTILISATEURS.md
│   ├── SPECIFICATIONS_PAGES.md
│   ├── PERSONNALISATION.md
│   ├── ADMINISTRATION_MOBILE.md
│   └── MOTION_ET_INTERACTIONS.md
├── 05-architecture/
│   ├── ETUDE_OPTIONS.md
│   ├── MODELE_DONNEES.md
│   ├── SECURITE_CONFIDENTIALITE.md
│   ├── COUTS_DEPENDENCIES.md
│   └── ARCHITECTURE_CIBLE.md       # après validation uniquement
├── 06-qualite/
│   ├── EXIGENCES_TRANSVERSES.md
│   └── PLAN_VALIDATION.md
└── 07-synthese/
    ├── EXIGENCES_MVP.md
    ├── BILAN_PROGRAMME.md
    ├── BILAN_DECISIONS.md
    └── DECISIONS_ET_DIRECTIVES.md
```

### Responsabilités des fichiers de pilotage

- `README.md` : présentation courte, démarrage et navigation.
- `INDEX.md` : état réel des documents et liens vers les livrables.
- `REGISTRE_DECISIONS.md` : décisions, statut, date, source et conséquences ; les propositions restent distinctes.
- `REGISTRE_QUESTIONS_OUVERTES.md` : criticité, responsable, échéance de phase et statut.
- `REGISTRE_RISQUES.md` : cause, conséquence, signaux, mitigation et condition de réexamen.
- `REGISTRE_SOURCES.md` : éditeur, URL, dates de publication/mise à jour et de consultation, affirmation soutenue et limites.
- `JOURNAL_RECHERCHE.md` : travaux et tests réellement réalisés, sans affirmation non vérifiée.
- `GLOSSAIRE.md` : non créé au départ, car le blueprint contient déjà un glossaire ; il sera ajouté seulement si une réutilisation distincte est utile.

### Règles d’intégrité

- Markdown UTF-8, noms stables, liens relatifs et titres hiérarchisés.
- Identifiants stables pour les décisions, questions, risques et sources.
- Une conclusion détaillée vit dans un seul livrable ; les registres renvoient à ce livrable sans le recopier.
- Mermaid uniquement lorsqu’un schéma améliore la compréhension.
- Aucun secret, mot de passe, jeton ou donnée personnelle inutile.
- Les sources et tarifs sont datés et devront être revérifiés à l’implémentation.

## 6. Périmètre MVP consolidé après validation du plan

**Indispensable au MVP selon les directives consolidées — panier serveur confirmé par D-34 et cadre CF-02 validé par D-35 :** présentation de marque, catalogue mixte avec règle/quantité par article, fiches et originaux médias, disponibilité, panier multi-articles persisté côté serveur selon D-15/D-34, récapitulatif stable et Cloud API D-30 avec click-to-chat D-17 historique/repli encadré D-42/Q-607, formulaire minimal avec lots existants ou aucun choix, administration mobile avec catégories/photos/prix/listes-détails/comptes/statuts/annulation, protection de l’espace privé, Bénin/français/franc CFA confirmés par D-37.

**Important mais différable :** comptes clients/historique après MVP ; filtres avancés, recherche complète, favoris et alertes de stock demandés avec séquencement à définir ; budgets de performance, RPO/RTO et maintenance à spécifier.

**Optionnel ou conditionnel :** partage natif enrichi, animations sobres, 3D strictement optionnelle D-13 ; le sélecteur simple de lots du MVP n’est pas une recherche avancée complète.

**Exclu du MVP en aucun cas pour le paiement en ligne (D-14) :** paiement/acompte sur WhatsApp hors site. Sont aussi exclus du périmètre actuel : module de livraison automatisé, CRM automatisé complet, multi-langues/multi-devises, copie de Marvin Cream Shop et documents Digital Experience (D-20).

Les arbitrages Q-01 à Q-04 et les directives D-13 à D-31/SRC-95 et SRC-97 sont tracés. La validation du plan ne vaut pas validation des règles détaillées R-01 à R-11 ou d’une architecture complète.

## 7. Conditions de clôture du programme

Le programme pourra être déclaré terminé seulement si :

- les phases ont été exécutées et les bilans existants validés ; chaque clôture est explicite et aucun bilan absent n’est créé rétroactivement ;
- les décisions et questions ouvertes sont traçables ;
- les sources et tests sont vérifiables ;
- les exigences fonctionnelles et non fonctionnelles sont consolidées ;
- le panier et la transmission WhatsApp ont une faisabilité documentée ;
- les besoins d’administration mobile sont confirmés ;
- les options techniques, coûts et risques sont comparés ;
- le statut final de préparation est justifié : suffisamment documenté, prêt sous réserve de décisions limitées, encore bloqué par des incertitudes majeures, ou cadrage à réviser.

## 8. Prochaine action

Le plan directeur et le bilan de phase 1 ont été validés historiquement. La PARTIE II est close par D-49/SRC-105 et la PARTIE III documentaire est ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique. La prochaine action est la revue humaine du dossier `09-partie-iii/`, notamment de l’audit initial et des points ouverts. D-22/D-23 restent historiques/subordonnés ; les prompts de sprints ne seront examinés un par un que dans le cadre de leurs autorisations contre [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md). Les points ouverts sont suivis dans le registre des questions. Une analyse juridique applicable reste requise avant production ou données réelles. G5 reste non autorisée : aucun POC, test, code, déploiement ou `ARCHITECTURE_CIBLE.md` n’est implicite.
