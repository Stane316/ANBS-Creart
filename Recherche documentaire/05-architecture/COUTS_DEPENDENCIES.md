# Coûts, quotas et dépendances — ANBS’ Créart

**Version :** 0.6 — directives SRC-95 et SRC-97 — réconciliation PARTIE II  
**Date des consultations :** 25 décembre 2026  
**Statut :** hypothèses de coûts à revérifier ; Supabase + PostgreSQL retenu D-27 ; Netlify/Vercel privilégiés pour le benchmark D-31, fournisseur final Q-606 ouvert ; aucun budget validé  
**Devise des sources :** USD, pages dynamiques ; taxes, frais locaux et conversion XAF non inclus

> Les montants ci-dessous sont des **relevés datés**, pas des devis. Les pages peuvent changer et certaines affichent plusieurs tarifs selon le contexte. Aucun tarif béninois ou XAF convergent n’a été établi. Il faut obtenir les devis du registraire, de l’hébergeur local éventuel, des applications, du support et de la maintenance avant arbitrage.

> **Directive SRC-97 :** Supabase + PostgreSQL est retenu pour base/authentification/persistance (D-27), React + TypeScript + Tailwind CSS/CSS pour le frontend (D-29), Cloud API pour WhatsApp (D-30), avec Netlify/Vercel privilégiés pour le benchmark et Cloudflare comme comparateur (D-31). Shopify et WordPress sont exclus (D-28). Les coûts historiques sont des hypothèses, pas des devis ou des choix. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

## 1. Modèle de coût à utiliser

Pour chaque option, calculer séparément :

```text
coût mensuel = abonnement (piste Supabase à revérifier)
             + calcul par projet
             + stockage de base et objets
             + egress et opérations
             + domaine/DNS
             + sauvegardes et exports
             + applications et messagerie
             + maintenance et support

coût de sortie = export + transfert + réimport + tests + temps de maintenance
```

Les coûts initiaux de développement et de migration sont distincts du coût récurrent. Les taxes et la conversion en XAF nécessitent une date de change et une facturation locales ; elles ne sont pas inventées ici.

## 2. Hypothèses fictives pour comparer les quotas

Ces volumes ne décrivent pas le catalogue réel de Vina.

| Hypothèse | Catalogue et médias | Usage mensuel | Ce que cela permet de calculer |
|---|---|---|---|
| HYP-A — petit catalogue | 100 produits, 300 originaux de 2 Mo = 600 Mo ; déclinaisons estimées à 180 Mo ; total arrondi à 0,8 Go | 2 000 visites ; 50 demandes | Stockage et franchises ; pas de coût de trafic sans taille moyenne des pages |
| HYP-B — croissance | 500 produits, 1 500 originaux de 3 Mo = 4,5 Go ; déclinaisons estimées à 1,5 Go ; total arrondi à 6 Go | 20 000 visites ; 300 demandes | Seuil de stockage et opérations ; pas de devis complet |

Les visites et demandes ne suffisent pas à calculer l’egress : il faut mesurer le poids des pages, le taux de cache, les requêtes API et les médias réellement téléchargés.

## 3. Repères tarifaires et quotas consultés

### 3.1 Supabase + PostgreSQL — backend géré retenu D-27

Source principale : SRC-61, page de tarification consultée le 25 décembre 2026. Les montants sont en USD et les quotas peuvent évoluer.

| Élément | Free | Pro | Team |
|---|---|---|---|
| Abonnement affiché | À partir de 0 $/mois | À partir de 25 $/mois | À partir de 599 $/mois |
| Base | 500 Mo | 8 Go par projet, puis 0,125 $/Go | 8 Go par projet selon le tableau |
| Fichiers Storage | 1 Go | 100 Go, puis 0,0213 $/Go | 100 Go selon le tableau |
| Egress de base | 5 Go inclus | 250 Go inclus, puis 0,09 $/Go | 250 Go inclus selon le tableau |
| Egress cached Storage | 5 Go inclus | 250 Go inclus, puis 0,03 $/Go | 250 Go inclus selon le tableau |
| Auth MAU | 50 000 inclus | 100 000 inclus, puis 0,00325 $/MAU | 100 000 inclus, puis 0,00325 $/MAU |
| Sauvegardes automatiques | Non incluses | Quotidiennes, 7 jours | Quotidiennes, 14 jours |
| Pause | Après 1 semaine d’inactivité | Jamais | Jamais |
| Projets actifs | 2 maximum | Premier projet inclus ; autres à partir de 10 $/mois | Premier projet inclus ; autres à partir de 10 $/mois |

