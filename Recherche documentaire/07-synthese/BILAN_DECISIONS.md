# Bilan des arbitrages — ANBS’ Créart

**Version :** 1.8 — transition PARTIE III
**Date :** 25 décembre 2026 (Africa/Lagos) — clarification D-50/SRC-106
**Statut :** **PARTIE I validée ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique ; G2/G3 validés, prompt 01 autorisé en G4 ; implémentation non réalisée**
**Source de vérité :** [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md), directives consolidées SRC-95 à SRC-106

> **Lecture.** Les repères `ARB-*` sont des identifiants locaux de suivi, pas de nouvelles décisions. Les 52 repères sont conservés, mais une ligne n’est plus présentée comme ouverte lorsque la directive la plus récente a acté son principe. « Acté » ne vaut pas implémentation, test, conformité ou autorisation de production. Les préférences et recommandations techniques sont distinguées des décisions validées.
>
> **Réserve historique et gouvernance actuelle.** D-12/SRC-83 validait les bilans effectivement fournis et autorisait la phase 6 documentaire. SRC-95 actait D-13 à D-26 et demandait historiquement l’implémentation directe. SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-97 ajoutait D-27 à D-31 sans autoriser l’implémentation ; SRC-98 autorise ensuite la PARTIE II documentaire. Les comptes réels, intégrations Cloud API, exports/restaurations et déploiements restent soumis à autorisation explicite distincte.

> **État courant — transition PARTIE III (D-49/SRC-105 et D-50/SRC-106) :** la PARTIE II est close. La PARTIE III est ouverte pour l’**audit documentaire de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le gate G6 est limité à cette documentation ; **G5 reste non autorisée**. Q-606 et les autres points ouverts restent tracés. Les formulations antérieures des sections historiques ne représentent pas l’état courant.

## 1. Statut des choix après les directives

| Statut | Signification |
|---|---|
| **Acté** | Principe ou exigence explicitement validé ; les détails d’implémentation peuvent rester à spécifier. |
| **Partiel** | Un principe est acté, mais le contenu, la taxonomie, les règles ou la preuve restent à préciser. |
| **Préférence validée** | Une direction est privilégiée, sans choix définitif ou sans validation de l’architecture. |
| **Recommandation** | Piste proposée pour la spécification ou l’implémentation, à vérifier et à tracer si elle est appliquée. |
| **Ouvert** | Aucun choix définitif n’est acté ; ne pas inventer de réponse. |

Les décisions D-02 à D-05 restent le socle historique : panier multi-articles (CF-01 résolu par D-34), récapitulatif visuellement fiable, formulaire léger + WhatsApp et administration liste/détail. D-12/SRC-83 reste une réserve historique ; D-13 à D-26 complètent ces acquis et D-27 à D-50/SRC-95 à SRC-106 actualisent les statuts selon [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md). D-44 ajoute le séquencement en trois sprints documentaires, neuf sous-sprints et trois prompts à examiner séparément, sans remises ni scripts de code. D-45 valide G2/G3 et les dates indicatives ; D-46/SRC-102 autorise le prompt 01 en G4 ; D-47/SRC-103 consolide les sprints 02/03 en documentation pour revue.

## 2. Métier, catalogue et commande — ARB-M-01 à ARB-M-12

