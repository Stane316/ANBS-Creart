# Étude des options techniques — ANBS’ Créart

**Version :** 0.6 — directives SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** analyse historique actualisée ; Supabase + PostgreSQL retenu D-27, stack frontend D-29 et Cloud API D-30 ; hébergement final Q-606 ouvert ; aucune architecture implémentée  
**Périmètre :** comparer des familles simples, gérées et open source pour le site public et l’administration ; aucun développement, POC ou déploiement

> **Réserve de transition.** La demande de phase 5 est tracée comme autorisation documentaire (D-11, SRC-54), sans clôture automatique des phases 2 à 4. Q-401 à Q-403 sont partielles ; T2 est la direction préférée, mais la palette, la typographie et les actifs finaux restent ouverts. L’arborescence et les quatre parcours UX restent à valider. `ARCHITECTURE_CIBLE.md` ne doit pas être créé avant une validation humaine explicite.

> **Directive SRC-95 historique :** le panier doit être persisté côté serveur (D-15), Supabase était la piste principale pour la base, l’authentification et la persistance (D-16), et les prix sont généralement fixes avec suppléments à définir (D-25).
> **Directive SRC-97 actuelle :** Supabase + PostgreSQL est retenu D-27, React + TypeScript + Tailwind CSS/CSS D-29, Cloud API D-30 ; Shopify et WordPress sont exclus D-28 ; Netlify/Vercel et Cloudflare sont des comparateurs D-31. Les mentions de panier local, prix sur devis, budget, Shopify et WordPress ci-dessous sont des hypothèses ou analyses historiques, pas des choix courants. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

## 1. Objet et méthode

Cette étude compare des **familles d’architecture**, pas des produits déjà choisis. Les exemples Shopify, Supabase, Cloudflare, WordPress et PostgreSQL servent à rendre les différences concrètes. Ils ne sont ni recommandés comme stack définitive, ni déployés.

Les critères sont :

1. permettre à Vina de gérer le catalogue et les photos depuis son téléphone ;
2. fournir la liste et le détail des demandes dans une administration privée ;
3. préserver un panier multi-articles persisté côté serveur, les variantes et des prix généralement fixes avec suppléments à définir ;
4. rendre la transmission visuelle WhatsApp conditionnelle et testable, sans promesse d’envoi automatique ;
5. séparer les données publiques des coordonnées et des références personnelles ;
6. conserver les originaux, les associations et les droits pour changer de fournisseur ;
7. connaître les quotas, les tarifs datés, les sauvegardes et les coûts de sortie.

Les sources techniques et réglementaires sont numérotées dans le [registre des sources](../00-pilotage/REGISTRE_SOURCES.md). Les prix et quotas sont des relevés au **25 décembre 2026**, à revérifier avant toute commande.

## 2. Entrées validées, informations partielles et dépendances

| Référence | Élément | Conséquence pour le choix |
|---|---|---|
| D-02 | Panier multi-articles au MVP | Une simple vitrine statique sans panier ne répond pas au besoin |
| D-03 / D-17 | Récapitulatif fiable ; click-to-chat avec texte prérempli et récapitulatif stable avec photos/liens possibles, sans envoi automatique | Prévoir la page stable et le repli conditionnel ; un lien ne joint pas les images à WhatsApp |
| D-04 | Personnalisation formulaire léger + WhatsApp | Prévoir une demande structurée et des références facultatives, sans champs inventés |
| D-05 / D-26 | Liste et détail des demandes dans l’administration, avec annulation | Un clic WhatsApp seul ne suffit pas : la demande doit être visible et annulable ; la création serveur avant redirection est une recommandation technique à valider en G2 (Q-205) |
| I-01 à I-04 / D-24/D-25 | Catalogue unique/reproductible/adapté, prix généralement fixes avec suppléments à définir, priorité catalogue/photos | Ne pas imposer un stock générique, un total fictif ou un paiement en ligne |
| Phase 2 | P-01 principe historique D-17, P-02 repli conditionnel encadré D-42/Q-607, P-03 remplacée par D-15 ; Q-202/Q-203/Q-204 actualisées, autres questions partielles | Panier D-15 confirmé par D-34 ; Cloud API D-30 retenu, click-to-chat D-17 historique/repli encadré D-42/Q-607 ; page stable, repli et enregistrement à spécifier |
| Phase 3 | T2 direction préférée (D-19) ; Q-303 partielle, Q-306 résolue pour le périmètre ; actifs, droits, palette et typographie finale ouverts | Les médias, leurs associations et leurs droits restent à documenter |
| Phase 4 | Six livrables UX actualisés, non testés ; arborescence et parcours à valider ; Q-401 à Q-403 partielles | L’architecture ne peut pas prétendre que les parcours sont validés |
| Q-110 / R-10 | Autre administrateur et récupération des accès inconnus | Les rôles et la propriété des comptes doivent être arbitrés |
| Q-204 / D-15 | Panier persisté côté serveur | La persistance influence base, session, confidentialité et export ; Supabase + PostgreSQL retenu D-27/SRC-97 |