Autres repères de la même page :

- Pro et Team incluent **10 $/mois de crédit de calcul**, couvrant un projet Micro ; le calcul Micro est affiché à 10 $/mois. Pour un seul projet Micro Pro, la page indique donc un coût de base de 25 $/mois avant usage au-delà des quotas, pas 35 $/mois pour ce seul projet.
- PITR : **100 $/mois pour 7 jours de rétention**.
- Domaine personnalisé : **10 $/domaine/mois/projet** sur Pro/Team ; non inclus dans Free.
- Transformations d’images Pro/Team : 100 images sources incluses, puis **5 $/1 000 images sources** ; la période de facturation et le comptage exact doivent être confirmés.
- Téléversement maximal affiché : 50 Mo en Free et 500 Go en Pro/Team ; ce quota technique n’est pas un budget d’optimisation recommandé.
- Les taxes sont appliquées selon le pays de facturation lorsque requis ; le plafond de dépense Pro est activé par défaut et peut être désactivé, à configurer et vérifier.

La documentation des sauvegardes précise que les sauvegardes de base ne contiennent pas les objets Storage et que la suppression d’un projet est définitive (SRC-64). Le Free ne doit donc pas être présenté comme une solution de sauvegarde complète.

### 3.2 Netlify/Vercel/Cloudflare — comparateurs d’hébergement et stockage

Sources : SRC-68, SRC-69, SRC-70, SRC-71, SRC-72 et SRC-73, consultées le 25 décembre 2026.

| Élément | Relevé daté |
|---|---|
| R2 Free | 10 Go-mois/mois, 1 million d’opérations A et 10 millions d’opérations B par mois ; egress gratuit |
| R2 Standard — scénario du tarif actuel du changelog | 0,015 $/Go-mois ; opérations A 4,50 $/million ; opérations B 0,36 $/million (SRC-73) |
| R2 Standard — scénario du tarif nouveau | 0,0185 $/Go-mois ; mêmes opérations A/B ; la page de tarification affiche aussi ce montant dans son tableau (SRC-68/SRC-73) |
| R2 Infrequent Access | 0,01 $/Go-mois ; opérations A 9,00 $/million ; opérations B 0,90 $/million ; récupération 0,01 $/Go ; durée minimale de 30 jours |
| Egress R2 | Gratuit pour toutes les classes de stockage selon la page |
| Changement annoncé | Pour les nouveaux abonnements pay-as-you-go à partir du **1er janvier 2027**, Standard passe à 0,0185 $/Go-mois ; pour les abonnements existants, à partir du **15 mars 2027**, sauf contrat en cours jusqu’à son renouvellement (SRC-73) |
| Pages — ressources statiques | Requêtes statiques gratuites et illimitées sur Free et offres payantes |
| Pages Functions / Workers Free | 100 000 requêtes/jour pour le quota Workers Free, partagé selon le tableau Pages ; quota quotidien réinitialisé à minuit UTC |
| Workers Paid | Minimum de 5 $/mois/compte ; Standard : 10 millions de requêtes/mois incluses puis 0,30 $/million ; 30 millions de ms CPU/mois incluses puis 0,02 $/million |

Le changelog du 8 décembre 2026 présente **0,015 $/Go-mois comme tarif actuel** et **0,0185 $/Go-mois comme tarif nouveau**. La page de tarification consultée le 25 décembre 2026 affiche néanmoins 0,0185 $/Go-mois dans son tableau, tout en signalant la hausse future et en l’utilisant dans ses exemples. Cette divergence de présentation ne permet pas de choisir un tarif unique pour ANBS’ Créart : les scénarios ci-dessous conservent les deux montants et le tarif du compte devra être confirmé (SRC-68/SRC-73).

### 3.3 Shopify — option historique, exclue par D-28

Source : SRC-59, page de tarification consultée le 25 décembre 2026.

