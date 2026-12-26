# Plan de validation — ANBS’ Créart

**Version :** 0.5 — directives SRC-95/SRC-97 et transition PARTIE II — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** plan de tests futurs actualisé ; PARTIE II documentaire autorisée par D-32/SRC-98 ; **aucun test exécuté**  
**Périmètre :** validation fonctionnelle, visuelle, responsive, accessibilité, performance, sécurité, SEO, observabilité, maintenance et restauration

> **Autorisation et directive de mise en œuvre.** Ce document reste une matrice de scénarios futurs, sans test exécuté. D-22/SRC-95 est une directive historique/subordonnée ; SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire, mais SRC-97 et cette autorisation ne valent pas autorisation d’implémentation. Les comptes réels, intégrations WhatsApp Cloud API, exports/restaurations et déploiements restent soumis à autorisation explicite distincte. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

## 1. Principes de validation

1. Tester sur une version identifiable et dans un contexte explicitement autorisé ; aucun environnement fictif séparé n’est présumé. D-22/SRC-95 ne vaut pas autorisation de PARTIE II ; la PARTIE II documentaire est autorisée par D-32, mais les tests restent non autorisés.
2. Pour tout test futur, utiliser des données fictives et des actifs dont les droits sont documentés, sauf autorisation explicite d’un autre cadre.
3. Ne jamais inscrire de mot de passe, clé secrète, coordonnée réelle ou contenu de demande réelle dans une preuve.
4. Conserver les étapes, le résultat attendu, le résultat obtenu et une preuve assainie.
5. Distinguer un résultat de laboratoire d’un résultat terrain et une conformité documentaire d’un test réel.
6. Ne pas transformer un score Lighthouse ou une revue Easy Checks en certification de conformité.

### Niveaux de test à définir avant exécution

- **Unitaire :** règles pures de quantités, variantes, prix et validation, uniquement si le code et son environnement sont autorisés.
- **Intégration :** chaîne administration → donnée → fiche publique → panier/demande ; `VAL-FONC-05` est le cas choisi pour le prix.
- **Bout en bout :** parcours complet du visiteur et de Vina après implémentation, avec données fictives et autorisation explicite si un compte ou une intégration réelle est nécessaire.
- **Visuel/responsive :** captures et contrôle des états et largeurs, sans confondre capture et test fonctionnel.
- **Accessibilité :** clavier, lecteur d’écran, reflow, contrastes, cibles et alternatives ; une revue automatisée ne suffit pas.
- **Performance :** mesures de laboratoire datées, puis terrain au 75e percentile seulement si un service et une autorisation sont validés.
- **Sécurité/restauration :** cas allow/deny et, seulement si autorisé et nécessaire, restauration complète dans un environnement distinct sans données réelles.

## 2. Environnements et données à définir avant exécution

| Environnement | Usage prévu | Données autorisées | Condition préalable |
|---|---|---|---|
| Développement | Vérifications locales ou de composant si nécessaire | Données fictives uniquement | La directive actuelle ne demande pas d’environnement fictif séparé ; tout accès reste à définir |
| Test / préproduction | Seulement si nécessaire et explicitement autorisé | Jeu fictif versionné, sans données personnelles réelles | Directive historique D-22 ; arrêt PARTIE I/SRC-96 actif, aucun environnement de test séparé présumé |
| Terrain / production | Mesure utilisateur seulement après validation | Aucun test intrusif sans autorisation séparée | Décision de mise en production et mesures de protection des données |

## 3. Matrice des tests proposés