| ID | Sujet initial de l’arbitrage | Statut courant / historique | Directive et reste à faire |
|---|---|---|---|
| ARB-M-01 | Catalogue et volume de lancement | **Partiel** | Catalogue mixte validé (D-24) ; volume et catégories à définir pendant le développement, sans annoncer un catalogue complet. |
| ARB-M-02 | Création unique, reproductible ou les deux | **Acté comme principe ; règles partielles** | Unique, reproductible et adapté à un client (D-24), avec règle et quantité par article ; ne pas appliquer un stock générique. |
| ARB-M-03 | Affichage et calcul des prix | **Acté comme exigence ; règles partielles** | Prix généralement fixes et visibles, suppléments possibles pour lots/tailles/variantes, masquage possible par Vina (D-25) ; aucun montant ou supplément inventé. |
| ARB-M-04 | Variantes réellement proposées | **Partiel** | Modèle flexible et limité à une utilité réelle pour prix, photos ou disponibilité ; aucune liste exhaustive imposée. |
| ARB-M-05 | Disponibilité, réservation et annulation | **Partiel** | Publication, disponibilité, réservation et confirmation restent distinctes ; règles d’annulation à écrire avec Vina. |
| ARB-M-06 | Délais et capacité de production | **Acté comme contrainte** | Aucun délai promis avant validation de la capacité ; étude humaine pour les personnalisations. |
| ARB-M-07 | Champs et références de personnalisation | **Partiel** | Formulaire minimal, données utiles et références facultatives ; sélecteur simple de lots existants ou aucun choix dans le MVP ; champs exacts à spécifier. |
| ARB-M-08 | Paiement hors ligne et acompte | **Acté** | Paiement et acomptes gérés par Vina sur WhatsApp, hors site (D-14) ; règles commerciales à documenter, aucune règle inventée. |
| ARB-M-09 | Livraison, zones, retraits et retours | **Acté pour le périmètre** | Gérés manuellement par Vina ; aucun module de livraison/zones/retraits dans le site au MVP. Informations pratiques à documenter. |
| ARB-M-10 | Langues et informations pratiques | **Acté pour la langue et la devise** | Français uniquement et franc CFA comme seule devise (D-18) ; informations pratiques restantes à confirmer. |
| ARB-M-11 | Statuts et tâches d’administration | **Partiel** | Listes/détails, catégories/photos, comptes individuels et statuts distincts (D-26) ; taxonomie et règles des ventes validées à spécifier, sans CRM automatisé complet. |
| ARB-M-12 | Paiement en ligne dans le MVP | **Acté : exclusion absolue** | Aucun paiement en ligne dans le MVP, en aucun cas (D-14) ; cette formulation remplace l’ancien « exclu par défaut ». |

## 3. Panier, WhatsApp et demande — ARB-C-01 à ARB-C-07

| ID | Sujet initial de l’arbitrage | Statut courant / historique | Directive et reste à faire |
|---|---|---|---|
| ARB-C-01 | Panier local ou serveur | **Panier serveur validé — D-34** | Panier persisté côté serveur (D-15), confirmé par D-34 ; Supabase + PostgreSQL retenu D-27/SRC-97. L’indication SRC-96 sans panier est conservée comme historique. |
| ARB-C-02 | Enregistrement d’une demande dans l’administration | **Partiel** | La demande doit apparaître dans l’administration et pouvoir être annulée ; création serveur à la soumission avant transmission Cloud API ou repli click-to-chat encadré D-42/Q-607 = recommandation technique à valider en G2, puis à implémenter/vérifier après autorisation explicite. |
| ARB-C-03 | Méthode de transmission visuelle | **Cloud API retenu D-30 ; click-to-chat historique/repli encadré D-42/Q-607** | Cloud API est le canal retenu SRC-97. Click-to-chat avec texte prérempli et récapitulatif stable, sans envoi automatique (D-17), reste historique/repli encadré par D-42 ; aucun envoi, réception ou confirmation présumé. |
| ARB-C-04 | Repli si la page stable est indisponible | **Partiel / conditionnel** | Repli texte + liens si la page stable ne peut pas être garantie ; le principe conditionnel est consigné, sans test ni promesse d’expérience identique. |
| ARB-C-05 | Compte et numéro WhatsApp | **Partiel** | Un numéro a été fourni dans un espace privé ; il n’est pas recopié dans les livrables et sera configuré uniquement dans un espace privé. Responsable et accès à documenter. |
| ARB-C-06 | Cloud API au MVP | **Actualisé par SRC-97 : Cloud API retenu D-30** | Le click-to-chat D-17 reste historique/repli encadré D-42/Q-607 ; compte, consentement, jetons, quotas, coûts et webhooks à spécifier. |
| ARB-C-07 | Demande, réception et confirmation | **Acté comme principe ; taxonomie partielle** | Statuts distincts et confirmation humaine (D-26) ; une redirection WhatsApp ne prouve ni contact, ni réception, ni commande confirmée. |

## 4. Marque, contenus et médias — ARB-B-01 à ARB-B-07