- La page affichait plusieurs montants selon l’affichage : Basic **29 $/39 $/mois**, Grow **89 $/105 $/mois**, Advanced **359 $/399 $/mois**, Plus **à partir de 2 300 $/mois**.
- Les taux de carte affichés allaient de **2,9 % + 30 ¢ à 2,25 % + 30 ¢** selon l’offre dans le premier extrait ; la page dynamique contient aussi d’autres taux et contexte. Ne pas retenir un taux unique sans vérifier l’offre, la devise, le pays et la date.
- L’hébergement, le domaine personnalisé et un certificat SSL sont annoncés dans la page consultée, mais le coût du nom de domaine chez un registraire reste séparé.
- Les applications, les frais de transaction tiers, les taxes et les besoins de sauvegarde/export ne sont pas chiffrés ici.

Pour le MVP ANBS’ Créart, le paiement en ligne est exclu **en aucun cas** (D-14). Il ne faut donc pas ajouter de frais de carte à un total de démonstration. Paiement et acomptes sont gérés par Vina sur WhatsApp, hors site ; toute évolution ultérieure exigerait une nouvelle décision explicite et des règles validées.

### 3.4 WordPress et open source auto-hébergé — options historiques, WordPress exclu par D-28

- Le cœur WordPress est sous GPLv2 ou ultérieure (SRC-65) : **aucun montant de licence du cœur n’est ajouté** dans ce modèle.
- Les thèmes et plugins ont leurs propres licences et coûts possibles ; la page officielle WordPress les considère comme des œuvres dérivées. Il faut les auditer individuellement.
- Hébergement, base, stockage, domaine, sauvegardes, supervision et maintenance n’ont pas de tarif officiel local consulté. Aucun total mensuel fictif n’est donné.

### 3.5 Domaine `.bj`

Le site NIC BJ indique un enregistrement via un registraire accrédité et un modèle registre–registraire–registrant (SRC-82). **Aucun montant numérique de domaine `.bj` n’a été retenu** dans cette étude. Il faut demander le tarif d’enregistrement, de renouvellement, de transfert et de restitution des accès à un registraire accrédité, avec date et taxes.

## 4. Exemples de calcul transparents

Ces exemples ne sont pas des factures et ne comprennent pas les taxes ni les services non chiffrés.

### 4.1 Supabase Pro, un projet Micro

Hypothèses : un seul projet Micro, HYP-A, pas de PITR au départ, un domaine personnalisé.

| Ligne | Calcul | Montant affiché |
|---|---|---:|
| Abonnement Pro avec crédit Micro inclus pour un projet | 25 $ | **25 $/mois** |
| Domaine personnalisé | 10 $ | **+10 $/mois** |
| Base et stockage pour HYP-A | 0,8 Go < 8 Go de base et < 100 Go de fichiers | Dans les quotas affichés |
| PITR facultatif | 100 $/mois pour 7 jours | **+100 $/mois si activé** |
| **Base + domaine, sans PITR** | 25 + 10 | **35 $/mois** |
| **Base + domaine + PITR** | 25 + 10 + 100 | **135 $/mois** |

Les egress, MAU au-delà des quotas, transformations, journaux, support et autres projets ne sont pas inclus. Le Free à 0 $ n’est pas équivalent : pause après une semaine d’inactivité, quotas plus bas, pas de sauvegardes automatiques et pas de domaine personnalisé inclus.

### 4.2 Stockage R2 pour les hypothèses fictives

Le R2 facture le stockage en **Go-mois**, avec une moyenne des pics quotidiens sur la période ; le volume simplement téléversé ne suffit pas à calculer la facture. Les montants ci-dessous sont des **calculs bruts avant franchise Free et avant opérations**, pas une facture. Les deux taux sont conservés parce que SRC-68 et SRC-73 présentent des informations de dates différentes.

| Hypothèse de stockage moyen | Scénario à 0,015 $/Go-mois | Scénario à 0,0185 $/Go-mois | Si la franchise Free de 10 Go-mois est applicable |
|---|---:|---:|---|
| HYP-A : 0,8 Go-mois | 0,8 × 0,015 $ = **0,012 $** | 0,8 × 0,0185 $ = **0,0148 $** | **0 $ de stockage facturé**, sous réserve d’éligibilité au compte |
| HYP-B : 6 Go-mois | 6 × 0,015 $ = **0,09 $** | 6 × 0,0185 $ = **0,111 $** | **0 $ de stockage facturé**, sous réserve d’éligibilité au compte |

Les opérations A/B, la récupération Infrequent Access et les autres services ne sont pas inclus dans ces scénarios. L’egress R2 est affiché gratuit, mais les services connectés peuvent être facturés séparément.

