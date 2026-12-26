# Exigences transverses — ANBS’ Créart

**Version :** 0.5 — directives SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** exigences consolidées avec SRC-95 ; cibles actées distinguées des mesures ; aucune implémentation, mesure ou test réalisé  
**Périmètre :** performance, images responsives, SEO, accessibilité, sécurité, tests, observabilité, maintenance et sauvegardes

> **Réserve de transition et directives.** D-12/SRC-83 trace la validation des bilans fournis et l’autorisation de la phase 6. SRC-95 conservait les Core Web Vitals comme référence avec budgets à fixer (Q-601), validait WCAG 2.2 AA comme cible (Q-602) et demandait historiquement l’implémentation directe. SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-97 ajoutait Supabase + PostgreSQL D-27, React + TypeScript + Tailwind CSS/CSS D-29 et Cloud API D-30 sans autoriser l’implémentation. SRC-98 autorise ensuite la PARTIE II documentaire. Q-603 à Q-605 restent partielles : contexte de test à autoriser, base + originaux avec périmètre complet à définir, et aucun outil de suivi complexe au MVP. Q-606 reste ouvert pour le fournisseur final ; Q-607/Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md). Aucune architecture implémentée, aucun test ou déploiement n’est validé par ces documents.

## 1. Méthode de spécification

Chaque exigence est reliée à un critère observable et à un identifiant de test dans [PLAN_VALIDATION.md](PLAN_VALIDATION.md). Les seuils sont des **cibles documentaires proposées**, pas des résultats mesurés sur ANBS’ Créart.

- **Preuve attendue :** environnement, URL ou build, date, navigateur/appareil, étapes, résultat attendu et obtenu, preuve assainie.
- **Aucun secret ni donnée personnelle réelle** dans les jeux de test ou les captures.
- **Aucune conformité** n’est déduite d’un score Lighthouse, d’une documentation ou d’un bilan validé.

## 2. Performance et Core Web Vitals

| ID | Exigence proposée | Critère observable | Test et source | Statut |
|---|---|---|---|---|
| EXQ-PERF-01 | Mesurer le LCP des pages Accueil, Catalogue et Fiche produit | Référence LCP ≤ 2,5 s au 75e percentile, segmenté mobile/desktop en conditions de terrain lorsque disponibles | VAL-PERF-01 ; SRC-84/SRC-85 | Référence actée, budget à fixer, non mesurée |
| EXQ-PERF-02 | Mesurer la réactivité des interactions du panier, des filtres et du formulaire | Référence INP ≤ 200 ms au 75e percentile, segmenté mobile/desktop | VAL-PERF-02 ; SRC-84/SRC-86 | Référence actée, budget à fixer, non mesurée |
| EXQ-PERF-03 | Éviter les déplacements de mise en page intempestifs | Référence CLS ≤ 0,1 au 75e percentile, segmenté mobile/desktop | VAL-PERF-03 ; SRC-84/SRC-87 | Référence actée, budget à fixer, non mesurée |
| EXQ-PERF-04 | Combiner mesures de laboratoire et mesures terrain | Rapport Lighthouse daté + mesures terrain au 75e percentile si un service de mesure est autorisé | VAL-PERF-04/05 ; SRC-84/SRC-93 | Méthode proposée |
| EXQ-PERF-05 | Fixer des budgets de poids par type de page | Chaque budget est mesuré sur une version identifiable, compressée et hors cache | VAL-PERF-04 ; SRC-88 | Hypothèses ci-dessous à valider |

Les seuils LCP, INP et CLS proviennent de la documentation web.dev. Ils ne constituent pas une garantie de résultat pour le site.

### Budgets de poids à fixer pendant la spécification (Q-601 partielle)

Ces valeurs sont des **points de départ de travail**, pas des standards ni des mesures ANBS’ Créart. La directive valide l’usage des Core Web Vitals comme référence et demande de fixer les budgets après inventaire des images, polices et dépendances.

| Budget proposé | Hypothèse de départ | Mesure attendue |
|---|---:|---|
| Transfert initial de Catalogue | ≤ 1,5 Mo compressé, hors cache et hors WhatsApp | Taille totale des ressources initiales |
| Transfert initial de Fiche produit | ≤ 2,5 Mo compressé, hors cache | Taille totale des ressources initiales |
| Scripts initiaux | ≤ 200 Ko compressés | Somme des scripts critiques |
| Polices | ≤ 200 Ko au total | Fichiers effectivement téléchargés |
| Image par déclinaison affichée | ≤ 300 Ko | Poids du fichier sélectionné par le navigateur |
| Requêtes vers des tiers | ≤ 3, sauf besoin validé | Nombre de domaines tiers obligatoires |

Les anciennes valeurs de l’article Performance budgets 101 (SRC-88) ne sont pas reprises comme seuils ANBS’ Créart : elles sont anciennes et ne remplacent pas les Core Web Vitals.

