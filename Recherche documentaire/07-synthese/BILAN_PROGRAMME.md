# Bilan du programme — ANBS’ Créart

**Version :** 1.8 — transition PARTIE III
**Date :** 25 décembre 2026 (Africa/Lagos) — clarification D-50/SRC-106
**Statut :** **PARTIE I validée ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique ; G5 non autorisée ; aucun code, test ou déploiement réalisé**
**Source de vérité :** [DECISIONS_ET_DIRECTIVES.md](DECISIONS_ET_DIRECTIVES.md), directives SRC-95 à SRC-106

> **État courant — transition PARTIE III (D-49/SRC-105 et D-50/SRC-106) :** la PARTIE II est close. La PARTIE III est ouverte pour l’**audit documentaire de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le gate G6 est limité à cette documentation ; **G5 reste non autorisée**. Q-606 et les autres points ouverts restent tracés. Les formulations antérieures des sections historiques ne représentent pas l’état courant.

## 1. Synthèse exécutive

Le programme a produit le cadrage, les propositions de commande, de marque, d’UX, d’architecture et les exigences transverses. Les directives du porteur du 25 décembre 2026 ont ensuite été consolidées dans un livrable persistant, puis intégrées aux documents existants.

D-12/SRC-83 traçait la validation des bilans effectivement fournis et l’autorisation de la phase 6 documentaire. SRC-95 actait D-13 à D-26 et demandait historiquement l’implémentation directe. SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-97 ajoutait D-27 à D-31 pour la stack documentaire ; SRC-98 autorise ensuite la PARTIE II documentaire. D-44/SRC-100 propose ensuite trois sprints documentaires avec neuf sous-sprints et trois prompts à examiner séparément, sans remises ni scripts de code. **D-45/SRC-101 valide G2, G3 et les dates indicatives ; D-46/SRC-102 autorise le prompt 01 en G4 ; D-47/SRC-103 consolide les sprints 02/03 en documentation pour revue.** **Aucune de ces directives ne vaut architecture implémentée, test, conformité, autorisation d’implémentation ou de production.**

| Constat | État au 25 décembre 2026 |
|---|---|
| Cadrage MVP | Panier multi-articles persisté côté serveur, **confirmé par D-34** ; récapitulatif fiable, formulaire léger + WhatsApp Cloud API D-30 et administration liste/détail conservés |
| Paiement en ligne | **Exclu du MVP en aucun cas** ; paiement et acomptes gérés par Vina sur WhatsApp, hors site (D-14) |
| Technique | Supabase + PostgreSQL retenu D-27/SRC-97 ; React + TypeScript + Tailwind CSS/CSS D-29, Cloud API D-30 ; méthode d’hébergement D-41 validée, fournisseur final Q-606 et déploiement non validés |
| `ARCHITECTURE_CIBLE.md` | Absent ; ne doit pas être créé sans validation humaine explicite |
| Phase 6 | Documentaire terminée ; source de vérité et documents consolidés, sans mesure ou conformité revendiquée |
| Tests | **Aucun test fonctionnel, visuel, responsive, accessibilité, performance, sécurité, SEO, export ou restauration exécuté** |
| POC, code final et déploiement | Non réalisés ; comptes réels, intégrations, exports/restaurations et déploiement restent soumis à autorisation explicite |
| Préparation | PARTIE I validée ; **PARTIE II documentaire autorisée par D-32 ; G2/G3 et dates indicatives validés par D-45/SRC-101** ; prompt 01 autorisé en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé son exécution documentaire pour revue** ; sprints 02/03 documentaires consolidés pour revue par D-47/SRC-103 ; implémentation non autorisée |

## 2. Bilan par phase

