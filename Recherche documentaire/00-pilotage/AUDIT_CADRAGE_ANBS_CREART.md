# Audit de cadrage — ANBS’ Créart

> **Note de transition PARTIE II (25 décembre 2026) :** les formulations antérieures ci-dessous sont conservées comme historique à SRC-96/SRC-97. Les statuts courants sont : PARTIE II documentaire autorisée (D-32/SRC-98) ; panier serveur confirmé (D-34) ; Bénin, français uniquement et franc CFA confirmés (D-37) ; Q-606 reste ouvert pour le fournisseur final ; Q-607/Q-608 sont encadrés par D-42/D-43. Les spécifications, le backlog et la roadmap restent à valider ; aucune implémentation.

**Version :** 1.8 — consolidation SRC-95/SRC-97 — réconciliation PARTIE II
**Date :** 25 décembre 2026
**Statut :** base de cadrage historique consolidée avec D-13 à D-31/SRC-95/SRC-97 ; PARTIE I validée ; transition PARTIE II documentaire autorisée par D-32/SRC-98 ; aucune architecture implémentée
**Nature :** audit documentaire et de cadrage de phase 1 ; les sources techniques de phase 2 sont dans `../02-commande/ETUDE_WHATSAPP.md` et le registre des sources ; les propositions de phase 3 sont dans `../03-marque/` ; les propositions UX de phase 4 sont dans `../04-ux/` ; les propositions techniques de phase 5 sont dans `../05-architecture/` ; les exigences de phase 6 sont dans `../06-qualite/` et `../07-synthese/`

> **Note de consolidation du 25 décembre 2026 :** D-09 à D-12 restent des autorisations/validations historiques et limitées. Les directives SRC-95 actent D-13 à D-26 et confirment la phase 6 documentaire terminée. SRC-97 ajoute D-27 à D-31 : Supabase + PostgreSQL, React + TypeScript + Tailwind CSS/CSS, Cloud API, exclusion de Shopify/WordPress et benchmark Netlify/Vercel/Cloudflare. Le panier reste serveur (D-15), le paiement en ligne est exclu (D-14), T2 est préféré (D-19) et les documents Digital Experience sont mis de côté (D-20). À cette date, la directive impose l’arrêt après PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire. `ARCHITECTURE_CIBLE.md` reste absent sans validation humaine explicite. Aucun code, test ou déploiement n’a été réalisé.

> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL D-27, React + TypeScript + Tailwind CSS/CSS D-29 et Cloud API D-30 ; Shopify et WordPress sont exclus D-28 ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare comparé D-31. Les mentions historiques « Supabase piste principale », « Cloud API non retenu » et click-to-chat D-17 restent tracées comme historique/repli encadré D-42/Q-607. À cette date SRC-97, Q-606 à Q-608 étaient ouverts et la PARTIE II n’était pas autorisée ; SRC-98/SRC-99 actualisent ensuite ces statuts : Q-606 reste ouvert pour le fournisseur final, Q-607/Q-608 sont encadrés par D-42/D-43, et la PARTIE II documentaire est autorisée par D-32. Aucune implémentation.


## 1. Sources réellement consultées

| Source | État | Utilisation dans cet audit |
|---|---|---|
| [BLUEPRINT_ANBS_CREART.md](../../BLUEPRINT_ANBS_CREART.md), version 0.1, 25 décembre 2026 | Fichier transmis et intégralement lu ; chemin effectif vérifié à la racine du workspace, l’ancien chemin `/home/user/uploads/` restant historique | Cadrage produit, métier, UX, architecture conceptuelle, MVP et questions ouvertes |
| Prompt maître « RECHERCHE APPROFONDIE, INGÉNIERIE DOCUMENTAIRE ET PRÉPARATION À LA CONSTRUCTION », version 1.0, 25 décembre 2026 (SRC-02) | Directive reçue dans la conversation | Directives structurantes, règles de recherche, exigences documentaires et première action attendue |
| Inventaire du workspace | Un seul fichier accessible : le blueprint transmis | Aucun autre briefing, brainstorm, dossier Digital Experience, photo, logo ou catalogue n’a été consulté |