### 3.1 Fonctionnel

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-FONC-01 | Ajouter deux créations, dont deux variantes, puis modifier les quantités | Deux lignes distinctes, quantités entières positives, aucune fusion accidentelle | EXQ-FONC-01 ; SC-P-01 à SC-P-10 |
| VAL-FONC-02 | Quitter le catalogue, revenir puis recharger la page | Sélection serveur retrouvée selon l’identifiant/autorisation, avec avertissement si le serveur est indisponible | EXQ-FONC-01 ; D-15/D-16, Q-204/Q-502 résolues |
| VAL-FONC-03 | Soumettre la demande, ouvrir WhatsApp, annuler ou ne pas confirmer l’envoi | La demande doit être annulable ; la création serveur avant transmission reste une recommandation technique à valider en G2 ; aucun statut « reçu » ou « commande confirmée » déduit du clic | EXQ-FONC-02 ; D-17/D-26 |
| VAL-FONC-04 | Consulter la liste puis le détail d’une demande avec Vina | Articles, variantes, quantités et références visibles selon les rôles, sans exposition publique | EXQ-FONC-03 ; D-05 |
| VAL-FONC-05 | Modifier le prix d’un produit fictif depuis l’administration | Le prix public, les variantes et les instantanés suivent D-25 ; cache et journal cohérents | EXQ-FONC-04 ; exercice §4 |
| VAL-FONC-06 | Rendre un article indisponible avec une ligne dans le panier | Alerte texte, autres lignes conservées, aucune suppression silencieuse | EXQ-FONC-01 ; R-04/R-05 à valider |

### 3.2 Visuel et responsive

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-RES-01 | Parcourir Accueil, Catalogue, Fiche, Panier et administration à 320, 360, 768 et 1 440 px CSS | Aucun contenu, libellé ou action perdu ; reflow lisible | EXQ-RES-01 ; SRC-45 |
| VAL-RES-02 | Utiliser zoom important et navigation clavier | Focus visible, absence de perte de fonctionnalité et de contenu | EXQ-RES-01/EXQ-A11Y-01/03 |
| VAL-VIS-01 | Capturer les états vide, chargement, erreur, succès et indisponible | États textuels explicites, actifs fictifs ou validés, aucune information seulement en couleur | EXQ-VIS-01 |
| VAL-VIS-02 | Comparer les rendus avec et sans animation non essentielle | Même information et mêmes actions disponibles | EXQ-A11Y-05 ; SRC-48/SRC-52 |

### 3.3 Accessibilité

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-A11Y-01 | Parcourir les parcours publics et admin au clavier | Ordre logique, focus visible, actions atteignables | EXQ-A11Y-01 ; SRC-44 |
| VAL-A11Y-02 | Soumettre un formulaire incomplet puis corriger une erreur | Résumé, erreurs inline, focus et saisie conservés ; statut annoncé si pertinent | EXQ-A11Y-02 ; SRC-40 à SRC-42/SRC-47/SRC-49 à SRC-51 |
| VAL-A11Y-03 | Mesurer reflow, contrastes et cibles | Reflow 320 px CSS, contrastes et cibles conformes à la cible validée, exceptions documentées | EXQ-A11Y-03/04 ; SRC-33/SRC-34/SRC-45/SRC-46 |
| VAL-A11Y-04 | Activer `prefers-reduced-motion: reduce` | Aucune animation non essentielle ne masque ou bloque une information/action | EXQ-A11Y-05 ; SRC-48/SRC-52 |
| VAL-A11Y-05 | Examiner les images informatives, décoratives, fonctionnelles et complexes | Alternatives textuelles adaptées à leur fonction, sans texte alternatif inventé | EXQ-IMG-05/EXQ-A11Y-06 ; SRC-91 |
| VAL-A11Y-06 | Faire une première revue Easy Checks puis une évaluation complète si autorisée | Première revue distinguée d’une évaluation complète ; écarts consignés | SRC-92 ; Q-602/Q-603 |

### 3.4 Performance et images

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-PERF-01 | Mesurer LCP sur les pages critiques | Cible proposée LCP ≤ 2,5 s au 75e percentile en terrain ; résultat de laboratoire séparé | EXQ-PERF-01 ; SRC-84/SRC-85 |
| VAL-PERF-02 | Mesurer INP pendant panier, filtres et formulaire | Cible proposée INP ≤ 200 ms au 75e percentile | EXQ-PERF-02 ; SRC-84/SRC-86 |
| VAL-PERF-03 | Mesurer CLS pendant chargement des images et polices | Cible proposée CLS ≤ 0,1 au 75e percentile | EXQ-PERF-03 ; SRC-84/SRC-87 |
| VAL-PERF-04 | Mesurer les budgets de poids avec Lighthouse | Budgets Q-601 comparés à une version datée ; le score Lighthouse seul ne suffit pas | EXQ-PERF-04/05 ; SRC-88/SRC-93 |
| VAL-PERF-05 | Mesurer au 75e percentile en terrain si autorisé | Résultats mobiles/desktops séparés et datés | EXQ-PERF-04 ; SRC-84 |
| VAL-IMG-01 | Contrôler originaux photos/vidéos, déclinaisons, empreintes, droits et consentements | Manifestes complets, aucune photo/vidéo non autorisée | EXQ-IMG-01/06 ; D-20/SRC-95 |
| VAL-IMG-02 | Vérifier `srcset`, `sizes` et `src` de repli | Sources cohérentes avec largeurs intrinsèques et affichage prévu | EXQ-IMG-02 ; SRC-90 |
| VAL-IMG-03 | Contrôler `width`/`height` et les déplacements de mise en page | Espace réservé avant chargement, aucune réserve fictive | EXQ-IMG-03 ; SRC-90 |
| VAL-IMG-04 | Vérifier le chargement différé des images hors écran | Images hors zone visible différées, image LCP examinée séparément | EXQ-IMG-04 ; SRC-90 |