| Phase | Livrables et résultats | Validation et limites | État à retenir |
|---|---|---|---|
| 1 — Cadrage | Règles métier, profils/scénarios, inventaire partiel des actifs et bilan de phase 1 | Bilan de phase 1 validé historiquement ; les règles détaillées R-01 à R-11 restent partielles ou ouvertes | Base exploitable ; principes D-24/D-25 à appliquer sans inventer les règles manquantes |
| 2 — Panier et WhatsApp | Spécification du panier, étude WhatsApp et scénarios panier | Documents fournis ; panier D-15 confirmé par D-34 ; Cloud API D-30 retenu, click-to-chat D-17 historique/repli encadré D-42/Q-607 ; aucun test d’intégration | G2 validé pour le dossier (D-45/SRC-101) ; mécanisme d’enregistrement avant transmission à confirmer/spécifier, puis implémenter/vérifier après autorisation G5 ; aucun envoi automatique présumé |
| 3 — Marque et médias | Plateforme, territoires/moodboards, typographies et stratégie médias | T2 est la direction préférée (D-19) ; palette, typographie et actifs finaux restent ouverts ; documents Digital Experience mis de côté (D-20) | Comparer lavande/autres palettes avec les photos réelles ; inventorier droits/consentements photos et vidéos |
| 4 — Information et UX | Six livrables UX | Espaces public/privé, arborescence simple, quatre parcours et états demandés ; tests après spécification/implémentation | Comptes individuels et administration à spécifier ; aucun test utilisateur/navigateur réalisé |
| 5 — Architecture et coûts | Étude des options, modèle de données, sécurité/confidentialité et coûts/dépendances | Supabase + PostgreSQL retenu D-27/SRC-97 ; stack frontend D-29 et Cloud API D-30 tracés ; budget et analyse juridique non validés | Documenter le benchmark sans créer `ARCHITECTURE_CIBLE.md` sans validation humaine |
| 6 — Qualité et synthèse | Exigences transverses, plan de validation, exigences MVP, bilan du programme, bilan des décisions et source de vérité | Phase 6 documentaire terminée ; directives SRC-95/SRC-97 intégrées ; aucun test exécuté | Relecture PARTIE I et autorisation explicite avant toute PARTIE II |

La validation de D-12 ne crée pas rétroactivement `BILAN_PHASE_2.md` et ne transforme pas une proposition en décision. SRC-95 permettait historiquement d’avancer sur les points actés ; SRC-96 imposait alors l’arrêt ; SRC-98 autorise ensuite la PARTIE II documentaire, sans rouvrir les arbitrages sans autorisation.

## 3. Exigences transverses consolidées

| Domaine | Résultat consolidé | Preuve nécessaire avant recette |
|---|---|---|
| Performance | Core Web Vitals comme référence ; budgets à fixer après inventaire des images, polices et dépendances | VAL-PERF-01 à 05 sur version et conditions datées ; seuils proposés non mesurés |
| Images et vidéos | Originaux, associations, manifeste, alternatives et droits/consentements avant publication | VAL-IMG-01 à 04 ; aucun moodboard assimilé à une photo produit |
| SEO | SEO technique/éditorial de base, sans promesse de classement | VAL-SEO-01/02 ; aucune indexation ou position garantie |
| Accessibilité | WCAG 2.2 AA comme cible pour public et administration, avec évaluation automatisée et manuelle | VAL-A11Y-01 à 06 ; aucune conformité revendiquée avant évaluation |
| Sécurité | Autorisations serveur, médias publics/privés séparés, comptes individuels et aucun `service_role`/clé exposé | VAL-SEC-01 à 06 et VAL-GOV-01 ; aucune clé secrète dans les preuves |
| Fonctions | Panier serveur D-15 confirmé par D-34, variantes, récapitulatif, Cloud API D-30 et administration avec statuts/annulation ; click-to-chat D-17 historique/repli encadré D-42/Q-607 | VAL-FONC-01 à 06 ; aucune intégration réalisée |
| Visuel/responsive | États vide, erreur, chargement, succès et indisponible ; quatre parcours critiques | VAL-RES-01/02 et VAL-VIS-01/02 après implémentation |
| Observabilité | Journaux minimaux, alertes de quotas/coûts et runbook simple si nécessaires ; aucun outil de suivi complexe | VAL-OBS-01/02 ; services et rétention à spécifier |
| Sauvegardes | Base et originaux obligatoires ; déclinaisons, manifestes, droits et permissions recommandés pour restauration complète | VAL-REST-01 à 03 ; aucune restauration réelle effectuée |
| Maintenance | Inventaire des dépendances, versions, licences et procédure simple d’exploitation | VAL-MNT-01/02 ; aucune procédure ou revue réalisée |