### 4.3 Workers/Pages

La documentation Workers donne un exemple officiel de 15 millions de requêtes avec une moyenne de 7 ms CPU : abonnement 5 $ + requêtes 1,50 $ + CPU 1,50 $ = **8 $/mois** dans cet exemple (SRC-72). Ce n’est pas une estimation ANBS’ Créart. Pour un petit site statique, les requêtes statiques sont gratuites et illimitées ; les Functions et les liaisons ont leurs propres quotas.

### 4.4 Shopify et WordPress

- Shopify est exclu par D-28 : ne pas retenir ce coût ou cette option pour le MVP. Le repère historique reste conservé sans calcul commercial.
- WordPress est exclu par D-28 : ne pas retenir ce coût ou cette option pour le MVP. Le repère historique de licence reste conservé sans calcul commercial.

## 5. Tableau de comparaison des coûts et limites

| Option | Coût d’entrée documenté | Coûts variables à mesurer | Limites et frais à chiffrer |
|---|---|---|---|
| OPT-S statique simple | Hébergement statique potentiellement gratuit selon le fournisseur, mais non retenu ; domaine non chiffré | Trafic, stockage des originaux, formulaire éventuel | Administration autonome non incluse ; sauvegarde et export à organiser |
| OPT-M commerce géré | Basic affiché 29 $/39 $/mois sur la page dynamique | Applications et support ; aucun paiement en ligne au MVP | CSV sans images/collections ; adaptation des demandes WhatsApp et des prix/suppléments |
| OPT-B backend géré | Supabase Free 0 $ ou Pro à partir de 25 $/mois | Calcul, storage, egress, MAU, transformations, PITR, domaine | Pause Free, rétention courte, objets Storage non inclus dans les sauvegardes de base |
| OPT-W WordPress | Option historique | Exclue par D-28 | Conserver l’analyse sans retenir cette option |
| OPT-C open source sur mesure | Composants open source possibles à 0 $ de licence | Hébergement, administration, supervision, compétences | Coût de développement et d’exploitation le plus élevé |

## 6. Quotas à surveiller avant validation

| Mesure | Pourquoi elle compte | Source / statut |
|---|---|---|
| Taille de la base | Dépassement Supabase Free 500 Mo / Pro 8 Go | SRC-61 ; mesure réelle à faire |
| Stockage des originaux photos/vidéos et déclinaisons | Quota Storage et coût de migration | SRC-61/SRC-68 ; inventaire médias et droits/consentements à faire |
| Egress de base et cached egress | Trafic API et média | SRC-61 ; mesurer les pages et le cache |
| MAU Auth | Coût au-delà de 50 000 Free ou 100 000 Pro/Team | SRC-61/SRC-80 ; peu probable à valider sans compte |
| Requêtes Workers/Pages | Quota gratuit et facturation au-delà | SRC-71/SRC-72 ; mesurer les Functions, pas seulement les pages statiques |
| Opérations R2 A/B | Coût des écritures et lectures | SRC-68 ; compter les opérations, pas seulement les visites |
| Rétention des sauvegardes | Pro 7 jours, Team 14 jours ; PITR 7 jours en option | SRC-61/SRC-64 ; exiger export externe |
| Taille des fichiers téléversés | Quotas techniques et sécurité | SRC-61/SRC-78 ; fixer des limites métier et techniques |
| Logs et rétention | Coût et minimisation des données | SRC-61 ; définir une politique de journal |
| Domaine et DNS | Coût de renouvellement/transfert et propriété | SRC-82 ; devis registraire obligatoire |

## 7. Dépendances du projet

### 7.1 Dépendances documentaires

| Phase | Dépendance active | Conséquence |
|---|---|---|
| Phase 1 | Cadrage historique D-01 à D-12 et directives D-13 à D-26 consolidés ; catégories, prix détaillés, variantes, disponibilité et annulation restent à spécifier | Aucun paiement en ligne en aucun cas ; livraison gérée manuellement par Vina |
| Phase 2 | Panier serveur, formulaire léger + WhatsApp, récapitulatif fiable et administration liste/détail actés ; tests non réalisés | Recommandation d’enregistrement avant redirection à valider en G2 ; aucun envoi automatique |
| Phase 3 | T2 direction créative préférée, sans palette imposée ; actifs/droits à inventorier | Photos et vidéos possibles, originaux et consentements requis |
| Phase 4 | Arborescence simple et quatre parcours critiques à valider avant spécialisation ; états requis | Tests après spécification/implémentation, aucun test exécuté |
| Transitions | Directives SRC-95/SRC-97 consolidées ; phase 6 documentaire terminée ; PARTIE I actualisée | Arrêt PARTIE I/SRC-96 actif ; aucune architecture implémentée, donnée réelle, secret, intégration ou production sans autorisation explicite distincte |