| ID | Sujet initial de l’arbitrage | Statut courant / historique | Directive et reste à faire |
|---|---|---|---|
| ARB-B-01 | Publics, promesse et ton de marque | **Partiel** | Atelier avec Vina ; histoire authentique sans mensonge ni verbiage et CTA clair ; positionnement et promesse exacte à préciser. |
| ARB-B-02 | Territoire créatif | **Préférence validée** | T2 — Violet d’Atelier est la direction préférée ; comparer avec les photos réelles sans imposer le territoire à tout le site. |
| ARB-B-03 | Palette et place du violet | **Préférence validée ; choix ouvert** | Comparer lavande et autres palettes selon la mise en valeur du crochet ; violet pas obligatoire sur tout le site. |
| ARB-B-04 | Typographies | **Recommandation / choix ouvert** | Prioriser la lisibilité des textes, formulaires et administration ; choisir après rendu, licences et poids vérifiés. |
| ARB-B-05 | Logo et supports existants | **Ouvert** | Inventorier les actifs réellement disponibles et leurs droits ; ne pas inventer un logo ou une promesse. |
| ARB-B-06 | Photos, vidéos et droits | **Acté comme exigence ; inventaire en attente** | Conserver les originaux des photos ; vidéos possibles seulement après inventaire des droits et consentements avant publication. Moodboards non assimilés à des photos produit. |
| ARB-B-07 | Documents Digital Experience | **Acté pour le périmètre actuel** | Mis de côté (D-20) ; Q-114 et Q-306 sont résolues pour ce périmètre ; réutilisation ultérieure exige une demande explicite. |

## 5. UX, navigation et administration — ARB-U-01 à ARB-U-05

| ID | Sujet initial de l’arbitrage | Statut courant / historique | Directive et reste à faire |
|---|---|---|---|
| ARB-U-01 | Arborescence publique et administration | **Demandé ; validation ouverte** | Séparation public/privé demandée ; arborescence simple à valider par Vina et le porteur avant spécialisation. |
| ARB-U-02 | Parcours et états à valider | **Demandé ; validation et tests futurs** | Quatre parcours critiques et états vide/erreur/chargement/succès/indisponible à valider avant spécialisation ; scénarios à tester après spécification et implémentation. |
| ARB-U-03 | Administrateurs et récupération des accès | **Acté comme exigence** | Comptes individuels et récupération/révocation documentées ; Supabase Auth retenu avec Supabase + PostgreSQL D-27/SRC-97 ; propriété et transfert des comptes à documenter. |
| ARB-U-04 | Priorités de Vina | **Acté pour les priorités initiales** | Catalogue, photos, prix et liste/détail des demandes ; autres tâches après observation, sans CRM automatisé complet. |
| ARB-U-05 | 3D et animations | **Acté** | 3D strictement optionnelle ; transitions sobres et mouvement réduit si retenues (D-13). |

## 6. MVP et évolutions — ARB-E-01 à ARB-E-05

| ID | Sujet initial de l’arbitrage | Statut courant / historique | Directive et reste à faire |
|---|---|---|---|
| ARB-E-01 | Périmètre initial | **Partiel / panier serveur validé D-34** | MVP simple avec configuration humaine, panier serveur D-15 confirmé par D-34 ; indication SRC-96 historique, formulaire + WhatsApp Cloud API D-30 et administration légère ; click-to-chat D-17 historique/repli encadré D-42/Q-607 ; aucun paiement en ligne, module de livraison automatisé ou outil de suivi complexe. |
| ARB-E-02 | Comptes clients et historique | **Acté pour l’après-MVP** | Prévoir ces fonctions après le MVP ; confidentialité et règles à spécifier avant leur activation. |
| ARB-E-03 | Filtres, recherche, favoris et alertes de stock | **Demandé ; séquencement ouvert** | Évolutions demandées, ordre à préciser ; ne pas les confondre avec le sélecteur simple de lots du MVP. |
| ARB-E-04 | Devises et langues | **Acté** | Une seule devise, le franc CFA, et une seule langue, le français (D-18). |
| ARB-E-05 | CRM, livraison automatisée et statuts complexes | **Acté pour le périmètre actuel** | Pas de CRM automatisé complet ni module de livraison ; administration simple avec statuts distincts demandés par Vina. |