## 3. Scénarios concrets utilisés pour comparer

Les identifiants et produits ci-dessous sont **fictifs** et servent uniquement à tester la cohérence documentaire.

| ID | Scénario | Résultat attendu |
|---|---|---|
| SC-ARCH-01 | Vina ajoute une création unique avec trois photos sur son téléphone | La fiche est publiée après validation, les photos restent associées et leurs droits sont traçables |
| SC-ARCH-02 | Un client ajoute deux créations, dont deux variantes, puis rafraîchit et revient au catalogue | Les lignes, variantes et quantités restent distinctes après restauration serveur ; aucun total fictif pour un supplément non défini |
| SC-ARCH-03 | Le client initie une demande avec le formulaire léger, des références facultatives et un lot existant proche ou aucun choix | La demande et les références sont privées, visibles et annulables par Vina ; création serveur avant redirection = recommandation technique à valider en G2 |
| SC-ARCH-04 | Le client ouvre WhatsApp, annule ou ne confirme pas l’envoi | Aucun statut « reçu » ou « commande confirmée » n’est déduit du clic |
| SC-ARCH-05 | Vina change de CMS ou de fournisseur de stockage | Les contenus, les originaux, les associations et les droits sont exportables et réimportables |
| SC-ARCH-06 | Si autorisé, une sauvegarde est restaurée dans le contexte de test prévu | Base, médias et associations sont restaurés ensemble ; la restauration n’est pas déduite de la seule présence d’une sauvegarde |
| SC-ARCH-07 | Un administrateur technique tente de lire une demande sans permission métier | L’accès est refusé par défaut et l’événement est journalisé sans copier les données sensibles |

## 4. Familles comparées

| ID | Famille et exemple | Composants envisagés | Intérêt | Limite principale |
|---|---|---|---|---|
| OPT-S | **Simple statique + contenu versionné + panier serveur externe** | Site statique, fichiers de contenu, panier serveur externe, click-to-chat, administration par dépôt Git ou processus manuel | Peu de backend, hébergement simple | Ne répond pas seul à la persistance serveur, à la gestion mobile autonome du catalogue/photos ni à la liste automatique des demandes |
| OPT-M | **Commerce géré** | Plateforme de commerce avec administration, produits, variantes, médias et hébergement, par exemple Shopify | Administration déjà disponible, hébergement et sécurité gérés | Le parcours WhatsApp et les prix/suppléments peuvent demander des adaptations ; l’export CSV ne suffit pas pour les médias et collections |
| OPT-B | **Backend géré + frontend sur mesure** | Base PostgreSQL, authentification et stockage gérés, par exemple Supabase, avec hébergement statique/edge et stockage objet, par exemple Cloudflare Pages/R2 | Modèle relationnel et contrôles fins, possibilité d’exporter la base et les objets | Développement et intégration plus importants ; quotas, pause du Free, rétention des sauvegardes et compatibilité S3 à examiner |
| OPT-W | **CMS open source auto-hébergé** | WordPress, base MySQL/MariaDB, fichiers/médias et hébergement à choisir | Administration riche, nombreux contenus et extensions, code open source | Maintenance, mises à jour, extensions, sauvegardes base + fichiers et droits à gérer |
| OPT-C | **Backend open source sur mesure auto-hébergé** | Frontend statique ou applicatif, PostgreSQL, stockage objet S3-compatible et petit backend | Contrôle maximal du schéma, des permissions et de la portabilité | Coût de développement et d’exploitation le plus élevé ; aucune stack clé en main validée |

### 4.1 Adéquation documentaire aux scénarios

Les mentions ci-dessous mesurent seulement l’adéquation **sur le papier**. Elles ne sont pas des résultats de test.