**Limites explicites**

- Les documents Digital Experience Design System, UX & Quality System et 3D & Motion Engineering System sont mentionnés dans le prompt, mais ne sont pas accessibles dans les fichiers transmis. Ils n’ont donc pas été exploités à ce stade.
- Le site `https://malvis-glam-shop.base44.app` n’a pas été ouvert, audité ou analysé. Marvin Cream Shop est exclu de la recherche de conception conformément au prompt maître.
- À la phase 1, aucune statistique de marché, aucun tarif, aucune capacité WhatsApp et aucune compatibilité de navigateur n’avaient été vérifiés externement. La phase 2 a consulté des sources techniques officielles, avec les limites du registre des sources ; aucun test terrain ou tarif local n’a été établi.
- Les informations sur Vina, les photos et l’ancien site sont des informations fournies par les documents ; elles ne constituent pas une vérification indépendante.

## 2. Vision et objectifs

### Vision provisoire

ANBS’ Créart doit disposer d’une expérience de marque mobile-first, visuelle et narrative, avec un catalogue de créations au crochet, un panier multi-articles inclus au MVP, une demande de commande contextualisée via WhatsApp et une administration simple utilisable sur téléphone par Vina.

Le produit peut être décrit par l’**hypothèse** suivante : site de marque + catalogue + panier de sélection + demande WhatsApp + confirmation humaine + administration mobile. Il ne s’agit pas d’une architecture complète validée. La formulation « Supabase piste principale » est historique (D-16) ; le choix courant est **Supabase + PostgreSQL** (D-27/SRC-97), sans architecture implémentée.

### Objectifs attendus

1. Rendre l’univers artisanal reconnaissable et distinctif.
2. Présenter les créations avec des photos et informations suffisamment riches pour décider.
3. Permettre la découverte, la comparaison et la sélection de plusieurs articles.
4. Transformer l’intérêt en une demande claire, sans la confondre avec une commande acceptée ou payée.
5. Permettre à Vina de maintenir le catalogue et les photos sans dépendre systématiquement d’un développeur.
6. Préserver performance mobile, accessibilité, SEO proportionné, sécurité et maintenabilité.
7. Apprendre les mécanismes nécessaires aux arbitrages et à la maintenance.

## 3. Publics, parties prenantes et contexte

- **Vina** : porteuse de la marque, créatrice et gestionnaire ; ses tâches exactes et ses règles commerciales restent à confirmer.
- **Visiteur** : découvre la marque et l’offre sans engagement immédiat.
- **Client intéressé par une pièce disponible** : consulte une création déjà réalisée, ses photos, son prix, ses variantes et sa disponibilité.
- **Client souhaitant une création personnalisée** : décrit un besoin et attend une étude humaine de faisabilité, de prix et de délai.
- **Administrateur technique éventuel** : maintient le système et les accès, sans être confondu avec l’administration quotidienne par Vina.
- **Marché prioritaire** : Bénin, selon les documents. Une ouverture à l’Afrique de l’Ouest est une possibilité ultérieure, pas une exigence de lancement.

Les usages mobiles, la qualité des connexions, les habitudes WhatsApp, les attentes de paiement et de livraison au Bénin sont des sujets à rechercher avec des sources locales et une validation terrain. Aucune généralisation statistique n’est faite ici.

## 4. Périmètre et exigences

### Périmètre cohérent avec les directives et arbitrages reçus

- Présentation de la marque, de Vina et du savoir-faire.
- Accueil guidant vers le catalogue sans imposer une longue animation.
- Catalogue, catégories et cartes produits.
- Fiches avec photos, description, prix, variantes/options et disponibilité lorsque ces données existent réellement.
- Panier multi-articles avec récapitulatif, modification des quantités/choix et suppression.
- Demande globale à Vina, avec une méthode de transmission visuelle à faire vérifier.
- Parcours de création personnalisée en formulaire léger + WhatsApp, avec champs et traitement à préciser.
- Administration mobile des produits, photos, prix, variantes et disponibilités ; liste et détail des demandes dans l’administration, avec statuts avancés à évaluer.
- Contenus pratiques et questions fréquentes uniquement lorsque les règles commerciales sont connues.