## 7. Architecture, données, coûts et exploitation

### 7.1 Piste technique et options initiales

**Directives actées SRC-97 :** Supabase + PostgreSQL est retenu (D-27), React + TypeScript + Tailwind CSS/CSS pour le frontend (D-29), Cloud API pour WhatsApp (D-30), Netlify/Vercel privilégiés pour le benchmark et Cloudflare comme comparateur (D-31) ; Shopify et WordPress sont exclus (D-28). Cela ne valide ni l’implémentation, ni le fournisseur final Q-606, ni l’articulation Cloud API/click-to-chat Q-607, ni les coûts ou le déploiement.

| Option initiale | Statut de lecture après SRC-95 |
|---|---|
| OPT-S — statique simple | Ne suffit pas seul : panier serveur et administration autonome requis. |
| OPT-M — commerce géré | **Exclu D-28/SRC-97** ; l’analyse Shopify reste historique, sans adaptation ou coût courant. |
| OPT-B — backend géré + frontend sur mesure | **Socle retenu documentairement** : Supabase + PostgreSQL D-27 et React + TypeScript + Tailwind CSS/CSS D-29, sans implémentation. |
| OPT-W — CMS open source | **WordPress exclu D-28/SRC-97** ; analyse historique seulement. |
| OPT-C — backend open source auto-hébergé | Alternative d’analyse historique, non retenue comme piste principale à cette date ; le choix courant de base est Supabase + PostgreSQL D-27/SRC-97. |

### 7.2 Arbitrages techniques — ARB-T-01 à ARB-T-08

| ID | Sujet initial de l’arbitrage | Statut courant / historique | Directive et reste à faire |
|---|---|---|---|
| ARB-T-01 | Modèle de données | **Exigences actées ; schéma ouvert** | Identifiants stables, séparation public/privé, catégories, produits, variantes, médias avec manifeste, demandes/commandes et instantanés ; aucun schéma SQL créé. |
| ARB-T-02 | Propriété du domaine et des comptes | **Méthode de benchmark validée D-41 ; fournisseur final ouvert Q-606** | Netlify/Vercel privilégiés pour le benchmark et Cloudflare comparé D-31 ; formulation « Netlify versel » à confirmer ; propriété, transfert, coûts et procédure à documenter, sans e-mail inventé. |
| ARB-T-03 | Budget mensuel et plafond | **Reporté** | Aucun plafond mensuel demandé à ce stade ; ne pas inventer de budget. Coûts sources datés à revérifier avant production. |
| ARB-T-04 | Sécurité et confidentialité | **Acté comme exigences** | Autorisations côté serveur, données et médias publics/privés séparés, comptes individuels, jamais d’exposition de `service_role` ou des clés ; implémentation et tests futurs. |
| ARB-T-05 | Obligations béninoises | **Ouvert avant production/données réelles** | Analyse applicable par un conseil compétent ; aucune dispense déduite de SRC-95 et aucune conformité revendiquée. |
| ARB-T-06 | Sauvegarde et restauration | **Partiel** | Base et originaux à sauvegarder obligatoirement ; déclinaisons, manifestes, droits et permissions recommandés pour une restauration complète ; RPO/RTO et test à définir/autoriser. |
| ARB-T-07 | Journaux, alertes et mesure d’usage | **Partiel** | Aucun outil de suivi complexe ; journaux minimaux, alertes de quotas/coûts et runbook simple si nécessaires ; services et coûts exacts à spécifier. |
| ARB-T-08 | Maintenance et sortie de service | **Recommandation / procédure ouverte** | Inventorier dépendances, versions, licences, mises à jour, retour arrière, incidents et exports ; aucune restauration ou migration réelle réalisée. |

## 8. Qualité, tests et production — ARB-Q-01 à ARB-Q-08