Les exigences sont reliées aux tests dans [PLAN_VALIDATION.md](../06-qualite/PLAN_VALIDATION.md). Les scénarios restent futurs ; D-22 est historique/subordonné à l’arrêt PARTIE I/SRC-96 et n’autorise ni environnement, ni comptes réels, ni intégrations Cloud API.

## 4. Risques et inconnues structurants

| Risque ou inconnue | Conséquence si non traité | Réponse prévue |
|---|---|---|
| Règles de prix, variantes, disponibilité et annulation | Fiches, panier et demandes incohérents | Spécifier avec Vina pendant l’implémentation ; appliquer D-24/D-25 sans rouvrir les principes |
| Photos, vidéos, associations et droits | Mauvaise image produit, litige ou consentement non documenté | Inventaire des originaux, auteurs, licences et consentements avant publication |
| Demande non enregistrée après redirection | Demande absente de l’administration ou fausse attestation de réception | Après G2 et autorisation explicite, implémenter/vérifier la création serveur à la soumission avant redirection ; jamais déduire une réception du clic |
| Direction créative et UX | Palette ou parcours non alignés sur Vina | T2 préféré ; comparer palettes avec photos réelles et valider arborescence/parcours avant spécialisation |
| Architecture, persistance et coûts | Solution disproportionnée ou dépendance non maîtrisée | Supabase + PostgreSQL retenu D-27 ; documenter hébergement Q-606, quotas, coûts et sortie sans budget inventé |
| Formalités béninoises | Exposition de données ou non-conformité | Analyse applicable avant production ou données réelles ; aucune dispense déduite de SRC-95 |
| Cibles de qualité non mesurées | Fausses affirmations de performance ou d’accessibilité | Tests et preuves après implémentation ; statut toujours « non mesuré » ici |
| Sauvegarde incomplète | Perte des photos, relations ou droits après migration | Base + originaux + manifestes/droits/permissions ; test de restauration seulement si autorisé |
| Journalisation excessive | Collecte de données sensibles inutile | Journaux minimaux, accès restreint, rétention et revue applicable |

Les probabilités ne sont pas estimées sans données suffisantes. Le détail est suivi dans `00-pilotage/REGISTRE_RISQUES.md`.

## 5. Classification MVP et évolutions

### Conservé au MVP

- Catalogue mixte de créations uniques, reproductibles et adaptées, avec règle et quantité par article.
- Panier multi-articles persisté côté serveur selon D-15 et confirmé par D-34, et récapitulatif visuellement fiable.
- Formulaire minimal avec références facultatives et sélecteur simple de lots existants ou aucun choix.
- Récapitulatif stable avec action explicite ; Cloud API D-30 après consentement/configuration et click-to-chat D-17 comme repli encadré D-42, sans envoi automatique présumé.
- Administration privée : catégories/photos, prix, listes/détails, comptes individuels, statuts et annulation.
- Paiement/acompte hors site via WhatsApp ; livraison gérée manuellement par Vina.
- Bénin, français uniquement et franc CFA comme seule devise (D-37).
- SEO de base, accessibilité visée, sécurité, performance mesurée et sauvegarde base + originaux.

### Évolutions demandées ou optionnelles

- Comptes clients et historique après le MVP.
- Filtres avancés, recherche complète, favoris et alertes de stock : demande validée, séquencement à définir.
- 3D strictement optionnelle, seulement si sa valeur et son budget sont démontrés.