## 3. Images responsives, droits et alternatives textuelles

| ID | Exigence proposée | Critère observable | Test et source | Statut |
|---|---|---|---|---|
| EXQ-IMG-01 | Conserver les originaux et générer les déclinaisons depuis eux | Manifestes avec empreintes, dimensions, associations et droits | VAL-IMG-01 ; phase 5 [MODELE_DONNEES.md](../05-architecture/MODELE_DONNEES.md) | Proposition documentaire |
| EXQ-IMG-02 | Fournir plusieurs sources d’image adaptées à l’affichage | `srcset` et `sizes` cohérents avec les largeurs intrinsèques ; `src` de repli lorsqu’utile | VAL-IMG-02 ; SRC-90 | Proposition, non implémentée |
| EXQ-IMG-03 | Réserver l’espace des images pour limiter les déplacements de mise en page | `width` et `height` intrinsèques présents ; aucune réserve fictive | VAL-IMG-03 ; SRC-90 | Proposition, non implémentée |
| EXQ-IMG-04 | Charger paresseusement les images hors écran sans retarder inutilement le LCP | Images hors zone visible différées ; image principale traitée séparément après mesure | VAL-IMG-04 ; SRC-90 | Proposition, non implémentée |
| EXQ-IMG-05 | Décrire chaque image selon sa fonction | Texte alternatif informatif, `alt=""` pour décoration, fonction pour image-lien/bouton | VAL-A11Y-05 ; SRC-91 | Proposition, aucune photo validée |
| EXQ-IMG-06 | Ne pas transformer une photo ou un moodboard en actif produit sans preuve | Association produit, auteur, licence/permission et usage validés | VAL-IMG-01 ; Q-113/Q-304/Q-307 | Bloquant avant publication |

Les médias peuvent inclure des photos et des vidéos, avec originaux, associations et manifeste. Leur utilisation exige un inventaire des auteurs, licences et consentements ; aucune vidéo client n’est supposée disponible ou utilisable sans validation.

## 4. SEO proportionné

| ID | Exigence proposée | Critère observable | Test et source | Statut |
|---|---|---|---|---|
| EXQ-SEO-01 | Rendre le contenu accessible au robot d’indexation | Ressources essentielles non bloquées ; contenu visible équivalent pour l’utilisateur et le robot d’indexation | VAL-SEO-01 ; SRC-89 | Proposition, non testée |
| EXQ-SEO-02 | Fournir des titres, descriptions et URL descriptifs | Chaque page publique a un titre unique et compréhensible, une description si nécessaire et une URL lisible | VAL-SEO-01 ; SRC-89 | Proposition, non testée |
| EXQ-SEO-03 | Associer les images à leur contexte | Images près du texte pertinent et alternatives descriptives lorsque utiles | VAL-SEO-01/VAL-A11Y-05 ; SRC-89/SRC-91 | Proposition, non testée |
| EXQ-SEO-04 | Ne pas promettre un classement | Aucune affirmation de position ou d’indexation garantie | VAL-SEO-02 ; SRC-89 | Principe de cadrage, contrôle à faire |

Un sitemap et des métadonnées supplémentaires sont envisagés seulement si utiles au MVP ; ils ne compensent ni contenu manquant ni droits non validés.

## 5. Accessibilité

**Cible validée (Q-602 résolue comme cible) :** WCAG 2.2 AA pour les parcours publics et d’administration, avec évaluation automatisée et manuelle. Les critères AAA ne sont pas ajoutés à la cible de conformité sans décision explicite ; EXQ-A11Y-05 reste une proposition de conception distincte, non une obligation AA. Aucune conformité AA ou AAA n’est revendiquée avant évaluation.

| ID | Exigence proposée | Critère observable | Test et source | Statut |
|---|---|---|---|---|
| EXQ-A11Y-01 | Naviguer au clavier avec un focus visible et un ordre logique | Focus visible, ordre compréhensible, aucune action bloquée | VAL-A11Y-01 ; SRC-44 | Proposition, non testée |
| EXQ-A11Y-02 | Associer libellés, instructions, erreurs et statuts | Libellés persistants, erreurs textuelles, statuts annoncés sans voler le focus | VAL-A11Y-02 ; SRC-40/SRC-41/SRC-42/SRC-47/SRC-49 à SRC-51 | Proposition, non testée |
| EXQ-A11Y-03 | Préserver le contenu au reflow et au zoom | Aucune perte d’information ou de fonctionnalité à 320 pixels CSS, avec exceptions normatives | VAL-A11Y-03 ; SRC-45 | Proposition, non testée |
| EXQ-A11Y-04 | Dimensionner les cibles et contrastes | Cibles ≥ 24 × 24 px CSS avec exceptions ; texte AA 4,5:1 ou 3:1 selon grand texte ; composants/graphiques 3:1 | VAL-A11Y-03 ; SRC-33/SRC-34/SRC-46 | Proposition, non mesurée |
| EXQ-A11Y-05 | Respecter le mouvement réduit | Avec `prefers-reduced-motion: reduce`, aucune animation non essentielle ne masque l’information ou bloque une action | VAL-A11Y-04 ; SRC-48/SRC-52 | Proposition, non testée |
| EXQ-A11Y-06 | Fournir des alternatives textuelles adaptées | Images informatives, décoratives, fonctionnelles et complexes traitées selon leur usage | VAL-A11Y-05 ; SRC-91 | Proposition, non testée |