| Scénario | OPT-S | OPT-M | OPT-B | OPT-W | OPT-C |
|---|---|---|---|---|---|
| SC-ARCH-01 | Conditionnel : dépôt ou processus manuel | Favorable pour l’administration, à adapter aux règles métier | Favorable avec administration à construire | Favorable avec CMS et extensions à auditer | Favorable si backend et interface sont construits |
| SC-ARCH-02 | Non suffisant seul : persistance serveur requise | Conditionnel : panier serveur et prix/suppléments à adapter | Favorable si le modèle et le backend sont implémentés | Conditionnel aux extensions ou au développement | Favorable si le modèle et le backend sont implémentés |
| SC-ARCH-03 | Conditionnel : formulaire externe ou manuel | Conditionnel : capture et médias privés à adapter | Favorable avec stockage privé et modèle de demande | Conditionnel aux extensions et permissions | Favorable avec contrôles à implémenter |
| SC-ARCH-04 | Favorable comme repli texte, sans preuve de réception | Conditionnel à l’intégration WhatsApp | Conditionnel à l’intégration WhatsApp | Conditionnel à l’intégration WhatsApp | Conditionnel à l’intégration WhatsApp |
| SC-ARCH-05 | Favorable si contenus et originaux sont versionnés | Conditionnel : CSV seul insuffisant pour images et collections | Favorable si exports base + objets + manifestes sont prévus | Conditionnel : WXR et médias/fichiers à exporter séparément | Favorable avec schéma et manifestes documentés |
| SC-ARCH-06 | Favorable si fichiers et versions sont sauvegardés | Conditionnel à la couverture des données et médias | Conditionnel : sauvegardes de base ≠ objets Storage | Conditionnel : base + fichiers/médias nécessaires | Favorable si stratégie base + objets + restauration testée |
| SC-ARCH-07 | Dépend du processus d’administration | Dépend des rôles et extensions | Favorable avec rôles, RLS/grants et tests | Dépend des rôles WordPress et extensions | Favorable avec autorisations serveur et tests |

## 5. Analyse par famille

### OPT-S — site statique simple

**Cas d’usage.** Catalogue peu volumineux, contenus dans un dépôt, photos dans un dépôt ou un stockage objet, panier serveur externe, lien WhatsApp avec texte prérempli.

**Ce que cela résout.** Le site public peut être simple, rapide à héberger et facile à versionner. Les contenus et les originaux peuvent rester dans un format lisible.

**Ce que cela ne résout pas.** Un stockage local ou une persistance locale ne répond pas à D-15 ; le panier serveur externe doit être spécifié. Une administration par Git n’est pas une solution autonome pour Vina. Sans formulaire serveur ou processus documenté, D-05 n’est pas satisfait automatiquement.

**Sortie de service.** Bonne si les contenus, les originaux et les associations sont dans des fichiers versionnés. Il faut néanmoins sauvegarder les droits et le registre des médias, pas seulement le code.

### OPT-M — commerce géré

**Cas d’usage.** Vina privilégie une administration prête à l’emploi et accepte un abonnement récurrent.

**Ce que cela résout.** Produits, variantes, médias, hébergement et administration sont fournis dans un ensemble géré. Le domaine, le TLS et une partie de l’infrastructure sont pris en charge selon l’offre.

**Ce que cela ne résout pas.** Le besoin n’est pas une commande en ligne complète : il est une demande assistée avec WhatsApp. Il faut vérifier comment représenter des prix généralement fixes avec suppléments à définir, les demandes personnalisées, les références privées et la liste/détail sans transformer chaque conversation en commande.

**Export et sortie.** La documentation Shopify indique qu’un export CSV des produits **n’inclut pas les images ni les appartenances aux collections**. Pendant une migration, Shopify recommande de conserver l’ancienne boutique et ses produits accessibles pour permettre la reprise des images. Une stratégie de sortie doit donc inclure un export des médias originaux, des associations et des collections, et pas seulement le CSV (SRC-60).

### OPT-B — backend géré + frontend sur mesure

**Cas d’usage.** Le projet veut son propre modèle relationnel, une administration mobile sur mesure et une séparation claire entre données publiques et demandes privées.