### Hors périmètre actuel

- Paiement en ligne au MVP, en aucun cas.
- Module de livraison/zones/retraits automatisé et CRM automatisé complet.
- Multi-langues ou multi-devises dans le périmètre actuel.
- Copie de Marvin Cream Shop ou de `malvis-glam-shop.base44.app`.
- Documents Digital Experience pour le périmètre actuel (D-20).
- Roadmap de sprints, prompts d’implémentation et code final dans ce bilan.

Le détail est dans [EXIGENCES_MVP.md](EXIGENCES_MVP.md).

## 6. Exercice pédagogique : prix modifié par Vina

**Test choisi : VAL-FONC-05, test d’intégration couvrant un parcours de bout en bout.** Un test unitaire sur une fonction de calcul ne prouverait pas la propagation jusqu’à la page publique ; un simple test visuel ne prouverait pas la cohérence du panier et de la demande.

Scénario fictif conservé : produit `prod_test_prix_001`, variante `test_variant_A`, passage de `1 000 XAF` à `1 200 XAF` par Vina ou un compte de test autorisé. Le test doit vérifier :

1. la modification et son événement dans l’administration ;
2. le nouveau prix sur la fiche publique et dans le catalogue après propagation ;
3. la bonne variante, le bon format et la bonne devise, le franc CFA ;
4. la cohérence du panier serveur et de l’instantané de demande selon la règle à définir avant le test ;
5. l’absence de total fictif pour un supplément dont la règle n’est pas définie ;
6. l’absence d’envoi WhatsApp automatique ou de statut de réception inventé.

**Résultat obtenu : non exécuté.** La directive historique D-22 demandait l’implémentation directe ; SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire. Aucun compte réel, intégration Cloud API, test, restauration ou déploiement n’est autorisé automatiquement.

## 7. Décisions et actions requises

Le détail des 52 repères ARB et de leurs statuts est dans [BILAN_DECISIONS.md](BILAN_DECISIONS.md). Les choix déjà actés ne sont pas rouverts systématiquement.

| Priorité | Action attendue | Responsable proposé |
|---|---|---|
| 1 | Spécifier les règles par article : catégories, quantité, variantes, suppléments, annulation et capacité | Vina, avec l’implémentation |
| 2 | Valider en G2 la page stable, la recommandation d’enregistrement serveur avant redirection, les statuts et l’annulation | Équipe technique / Vina ; vérifier sans envoyer automatiquement |
| 3 | Comparer T2/lavande/autres palettes avec les photos réelles et inventorier actifs/droits/consentements | Vina / porteur |
| 4 | Valider l’arborescence simple et les quatre parcours avant spécialisation | Vina / porteur |
| 5 | Documenter Supabase + PostgreSQL D-27, benchmark Netlify/Vercel/Cloudflare D-31, comptes, propriété/transfert, coûts et sortie sans inventer de budget | Porteur / prestataire |
| 6 | Fixer budgets de performance, évaluer WCAG après implémentation et définir sauvegardes/RPO/RTO/maintenance | Porteur / prestataire / Vina |
| 7 | Faire analyser les obligations applicables avant production ou données réelles | Vina / conseil compétent |
| 8 | Examiner les prompts de sprints un par un après G3/G4, puis uniquement dans le cadre explicitement autorisé | Porteur / équipe technique |

## 8. Conclusion sur la préparation à l’implémentation

**Statut actuel : PARTIE I validée ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 pour l’audit de l’écosystème et de l’agentique.** Les exigences sont observables et reliées à des tests futurs non exécutés ; les risques et points non actés restent listés dans le registre des questions. G5 reste non autorisée.

Le dossier PARTIE II est clos ; la prochaine étape est la revue humaine du dossier `09-partie-iii/`. Ce bilan ne revendique aucune architecture implémentée, aucune mesure, aucun test, aucune conformité juridique et aucune mise en production.