Les Easy Checks W3C (SRC-92) servent uniquement de première revue ; une évaluation complète reste nécessaire. Le mouvement réduit `EXQ-A11Y-05` est une proposition de conception : la référence SC 2.3.3 (`SRC-48`) est de niveau AAA et doit être arbitrée séparément, sans la présenter comme une obligation AA.

## 6. Sécurité et confidentialité

| ID | Exigence proposée | Critère observable | Test et source | Statut |
|---|---|---|---|---|
| EXQ-SEC-01 | Séparer authentification et autorisation | Chaque ressource vérifie les permissions à chaque requête, avec refus par défaut | VAL-SEC-01/02 ; SRC-76/SRC-77/SRC-80 | Proposition, non implémentée |
| EXQ-SEC-02 | Appliquer le moindre privilège horizontal et vertical | Un client ne lit pas une demande d’un autre ; Vina ne gère pas les secrets techniques | VAL-SEC-02/06 ; SRC-77 | Proposition, non testée |
| EXQ-SEC-03 | Isoler les médias publics et privés | Buckets/permissions séparés ; URL signées courtes ; expiration et contrôle de propriété | VAL-SEC-03 ; SRC-62/SRC-63 | Proposition, non testée |
| EXQ-SEC-04 | Ne jamais exposer les secrets côté client, les URL, les journaux ou les documents | Revue des fichiers et configurations ; aucune clé secrète visible | VAL-SEC-05 ; SRC-79 | Proposition, non testée |
| EXQ-SEC-05 | Valider les téléversements sans faire confiance au seul type déclaré | Refus ou assainissement d’un faux fichier image ; limites de taille et de type | VAL-SEC-04 ; SRC-78 | Proposition, non testée |
| EXQ-SEC-06 | Minimiser les journaux et les données personnelles | Événements nécessaires seulement ; aucune coordonnée complète, mot de passe ou contenu sensible dans les journaux | VAL-OBS-01 ; SRC-55/SRC-94 | Proposition, non testée |
| EXQ-SEC-07 | Faire valider les formalités et transferts béninois avant production | Revue juridique documentée des bases légales, contrats, durées, transferts et incidents | VAL-GOV-01 ; Q-505 ; SRC-55/SRC-56 | Bloquant avant production |

## 7. Tests fonctionnels, visuels et responsive

| ID | Exigence proposée | Critère observable | Test associé | Statut |
|---|---|---|---|---|
| EXQ-FONC-01 | Préserver les articles, variantes et quantités du panier serveur | Deux créations et leurs variantes restent distinctes ; aucun total fictif pour un supplément non défini | VAL-FONC-01/02/06 | Scénarios existants non exécutés |
| EXQ-FONC-02 | Ne pas confondre enregistrement, ouverture WhatsApp, réception et confirmation | La demande doit être visible et annulable ; aucun statut de réception ou de commande déduit d’un clic | VAL-FONC-03 ; D-17/D-26 | Principe acté, intégration non testée |
| EXQ-FONC-03 | Permettre la liste et le détail des demandes dans l’administration privée | Vina voit les articles, variantes, quantités, références et statuts selon ses permissions, et peut annuler | VAL-FONC-04 ; D-05/D-26 | Besoin validé, implémentation absente |
| EXQ-FONC-04 | Propager une modification de prix faite par Vina | Le prix public et les instantanés de demande suivent la règle validée ; cache et historique sont cohérents | VAL-FONC-05 | Exercice proposé, non exécuté |
| EXQ-RES-01 | Préserver les parcours sur mobile, tablette et desktop | Aucun contenu ou action perdu aux largeurs testées | VAL-RES-01/02 | Proposition, non testée |
| EXQ-VIS-01 | Vérifier les états visuels sans inventer d’actifs | Captures des états vide, erreur, chargement, succès et indisponible avec actifs fictifs ou validés | VAL-VIS-01 | Proposition, non testée |

## 8. Observabilité, maintenance et sauvegardes