**Ce que cela résout.** PostgreSQL permet de modéliser produits, variantes, paniers et demandes. Supabase fournit aussi authentification et stockage selon la documentation consultée ; Cloudflare peut fournir hébergement edge et stockage objet selon le choix retenu (SRC-61 à SRC-64, SRC-68 à SRC-72).

**Ce que cela ne résout pas.** Ce n’est pas une administration déjà construite. Il faut développer ou choisir une interface, implémenter les règles métier, les permissions, les exports et les tests. Le Free Supabase est limité et suspendu après une semaine d’inactivité ; les sauvegardes automatiques ne couvrent pas les objets Storage selon la documentation (SRC-61/SRC-64).

**Sortie de service.** Le modèle relationnel et les objets peuvent être exportés, mais il faut prévoir :

- un export PostgreSQL et les métadonnées de rôles/permissions si nécessaire ;
- les originaux et les déclinaisons avec leurs clés et empreintes ;
- un manifeste reliant médias, produits, variantes et droits ;
- les demandes et leurs instantanés dans un export contrôlé ;
- la configuration et les comptes, sans exporter de secrets.

La compatibilité R2 avec S3 est réelle mais partielle : la documentation liste des opérations implémentées et d’autres non implémentées, notamment certains ACL, policies, versioning et object locking. Elle ne doit donc pas être présentée comme une garantie d’interchangeabilité S3 totale (SRC-69).

### OPT-W — WordPress auto-hébergé

**Cas d’usage.** Vina veut un CMS avec administration riche et accepte la maintenance technique.

**Ce que cela résout.** WordPress fournit une administration de contenus et de médias. Le cœur est publié sous GPLv2 ou ultérieure ; la page officielle considère les thèmes et plugins comme des œuvres dérivées, ce qui impose d’examiner séparément leurs licences (SRC-65).

**Ce que cela ne résout pas.** Le panier avec prix fixes et suppléments à définir, les demandes privées, les permissions fines et l’optimisation des médias peuvent demander des extensions ou du développement. Les mises à jour du cœur, des thèmes et des plugins deviennent des dépendances de maintenance.

**Export et sortie.** L’export WordPress produit un XML WXR pour les contenus prévus, mais la documentation Learn WordPress signale que les médias non rattachés à une publication ne sont pas inclus et que les thèmes/plugins ne sont pas transférés par cet export. Une sauvegarde ou migration doit donc couvrir la base, les fichiers/médias, les extensions et la configuration (SRC-66/SRC-67).

### OPT-C — backend open source sur mesure auto-hébergé

**Cas d’usage.** Le projet privilégie le contrôle du schéma, des permissions et de l’hébergement, avec des compétences techniques disponibles.

**Ce que cela résout.** PostgreSQL et un stockage objet permettent une architecture explicite et exportable. Les composants open source peuvent être auto-hébergés, mais la maintenance et la sécurité deviennent la responsabilité du projet.

**Ce que cela ne résout pas.** Le coût de construction, de test, de sauvegarde, de supervision et de récupération est le plus élevé. L’auto-hébergement de Supabase est mentionné dans sa documentation tarifaire, mais aucune installation ou compatibilité n’a été testée ici (SRC-61).

## 6. Critères éliminatoires avant tout arbitrage

Une option ne peut pas être retenue si elle ne répond pas au moins à l’un des points suivants :

- [ ] administration mobile du catalogue et des photos utilisable par Vina ;
- [ ] liste et détail des demandes, y compris si la création initiale vient d’un clic WhatsApp ;
- [ ] panier multi-articles persisté côté serveur avec variantes et prix fixes/suppléments à définir sans total fictif ;
- [ ] médias publics séparés des références et coordonnées personnelles ;
- [ ] export des contenus **et** des originaux avec associations et droits ;
- [ ] propriété du domaine et des comptes par le projet, avec procédure de transfert ;
- [ ] quotas et alertes de coût compris, pas seulement le prix d’entrée ;
- [ ] analyse des formalités et transferts de données béninois validée avant production.

## 7. Pédagogie : comment Vina peut changer de produit sans perdre ses photos et contenus

Imaginons un **exemple fictif** : une création `prod_exemple_001` avec une photo originale `media_exemple_001`. Le nom du fournisseur et l’URL publique peuvent changer ; l’identifiant stable et le fichier original doivent rester traçables.