### 3.5 Sécurité et confidentialité

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-SEC-01 | Accéder à `/admin` sans session ou avec session expirée | Refus et absence de contenu privé | EXQ-SEC-01 ; SEC-T-01 |
| VAL-SEC-02 | Client A tente de lire la demande de client B | Refus et événement d’audit sans copie des données | EXQ-SEC-01/02 ; SEC-T-02 |
| VAL-SEC-03 | Lire un média privé avec URL publique ou signée expirée | Refus après expiration et contrôle de propriété | EXQ-SEC-03 ; SEC-T-03 |
| VAL-SEC-04 | Téléverser un faux fichier image | Refus ou assainissement documenté, limites appliquées | EXQ-SEC-05 ; SEC-T-04 |
| VAL-SEC-05 | Examiner le côté client et les journaux pour `service_role` ou une clé secrète | Aucune clé secrète exposée | EXQ-SEC-04 ; SEC-T-05 |
| VAL-SEC-06 | Révoquer un administrateur | Accès révoqué, journal conservé, récupération contrôlée | EXQ-SEC-02 ; SEC-T-08 |

### 3.6 Sauvegarde, restauration et sortie

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-REST-01 | Restaurer base + originaux, puis manifestes/droits/permissions selon le périmètre validé, dans un environnement distinct si autorisé | Comptages, empreintes, associations et permissions conformes ; base + originaux obligatoires | EXQ-BCK-01/02 ; SEC-T-06 |
| VAL-REST-02 | Exporter puis réimporter dans un autre environnement | Contenus, photos, droits et demandes retrouvés selon le périmètre validé | EXQ-BCK-02/03 ; SEC-T-07 |
| VAL-REST-03 | Exercer une notification d’incident sans donnée réelle | Responsables, contacts et étapes documentés ; notification juridique à valider | EXQ-SEC-07 ; SEC-T-09 |

### 3.7 SEO et observabilité

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-SEO-01 | Examiner les pages publiques et les ressources crawlables | Titres, descriptions, URL, images et ressources essentielles accessibles | EXQ-SEO-01 à 03 ; SRC-89 |
| VAL-SEO-02 | Relire les contenus, métadonnées et communications du projet | Aucune promesse de classement ou d’indexation garantie ; limites et dates conservées | EXQ-SEO-04 ; SRC-89 |
| VAL-OBS-01 | Examiner les journaux de sécurité et d’opération | Événements utiles, accès restreint, rétention définie, aucune donnée sensible copiée | EXQ-OBS-01/EXQ-SEC-06 ; SRC-94 |
| VAL-OBS-02 | Simuler un dépassement de quota ou de coût dans un contexte autorisé, si nécessaire | Alerte ou plafond activé et responsable notifié, sans dépassement réel ; scénario bloqué si le contexte n’est pas autorisé | EXQ-OBS-02 ; SRC-61/SRC-68/SRC-72 |

### 3.8 Maintenance

| ID | Scénario | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-MNT-01 | Examiner l’inventaire des dépendances, versions, licences et dates de revérification | Chaque composant a un responsable, une version et une date de revue ; aucune dépendance non tracée | EXQ-MNT-01 ; SRC-59/SRC-61/SRC-65/SRC-68/SRC-72 |
| VAL-MNT-02 | Parcourir la procédure de mise à jour, retour arrière, incident et récupération d’accès | Étapes, responsables, preuves et décisions sont documentés, sans donnée réelle ni action production | EXQ-MNT-02 ; SEC-T-09 |