### 7.2 Dépendances techniques à contractualiser

| Dépendance | Responsable à identifier | Éléments à vérifier |
|---|---|---|
| Registraire et domaine | Vina / porteur | Propriété du compte, renouvellement, transfert, DNS, registre `.bj` accrédité |
| Hébergement du site | Porteur / prestataire | Région, SLA, quotas, logs, sortie et export |
| Base de données | Porteur / prestataire | Schéma, export SQL, rôles, rétention, restauration ; Supabase + PostgreSQL retenu D-27, configuration à autoriser |
| Stockage objet et CDN | Porteur / prestataire | Originaux, buckets privé/public, signatures, compatibilité, export |
| Optimisation d’images | Prestataire technique | Formats, dimensions, poids mesurés, repli et droits |
| Authentification et MFA | Porteur / prestataire | Comptes individuels, récupération, révocation, secrets |
| WhatsApp Business | Vina | Compte, numéro, opt-in, fenêtre/templates, webhooks, coûts et consentement |
| Sauvegardes et exports | Porteur / prestataire | Base + objets + manifestes + droits, hors site, test de restauration |
| Surveillance et alertes de coût | Porteur / prestataire | Usage, plafonds, alertes, journaux minimisés |
| Analyse juridique béninoise | Vina / conseil compétent | Déclaration/registre, bases légales, transferts, conservation, incidents et droits |

## 8. Coût et difficulté de sortie de service

Avant de choisir un fournisseur, exiger une démonstration documentaire de :

1. export des produits, catégories, variantes, prix et paramètres ;
2. export des originaux photos/vidéos et des déclinaisons avec empreintes ;
3. export des relations produit/média/variante et des droits ;
4. export contrôlé des demandes et de leurs instantanés ;
5. export SQL de la base et gestion des rôles sans exporter de secrets ;
6. réimport dans un environnement distinct seulement si autorisé et vérification des photos/vidéos ;
7. transfert du domaine et des comptes sans perte d’accès ;
8. suppression ou anonymisation des données restantes selon la politique validée ;
9. facturation finale et conditions de résiliation.

Le coût de sortie doit inclure le temps de réimport, les tests et la maintenance, pas seulement le téléchargement des fichiers.

## 9. Points à préciser avant un budget ou une production

- Q-606 : fournisseur final d’hébergement après benchmark Netlify/Vercel/Cloudflare ; Q-501 reste liée au niveau d’autonomie et aux coûts.
- Q-502/Q-204 : panier serveur validé (D-15), Supabase + PostgreSQL retenu (D-27/SRC-97).
- Q-503/Q-205 : recommandation d’enregistrement des demandes avant redirection WhatsApp à valider en G2 ; aucun envoi automatique.
- Q-504 : budget mensuel, plafond de dépense, devise du budget et taxes à définir ; la devise du site est le franc CFA (D-18). Revérifier avant production.
- Q-505 : obligations APDP et analyse des transferts avant production, aucune dispense déduite de SRC-95.
- Q-506/Q-208/Q-403/Q-603 : D-22/SRC-95 est historique/subordonné ; SRC-96 imposait alors l’arrêt après PARTIE I. SRC-98 autorise ensuite la PARTIE II documentaire, mais aucun environnement fictif séparé n’est présumé ; installation, comptes réels, intégrations Cloud API, tests, restaurations et déploiement restent soumis à autorisation explicite distincte.

## 10. Sources principales

- Shopify : SRC-59/SRC-60.
- Supabase : SRC-61 à SRC-64, SRC-80/SRC-81.
- Cloudflare : SRC-68 à SRC-73.
- WordPress : SRC-65 à SRC-67.
- PostgreSQL : SRC-74/SRC-75.
- Sécurité et uploads : SRC-76 à SRC-79.
- Domaine `.bj` : SRC-82.
- Cadre béninois : SRC-55/SRC-56 ; limites des sources APDP dans le registre.