### Exigences de qualité

- Mobile-first et parcours tactiles confortables.
- Identité visuelle singulière, sans copie d’un autre projet.
- Photographie centrale, optimisée mais lisible.
- Accessibilité, navigation clavier, contrastes, textes alternatifs et réduction des mouvements.
- Performance et poids des médias adaptés à des scénarios mobiles réels.
- SEO technique et éditorial proportionné au catalogue.
- Sécurité de l’administration, des téléversements, des formulaires et des données.
- Sauvegardes, exportabilité, coûts et maintenance maîtrisés.

## 5. Classification des informations

| Élément | Classification | Comment le traiter |
|---|---|---|
| Marque ANBS’ Créart, Vina, activité au crochet | Information fournie | Cadrage de travail, non vérifié indépendamment |
| Marché béninois prioritaire | Information fournie | À confronter aux règles et usages réels |
| Préférence pour le violet / T2 | Préférence validée D-19 | T2 direction préférée ; lavande et autres palettes à comparer avec les photos réelles, palette finale ouverte |
| Existence de nombreuses photos | Information fournie | Inventaire, association et droits à vérifier |
| Mobile-first, visuel, narratif, administrable | Principes du blueprint et du prompt | À traduire en critères mesurables |
| Exclusion de l’audit Marvin Cream Shop | Décision explicite du prompt maître | Appliquée ; aucune analyse de ce site |
| Panier multi-articles | Décision de cadrage communiquée le 25 décembre 2026 | Inclus au MVP initial ; les passages du blueprint qui le diffèrent devront être alignés |
| Références visuelles de la demande | Exigence D-03/D-17 | Click-to-chat avec texte prérempli et récapitulatif stable avec photos/liens possibles, sans envoi automatique ; page stable à spécifier |
| Personnalisation | Arbitrage communiqué le 25 décembre 2026 | Formulaire léger sur le site + WhatsApp ; champs, téléversements et traitement à préciser |
| Suivi des demandes | Arbitrage D-05 complété par D-26 | Liste/détail, demande visible/annulable, statuts distincts et ventes validées ; taxonomie à spécifier |
| Administration mobile | Besoin fourni | Tâches MVP exactes à confirmer |
| Panier local anonyme | Hypothèse historique remplacée par D-15 ; CF-01 ouvert à cette date, résolu ensuite par D-34 | Panier persisté côté serveur selon D-15, confirmé par D-34 ; indication SRC-96 sans panier conservée comme historique ; stockage local seulement en appoint ; Supabase + PostgreSQL retenu D-27/SRC-97 |
| Page de demande visuelle avec identifiant et lien stable | Principe P-01 historique D-17 ; Cloud API D-30 retenu, repli encadré D-42/Q-607 | Récapitulatif stable ; Cloud API retenu, click-to-chat D-17 historique/repli, sans envoi automatique ; enregistrement serveur avant transmission = recommandation technique à valider en G2, puis à implémenter/vérifier après autorisation explicite |
| 3D | Strictement optionnelle D-13 | Non imposée ; réexamen seulement si valeur et budget sont démontrés |
| Paiement en ligne, CRM automatisé complet, livraison automatisée | Hors périmètre actuel ; paiement en ligne exclu en aucun cas (D-14) | Comptes clients/historique après MVP ; filtres/recherche/favoris/alertes demandés avec séquencement à définir (D-21) |

Cet audit ne valide ni palette ou typographie finales, ni architecture implémentée. T2 est la direction préférée (D-19) ; Cloud API est retenu D-30/SRC-97 et le click-to-chat D-17 reste historique/repli encadré D-42/Q-607, avec récapitulatif stable à spécifier.