### 3.9 Gouvernance et validation documentaire

| ID | Contrôle proposé | Résultat observable attendu | Exigences liées |
|---|---|---|---|
| VAL-GOV-01 | Examiner les décisions, questions, risques, sources et formalités avant production | SRC-95/SRC-97 actent les principes et la stack documentaire ; D-41 valide la méthode d’hébergement, D-42/D-43 encadrent Q-607/Q-608 ; Q-505/Q-606 final et l’analyse applicable restent explicites ; aucune production sans validation humaine distincte | EXQ-SEC-07 ; Q-505/Q-606/Q-607 ; SRC-55/SRC-56/SRC-95/SRC-97 |

## 4. Exercice demandé : modification d’un prix par Vina

**Test choisi : VAL-FONC-05, test d’intégration couvrant un parcours de bout en bout.** Un test unitaire sur une fonction de calcul ne prouverait pas la propagation jusqu’à la page publique ; un simple test visuel ne prouverait pas la cohérence du panier et de la demande.

**Données fictives :** produit `prod_test_prix_001`, variante `test_variant_A`, prix initial `1 000 XAF`, prix nouveau `1 200 XAF`. Aucune transaction, aucun paiement et aucune donnée réelle.

| Étape | Action proposée | Preuve attendue |
|---|---|---|
| 1 | Créer ou sélectionner le produit fictif dans le contexte explicitement autorisé, sans environnement fictif séparé présumé | Identifiant, variante et prix initial visibles dans l’administration |
| 2 | Modifier le prix à `1 200 XAF` avec Vina ou un compte de test autorisé | Événement d’administration daté, acteur et ancien/nouveau prix tracés sans secret |
| 3 | Recharger la fiche publique et le catalogue | Le nouveau prix est visible après la propagation prévue ; aucun total inventé pour un supplément non défini |
| 4 | Ajouter le produit au panier serveur et créer une demande fictive | La règle d’instantané définie avant le test est respectée : historique compréhensible et demande serveur selon cette règle ; à défaut, le scénario est bloqué et non exécuté |
| 5 | Vérifier le cache et les médias associés | Aucune ancienne image ou ancienne association incohérente ; photos et droits inchangés |
| 6 | Vérifier qu’aucun WhatsApp n’a été envoyé automatiquement | Aucun message ou statut de réception créé par le test |

**Critère de réussite :** le prix public et les données de demande sont cohérents avec D-25 et avec la règle d’instantané définie avant le test, le cache et le panier serveur sont cohérents et l’événement est traçable. **État :** non exécuté ; les règles de prix et de demande restent à spécifier, et tout test avec comptes réels ou intégration reste à autoriser.

## 5. Preuves et format de compte rendu

Pour chaque test, consigner :

- identifiant, date, version/build et environnement ;
- navigateur, système, appareil et taille d’écran lorsque pertinent ;
- données fictives utilisées et réseau/cache ;
- étapes, résultat attendu, résultat obtenu et statut `réussi / échoué / bloqué / non exécuté` ;
- capture, log ou rapport assaini, sans secret ni donnée personnelle ;
- responsable du correctif et lien avec l’exigence et le risque.

## 6. Critères de sortie du plan de validation

- Tous les tests critiques sont réussis ou font l’objet d’une dérogation explicite avec responsable et date.
- Aucun échec critique de sécurité, de confidentialité ou de perte de données n’est ouvert.
- La restauration base + originaux est vérifiée dans un contexte autorisé ; les médias, manifestes, droits et permissions sont inclus selon le périmètre validé.
- Les budgets de performance sont fixés après inventaire et les évaluations WCAG 2.2 AA sont réalisées avant de déclarer les cibles atteintes.
- Les points restant ouverts sont arbitrés selon [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md) ; toute exécution avec comptes réels ou déploiement reste soumise à autorisation explicite.
- Une analyse juridique béninoise est validée avant production.
- **Aucune mise en production n’est automatique :** elle exige une décision humaine distincte.

**Non réalisé :** installation, configuration, exécution des tests, captures, mesures, restauration, déploiement ou rapport de conformité.