1. **Exporter les contenus** : produits, catégories, variantes, textes et paramètres dans un format lisible (CSV, JSON, export relationnel ou WXR selon la source).
2. **Exporter les originaux** : les photos et vidéos sources, pas uniquement les miniatures ou les URL du fournisseur.
3. **Exporter un manifeste** : pour chaque média, son identifiant, sa clé d’objet, son empreinte, ses dimensions, son auteur/droits, ses associations produit/variante et ses déclinaisons.
4. **Exporter les demandes séparément et prudemment** : les coordonnées et références personnelles ne sont pas dans un export public ; leur transfert suit la politique de confidentialité validée.
5. **Importer, seulement si une migration est autorisée** : recréer les identifiants ou une table de correspondance dans le contexte prévu, puis rattacher les originaux et régénérer les déclinaisons.
6. **Vérifier avant de couper le domaine** : nombre de produits, photos/vidéos lisibles, associations, droits/consentements, demandes et permissions. Pour Shopify, conserver l’ancienne boutique et ses fiches produits publiques jusqu’à la fin de l’import, comme le décrit la documentation (SRC-60).
7. **Couper le domaine seulement après validation** : le DNS et la propriété du registraire restent des étapes distinctes de la migration des données.

**Point essentiel :** une miniature régénérée peut changer d’URL sans perdre la photo. La perte survient si seul le CSV ou le WXR est conservé, si les originaux ne sont pas exportés, ou si les associations et droits ne sont pas dans un manifeste. Aucun test de migration n’a été réalisé.

## 8. Arbitrages à soumettre avant `ARCHITECTURE_CIBLE.md`

| ID proposé | Question | Responsable et état |
|---|---|---|
| Q-501 | Quelle famille correspond au besoin d’autonomie de Vina et au budget ? | Vina / porteur — Supabase + PostgreSQL retenu D-27 ; famille complète, budget et hébergement final Q-606 à confirmer |
| Q-502 | Le panier doit-il être retrouvé sur plusieurs appareils ? | Vina / porteur — persistance serveur confirmée D-34 (D-15), Supabase + PostgreSQL retenu D-27/SRC-97 |
| Q-503 | Comment une demande issue d’un simple clic WhatsApp entre-t-elle dans la liste/détail ? | Vina / porteur — Q-205 est partielle ; création serveur avant redirection à valider en G2 puis à implémenter/vérifier après autorisation |
| Q-504 | Quel budget mensuel et quels plafonds d’usage sont acceptables ? | Porteur — plafond reporté à ce stade selon SRC-95 ; revérifier avant production |
| Q-505 | Quelles formalités APDP, quelle base légale, quelles durées de conservation et quels transferts de données sont à valider ? | Vina / conseil juridique — analyse avant production, aucune dispense déduite de SRC-95 |
| Q-506 | Quels tests de restauration, d’export, de permissions et d’intégration WhatsApp sont explicitement autorisés ? | Vina / porteur — Q-208/Q-403 sont partielles ; autorisations explicites requises |

Aucune case ci-dessus n’est cochée. Supabase + PostgreSQL est retenu D-27 ; React + TypeScript + Tailwind CSS/CSS D-29 et Cloud API D-30 sont documentaires. La méthode de comparaison D-41 est validée ; le fournisseur final Q-606, le stockage objet, le domaine et les coûts restent à valider ; Shopify et WordPress sont exclus D-28.

## 9. Sources principales

- Demande de phase 5 : SRC-54.
- Shopify, tarification et export : SRC-59/SRC-60.
- Supabase, tarification, RLS, Storage, sauvegardes, Auth et connexions : SRC-61 à SRC-64 et SRC-80/SRC-81.
- WordPress, licence et exports : SRC-65 à SRC-67.
- Cloudflare R2, Pages, Workers et compatibilité S3 : SRC-68 à SRC-73. La divergence de présentation du tarif Standard R2 entre la page de tarification et le changelog est traitée comme deux scénarios dans [COUTS_DEPENDENCIES.md](COUTS_DEPENDENCIES.md).
- PostgreSQL, contraintes et dumps : SRC-74/SRC-75.
- OWASP, authentification, autorisations, fichiers et secrets : SRC-76 à SRC-79.
- Texte béninois et modification 2020-35 : SRC-55/SRC-56 ; sources APDP complémentaires SRC-57/SRC-58 avec leurs limites de consultation.
- Domaine `.bj` : SRC-82 ; aucun tarif numérique local n’a été retenu.