| ID | Sujet initial de l’arbitrage | Statut courant / historique | Directive et reste à faire |
|---|---|---|---|
| ARB-Q-01 | Performance et budgets | **Acté comme référence ; budgets à fixer** | Core Web Vitals comme référence ; budgets après inventaire des images, polices et dépendances. LCP ≤ 2,5 s, INP ≤ 200 ms et CLS ≤ 0,1 sont des seuils de référence proposés, non actés comme budgets et non mesurés. |
| ARB-Q-02 | Accessibilité | **Acté comme cible** | WCAG 2.2 AA pour les parcours publics et d’administration, avec évaluation automatisée et manuelle ; aucune conformité avant évaluation. |
| ARB-Q-03 | SEO et mesure d’audience | **Acté pour le SEO de base** | SEO technique/éditorial de base sans promesse de classement ; pas d’outil de suivi complexe au MVP, toute mesure tierce reste à valider. |
| ARB-Q-04 | Environnement et tests | **PARTIE II documentaire autorisée ; tests non autorisés** | D-22/SRC-95 est historique/subordonné à SRC-96 ; SRC-98 autorise la PARTIE II documentaire uniquement. La matrice de tests reste future ; installation, comptes réels, intégrations Cloud API, exports/restaurations et déploiement restent soumis à autorisation explicite distincte. |
| ARB-Q-05 | Export et restauration | **Partiel / autorisation à définir** | Base + originaux requis ; test complet dans un environnement distinct seulement si autorisé ; aucun export réel ou test de restauration n’a été réalisé. |
| ARB-Q-06 | Mise en production | **Ouvert / décision distincte** | Aucune production automatique ; décision humaine séparée après les contrôles applicables, les tests, la sécurité, la sauvegarde et la propriété des comptes. |
| ARB-Q-07 | Bilans absents et clôture des phases | **PARTIE I validée ; PARTIE II documentaire autorisée** | Phase 6 documentaire terminée ; SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire. Ne pas créer rétroactivement `BILAN_PHASE_2.md` pour masquer une absence ; aucune clôture automatique déduite. |
| ARB-Q-08 | Livrables de phase 6 et synthèse | **Consolidés documentaires** | Le fichier de directives et les documents existants sont alignés ; cela ne vaut ni validation technique, ni test, ni déploiement, ni validation humaine de production. |

## 9. Recommandations techniques à appliquer sans rouvrir les décisions

Depuis D-45/SRC-101, **G2 est validé pour le dossier avec les points ouverts conservés**. Ces lignes sont des **recommandations techniques à confirmer/spécifier**, sans rouvrir les cadres D-32 à D-43 déjà validés ni autoriser l’implémentation en G5 :

1. **Demande avant transmission :** mécanisme à confirmer/spécifier après validation G2 du dossier ; après autorisation G5 explicite, créer la demande côté serveur à la soumission du formulaire avant la transmission Cloud API ou le repli click-to-chat encadré D-42/Q-607, puis vérifier que Vina la voit et peut l’annuler. Ne jamais déduire une réception d’un clic ou d’une requête.
2. **Catégories :** privilégier un archivage avec réattribution plutôt qu’une suppression destructive, tout en définissant le comportement exact avec Vina.
3. **Palette :** comparer lavande et autres palettes avec les photos réelles avant de figer les couleurs.
4. **Médias :** conserver originaux, associations et manifeste ; inventorier auteurs, licences et consentements pour photos et vidéos.
5. **Sauvegarde :** compléter base + originaux par déclinaisons, manifestes, droits et permissions pour une restauration complète, puis définir RPO/RTO.
6. **Exploitation :** conserver des journaux minimaux et un runbook simple, sans outil de suivi complexe.

## 10. Points encore ouverts et prochaine étape

Les points suivants restent à spécifier ou à faire valider : hébergement final Q-606 malgré la méthode D-41, détails de configuration Q-607/D-42 et convention Q-608/D-43, taxonomie et suppression des catégories ; règles de suppléments et variantes ; règles d’annulation et capacité ; mécanisme exact d’enregistrement des demandes ; statuts et récapitulatif des ventes validées ; inventaire des actifs/droits ; palette et typographie finales ; propriété et transfert des comptes ; périmètre complet des sauvegardes, RPO/RTO et maintenance ; analyse juridique applicable avant production ou données réelles ; séquencement des évolutions avancées.