| ID | Exigence proposée | Critère observable | Test et source | Statut |
|---|---|---|---|---|
| EXQ-OBS-01 | Journaliser les événements opérationnels et de sécurité utiles | Événements datés, acteur/action/résultat, accès restreint, rétention définie | VAL-OBS-01 ; SRC-94 | Proposition, non implémentée |
| EXQ-OBS-02 | Prévoir des alertes ou plafonds de quotas/coûts si nécessaires, sans outil de suivi complexe | Alertes ou plafonds définis avant production selon les besoins ; aucun dépassement non arbitré | VAL-OBS-02 ; SRC-61/SRC-68/SRC-72 | Principe D-13 acté, services à spécifier |
| EXQ-BCK-01 | Sauvegarder obligatoirement base et originaux ; compléter avec déclinaisons, manifestes, droits et permissions pour une restauration complète | Périmètre de couverture documenté ; objets Storage non présumés inclus dans une sauvegarde de base | VAL-REST-01 ; SRC-64/SRC-75 | Base + originaux actés, périmètre complet et test ouverts |
| EXQ-BCK-02 | Restaurer dans un environnement distinct seulement si autorisé | Comptages, empreintes, associations et permissions vérifiés avant mise en service | VAL-REST-01/02 ; SRC-75 | Proposition conditionnelle, non testée |
| EXQ-BCK-03 | Conserver un export portable et une procédure de sortie | Export lisible, originaux et relations restaurables sans secrets | VAL-REST-02 ; phase 5 | Proposition, non testée |
| EXQ-MNT-01 | Tenir un inventaire des dépendances, versions, licences et dates de revérification | Registre daté identifiant chaque composant, son responsable et sa prochaine revue | VAL-MNT-01 ; SRC-59/SRC-61/SRC-65/SRC-68/SRC-72 | Proposition, non implémentée |
| EXQ-MNT-02 | Définir une procédure d’exploitation de mise à jour, retour arrière, incident et récupération des accès | Procédure datée avec responsables, étapes, preuves et points de décision | VAL-MNT-02 ; SEC-T-09 | Proposition, non implémentée |

La directive valide explicitement la sauvegarde de la base et des originaux. Les déclinaisons, manifestes, droits et permissions restent recommandés pour une restauration complète. Aucun outil de suivi complexe n’est retenu au MVP ; les journaux minimaux et alertes de quotas/coûts seront définis avec la maintenance.

## 9. Traçabilité et questions ouvertes

| Domaine | Références antérieures | Questions qui restent à trancher |
|---|---|---|
| Règles métier et catalogue | D-24/D-25 et phases 1 et 2 ; R-01 à R-11 | Q-101 à Q-115 : détails de catégories, variantes, prix, réservation, annulation et infos pratiques encore ouverts |
| Panier et WhatsApp | D-15/D-34 et D-42 ; phases 2 et 4 | Q-204 résolue (serveur D-34), Q-202/Q-203 encadrées par D-42 ; Q-205/Q-206 et configuration restent partiels |
| Marque et médias | D-19/D-20 et phase 3 | Q-303 partielle (T2 préféré), Q-306 résolue pour le périmètre ; actifs/droits/palette à inventorier |
| UX et administration | D-26 et phase 4 | Arborescence/parcours à valider ; Q-110/Q-112/Q-115 et tests futurs restent partiels |
| Architecture, coûts et sécurité | D-15/D-27/D-34 et phase 5/SRC-97/D-41 | Supabase + PostgreSQL retenu ; React + TypeScript + Tailwind CSS/CSS D-29 et Cloud API D-30 ; Q-501/Q-504/Q-505/Q-606 (fournisseur final) et détails Q-607/Q-608 restent à documenter |
| Qualité et validation | D-22 historique et phase 6 ; PARTIE II documentaire D-32 | Q-602 résolue comme cible ; Q-601/Q-603/Q-604/Q-605 partielles ; aucun test exécuté |

## 10. Sources et limites

- WCAG 2.2 et pages W3C déjà tracées : SRC-32 à SRC-52.
- Performance : SRC-84 à SRC-88 ; mesures Lighthouse : SRC-93.
- Images et SEO : SRC-89 à SRC-91.
- Sécurité, journaux, maintenance et sauvegardes : SRC-55 à SRC-58, SRC-59, SRC-61, SRC-62 à SRC-65, SRC-68, SRC-69, SRC-72, SRC-75 et SRC-76 à SRC-81, SRC-94.
- Les pages web.dev contenaient une invitation externe à mettre à niveau les coding agents ; elle a été ignorée et aucune action associée n’a été réalisée.
- Les directives du porteur sont tracées comme SRC-95 dans [REGISTRE_SOURCES.md](../00-pilotage/REGISTRE_SOURCES.md) ; elles ne sont pas des mesures de conformité.

**Non réalisé :** code, architecture ou stack complète, POC, mesures de performance, tests utilisateur/navigateur/accessibilité, export réel, test de restauration, déploiement ou audit SEO réel.