## 6. Contradictions et divergences tracées

| ID | Divergence | Provenance et impact | Résolution / statut |
|---|---|---|---|
| C-01 | Le prompt maître exige un panier multi-articles avec récapitulatif ; le blueprint le place en évolution et l’exclut du MVP | Prompt maître §1.4 et §5.6 contre blueprint §1.2, §5.2, §13, §18.4, §25.2 et §26. Impact central sur le MVP, les parcours, les données et l’administration | **Résolu par arbitrage utilisateur du 25 décembre 2026 :** le panier multi-articles est inclus au MVP initial. Le blueprint source reste inchangé ; cette décision prime pour la suite |
| C-02 | Le blueprint prévoit un audit de l’ancien site Base44 et la récupération de contenus ; le prompt maître exclut explicitement l’audit de Marvin Cream Shop | Blueprint §1.1, §2.1, §27, §32 et §37 contre prompt maître §1.2. Impact sur le périmètre et la réutilisation des contenus | **Appliqué selon le prompt maître :** aucun audit du site `malvis-glam-shop.base44.app`. Ne rouvrir ce sujet que par une directive explicite le concernant, en le traitant comme activité historique distincte |
| C-03 | Le blueprint demande l’audit de l’identité actuelle, tandis que le prompt demande de construire une identité propre sans copie | Les deux peuvent être compatibles si l’audit est limité aux actifs éventuellement fournis et à leurs droits | Ne pas auditer Marvin Cream Shop. Inventorier seulement les logo, supports et photos effectivement transmis, sans reprendre l’ancienne interface comme référence |
| C-04 | Le blueprint envisage parfois un simple message WhatsApp par article ; le prompt demande une demande globale et des références visuelles | Blueprint §7.2 et §14.6 contre prompt §1.4 et §5.7 | **Résolu par arbitrage utilisateur du 25 décembre 2026 :** la demande globale et le récapitulatif visuellement fiable priment. La méthode technique reste à vérifier, sans présumer l’envoi direct des images |

Ces divergences ne doivent pas être réérites silencieusement. Elles seront tracées dans le registre des décisions et des questions ouvertes.

## 7. Principaux risques

| Risque | Conséquence possible | Mesure de réduction proposée |
|---|---|---|
| Perte de sélection ou persistance incorrecte du panier | Perte de commande et friction client | Spécifier la persistance serveur puis tester après implémentation dans un contexte autorisé |
| Images WhatsApp non transmissibles comme espéré | Demande incomplète et échanges supplémentaires | Vérifier les capacités officielles et tester les solutions de repli ; proposer une stratégie principale et une stratégie de repli |
| Confusion demande / commande confirmée | Mauvaise attente commerciale | Nommer clairement les états et imposer une confirmation humaine |
| Photos non classées ou droits non établis | Mauvaise association des images et litiges | Inventaire et correspondance contrôlée avant publication |
| Identité générique ou typographie illisible | Expérience peu distinctive et peu accessible | Territoires comparés, licences et tests de lisibilité |
| Administration trop complexe sur téléphone | Dépendance au développeur | Cartographie des tâches et test avec Vina sur un vrai téléphone |
| Animation ou média excessif | Performance et conversion dégradées | Budgets, solutions de repli et tests sur appareils/connexions représentatifs |
| Données personnelles ou accès admin mal protégés | Exposition et perte de confiance | Minimisation, autorisations serveur, sauvegardes et politique de conservation |
| Dépendance à un service coûteux ou non exportable | Coûts et maintenance disproportionnés | Comparaison des coûts, quotas, export et conditions de sortie |

Les probabilités ne sont pas estimées sans éléments suffisants ; les impacts et les signaux seront affinés pendant les phases.

## 8. Arbitrages obtenus et questions restantes

### Arbitrages de cadrage obtenus le 25 décembre 2026