La phase 6 documentaire est terminée et la PARTIE I est validée. La PARTIE II est close par D-49/SRC-105. G2/G3 et les dates indicatives sont validés par D-45/SRC-101 ; le prompt Sprint 01 est autorisé en G4 par D-46/SRC-102 et **D-52/SRC-108, référence proposée, a lancé son exécution documentaire pour revue** ; les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103. D-50/SRC-106 ouvre la PARTIE III documentaire pour l’audit de l’écosystème et de l’agentique ; sa prochaine étape est la revue humaine. Aucun code, test réel, export réel, test de restauration ou déploiement n’est généré dans ce bilan ; G5 reste non autorisée.

Pour tout problème sur un point déjà arbitré, appliquer le mode D-23 : **problème → recommandation motivée → implémentation autorisée dans les livrables → bilan de l’écart ou du reste à faire**. Ne pas bloquer systématiquement sur une décision déjà actée, mais ne pas exécuter d’action avec des données réelles ou des secrets, ni de déploiement en production sans autorisation explicite.

## 11. Documents de détail

- Source de vérité : [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md).
- MVP : [EXIGENCES_MVP.md](EXIGENCES_MVP.md) et [BILAN_PROGRAMME.md](BILAN_PROGRAMME.md).
- Règles métier : [REGLES_METIER.md](../01-cadrage/REGLES_METIER.md).
- Panier et WhatsApp : [SPECIFICATION_PANIER.md](../02-commande/SPECIFICATION_PANIER.md), [ETUDE_WHATSAPP.md](../02-commande/ETUDE_WHATSAPP.md) et [SCENARIOS_PANIER.md](../02-commande/SCENARIOS_PANIER.md).
- Marque et médias : [PLATEFORME_MARQUE.md](../03-marque/PLATEFORME_MARQUE.md), [TERRITOIRES_CREATIFS.md](../03-marque/TERRITOIRES_CREATIFS.md), [ETUDE_TYPOGRAPHIE.md](../03-marque/ETUDE_TYPOGRAPHIE.md) et [STRATEGIE_MEDIAS.md](../03-marque/STRATEGIE_MEDIAS.md).
- UX : [ARCHITECTURE_INFORMATION.md](../04-ux/ARCHITECTURE_INFORMATION.md), [PARCOURS_UTILISATEURS.md](../04-ux/PARCOURS_UTILISATEURS.md), [SPECIFICATIONS_PAGES.md](../04-ux/SPECIFICATIONS_PAGES.md), [PERSONNALISATION.md](../04-ux/PERSONNALISATION.md), [ADMINISTRATION_MOBILE.md](../04-ux/ADMINISTRATION_MOBILE.md) et [MOTION_ET_INTERACTIONS.md](../04-ux/MOTION_ET_INTERACTIONS.md).
- Technique : [ETUDE_OPTIONS.md](../05-architecture/ETUDE_OPTIONS.md), [MODELE_DONNEES.md](../05-architecture/MODELE_DONNEES.md), [SECURITE_CONFIDENTIALITE.md](../05-architecture/SECURITE_CONFIDENTIALITE.md) et [COUTS_DEPENDENCIES.md](../05-architecture/COUTS_DEPENDENCIES.md).
- Qualité : [EXIGENCES_TRANSVERSES.md](../06-qualite/EXIGENCES_TRANSVERSES.md) et [PLAN_VALIDATION.md](../06-qualite/PLAN_VALIDATION.md).
- Pilotage : [REGISTRE_DECISIONS.md](../00-pilotage/REGISTRE_DECISIONS.md), [REGISTRE_QUESTIONS_OUVERTES.md](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md), [REGISTRE_RISQUES.md](../00-pilotage/REGISTRE_RISQUES.md) et [REGISTRE_SOURCES.md](../00-pilotage/REGISTRE_SOURCES.md).

**Limites :** aucun prix, actif, droit, e-mail, numéro, budget, stack complète ou conformité n’est inventé. Le numéro WhatsApp fourni reste dans un espace privé et n’est pas recopié ici. Aucun code, test, POC, export réel, test de restauration ou déploiement n’a été réalisé dans cette consolidation.