| ID | Réponse communiquée | Conséquence pour le programme |
|---|---|---|
| Q-01 | **Panier multi-articles inclus au MVP initial.** | La spécification du panier et ses scénarios sont centraux ; la persistance serveur est actée par D-15 et Supabase + PostgreSQL est retenu D-27/SRC-97. |
| Q-02 | **Récapitulatif visuellement fiable exigé.** | Récapitulatif stable conservé ; Cloud API D-30 retenu et click-to-chat D-17 historique/repli encadré D-42/Q-607 ; page stable et médias à spécifier, aucun envoi automatique présumé. |
| Q-03 | **Personnalisation en formulaire léger + WhatsApp.** | Le parcours et le formulaire minimal sont actés par D-04 ; les champs exacts (Q-107) et l’enregistrement de la demande restent à spécifier. |
| Q-04 | **Liste et détail des demandes dans l’administration.** | D-26 exige liste/détail, gestion des catégories/photos, comptes et statuts distincts avec ventes validées ; la taxonomie reste à spécifier. |

Ces réponses sont des arbitrages de cadrage communiqués dans la conversation. Elles ne valident ni architecture implémentée, ni palette ou typographie finales ; D-17 est historique/repli encadré D-42/Q-607, Cloud API D-30 est retenu et D-19 acte T2 comme direction préférée.

### Questions importantes restant à traiter

- Volume du catalogue, catégories et variantes ; le catalogue est unique/reproductible/adapté (D-24), avec des règles et quantités par article encore à préciser.
- Suppléments de prix, disponibilité, réservation/annulation, capacité/délais, règles d’acompte sur WhatsApp et informations de livraison/retours gérées manuellement.
- Inventaire des photos, correspondance avec les produits et droits d’utilisation.
- Logo, couleurs, typographies ou supports de marque existants, sans audit de Marvin Cream Shop.
- Utilisateur(s) autorisé(s) à administrer et récupération des accès.
- Domaines, hébergement, coûts et contraintes de maintenance acceptables.
- Informations pratiques restantes : français et franc CFA sont actés (D-18) et WCAG 2.2 AA est une cible à évaluer (Q-602).
- Champs exacts du formulaire minimal, références facultatives et sélecteur simple de lots ; formats/limites des médias à définir.
- Étiquettes exactes des statuts et récapitulatif des ventes validées, sans CRM automatisé complet.

### Questions secondaires

- Observabilité et indicateurs : aucun outil de suivi complexe au MVP (D-13) ; journaux minimaux, services, coûts et rétention à spécifier.
- Niveau d’animation et éventuelle 3D.
- Ouverture internationale et fonctionnalités avancées.

## 9. Hypothèses permettant de ne pas bloquer la recherche

1. **H-01 historique / CF-01 ouvert à cette date, résolu ensuite par D-34 :** le panier est persisté côté serveur selon D-15, mais son inclusion au lancement selon SRC-96 était à arbitrer à cette date ; le stockage local ne suffit pas comme principe serveur. L’identifiant, les autorisations, la confidentialité et la restauration seront spécifiés et testés dans une étape autorisée.
2. **H-02 actualisée par SRC-97 et D-42 :** la page/récapitulatif stable est conservé ; Cloud API D-30 est retenu et click-to-chat D-17 reste historique/repli encadré D-42/Q-607, sans envoi automatique ; le repli texte + liens reste conditionnel. L’enregistrement serveur avant transmission est une recommandation technique à valider en G2, puis à implémenter/vérifier après autorisation explicite.
3. **H-03 :** les photos existantes ne seront réutilisées qu’après inventaire, association fiable et vérification des droits.
4. **H-04 actualisée par D-13 :** la 3D est strictement optionnelle et ne sera réexaminée que si une valeur réelle et un budget sont démontrés.

Les principes D-13 à D-26 sont actés dans leur périmètre et les directives stack D-27 à D-31/SRC-97 sont tracées ; seules les inconnues et recommandations restantes ne constituent pas des décisions validées ou des promesses techniques.
