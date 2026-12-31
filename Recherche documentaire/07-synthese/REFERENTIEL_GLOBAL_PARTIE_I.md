# Référentiel global — ANBS’ Créart — Partie I

> **Note historique de transition PARTIE II (25 et 26 décembre 2026 ; SRC-101 en UTC) :** les formulations antérieures ci-dessous sont conservées comme historique à SRC-96/SRC-97. Les statuts courants sont : PARTIE II documentaire autorisée (D-32/SRC-98) ; panier serveur confirmé (D-34) ; Bénin, français uniquement et franc CFA confirmés (D-37) ; Q-606 reste ouvert pour le fournisseur final ; Q-607/Q-608 sont encadrés par D-42/D-43 ; séquencement tracé par D-44/SRC-100 ; **G2/G3 et dates indicatives validés par D-45/SRC-101 ; prompt 01 autorisé en G4 par D-46/SRC-102 ; sprints 02/03 documentaires consolidés pour revue par D-47/SRC-103**. Les points ouverts restent tracés ; aucune implémentation.

> **Note de transition PARTIE III (D-50/SRC-106) :** la PARTIE II est close par D-49/SRC-105. Le porteur a confirmé que la PARTIE III porte sur l’**audit de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le dossier courant est [`09-partie-iii/README.md`](../09-partie-iii/README.md). Les sections historiques ci-dessous conservent leurs formulations à leurs dates ; G6 est limité à la documentation PARTIE III et G5 reste non autorisée.

**Version :** 0.8 — transition vers la PARTIE III
**Date :** 25 décembre 2026 (Africa/Lagos) — clarification D-50/SRC-106
**Statut :** **PARTIE I validée — PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte pour l’audit de l’écosystème et de l’agentique par D-50/SRC-106 ; sections historiques conservées**
**Sources :** documents du workspace inventoriés dans `INVENTAIRE_SOURCES_ET_RECHERCHES.md`, directives D-01 à D-26/SRC-95, nouveau prompt maître SRC-96, directive stack SRC-97 et décisions D-27 à D-31 ; statuts courants D-32 à D-50/SRC-98 à SRC-106 dans `DECISIONS_ET_DIRECTIVES.md`.
**Portée :** ce document ne remplace pas `DECISIONS_ET_DIRECTIVES.md`. Il reconstitue l’existant, expose les contradictions historiques et renvoie aux statuts courants pour les arbitrages PARTIE II.

> **Directive stack SRC-97.** Supabase + PostgreSQL, React, TypeScript et Tailwind CSS/CSS sont retenus dans la documentation ; Shopify et WordPress sont exclus. La formulation « Netlify versel » est interprétée pour le benchmark comme Netlify/Vercel, à confirmer (Q-606) ; Cloudflare reste un comparateur. La méthode de comparaison est validée par D-41, sans fournisseur final. D-42/D-43 encadrent ensuite WhatsApp et le styling. La préférence va aux technologies que le porteur maîtrise, sans changement arbitraire. Aucun code, compte, test ou déploiement n’est réalisé.
>
> **Garde-fou de gouvernance.** À la date SRC-96, le nouveau prompt imposait un arrêt après la Partie I. SRC-98 a ensuite autorisé la PARTIE II documentaire. La directive antérieure D-22 ne sert pas d’autorisation implicite pour développer, installer une stack, créer des services, implémenter ou passer à la Partie III. Aucune fonctionnalité applicative n’est implémentée.

## Lecture des marqueurs

- **[FAIT ÉTABLI]** : fait vérifié dans les fichiers ou commandes effectivement exécutés.
- **[DÉCISION VALIDÉE]** : décision explicitement actée dans les sources antérieures.
- **[RECOMMANDATION ANTÉRIEURE]** : proposition déjà formulée, non nécessairement validée.
- **[HYPOTHÈSE]** : élément plausible mais non confirmé.
- **[PROPOSITION NOUVELLE]** : recommandation introduite dans cette Partie I.
- **[À VÉRIFIER]** : information incertaine ou non démontrée.
- **[À DÉCIDER]** : arbitrage nécessaire avant consolidation ou exécution.
- **[HORS PÉRIMÈTRE INITIAL]** : élément exclu ou reporté du socle initial.

Le texte intégral du nouveau prompt n’est pas stocké comme fichier ; il est reçu dans la conversation et tracé comme SRC-96. Les formulations ci-dessous sont des paraphrases historiques, pas des citations littérales. Les points en contradiction avec D-02, D-15, D-24 et les autres sources sont marqués **CF-01, CF-02, CF-03, CF-04, CF-05, CF-06, CF-07 et CF-08**. Les précisions non confirmées sont marquées **à vérifier** à cette date ; les résolutions et cadres courants sont D-32 à D-50/SRC-98/SRC-99/SRC-100/SRC-101/SRC-102/SRC-103/SRC-104/SRC-105/SRC-106.

## 0. État réel du projet et de l’environnement

| Élément | État constaté | Preuve / limite |
|---|---|---|
| Répertoire de travail | `/home/user` | Commande `pwd` exécutée. |
| Dépôt Git | **Aucun dépôt Git ouvert détecté** | `git rev-parse` retourne « not a git repository » ; aucune branche, aucun commit ou remote à inspecter. |
| Contenu au début de la passe | 40 fichiers : 37 Markdown et 3 PNG | Inventaire complet hors répertoires générés exclus. |
| Contenu après les deux livrables de cette passe | 42 fichiers : 39 Markdown et 3 PNG | Aucun fichier source supprimé, déplacé ou fusionné. |
| Code applicatif | **Aucun fichier de code, configuration de stack ou prototype identifiable** | Recherche de `package.json`, `pyproject.toml`, SQL, JS/TS/PY/HTML/CSS, Dockerfile et dossiers de prototypes : aucun résultat projet. |
| Services projet | **Aucun service applicatif, base, compte ou déploiement identifiable** | Les ports à l’écoute ne sont pas attribués au projet et ne sont pas utilisés comme preuve. |
| Tests et mesures | **Aucun test applicatif ou mesure de performance exécuté** | Les contrôles sont documentaires uniquement. |
| Actifs visuels | Trois moodboards génératifs PNG, pas des photos de créations | `01-cadrage/INVENTAIRE_ACTIFS.md` et fichiers `03-marque/moodboards/`. |

**Conséquence [FAIT ÉTABLI] :** le projet est actuellement un référentiel documentaire, pas une application déployée. L’absence de Git ne doit pas être contournée par une initialisation ou un push sans autorisation.

## 1. Vision et identité du produit — section 4.1

### 1.1 Éléments établis

- **[FAIT ÉTABLI]** ANBS’ Créart est une marque de créations artisanales au crochet portée par Vina. Le blueprint cite notamment bonnets, robes, pulls, trousses et accessoires.
- **[DÉCISION VALIDÉE]** Le produit doit combiner une expérience publique qualitative et une administration mobile simple pour Vina, sans copie de Marvin Cream Shop (D-06).
- **[DÉCISION VALIDÉE SRC-97/D-30]** Le canal d’intégration WhatsApp est Cloud API, avec confirmation humaine ; un clic, une requête ou une réponse API acceptée ne vaut ni envoi, ni réception, ni commande confirmée. Le click-to-chat D-17 reste l’historique et un repli encadré par D-42 (Q-607).
- **[DÉCISION VALIDÉE historiquement]** Le socle documenté comprend un catalogue, des fiches, une personnalisation en formulaire léger + WhatsApp et une administration de demandes (D-02 à D-05, D-13 à D-26) ; la contradiction CF-01 sur le panier est historique et résolue par D-34.

### 1.2 Publics, marché et problèmes à résoudre

| Sujet | Référentiel antérieur | Nouveau prompt / statut |
|---|---|---|
| Publics | Visiteur, client intéressé par une création, client demandant une personnalisation, Vina, intervenant technique futur | **[À VÉRIFIER]** les publics prioritaires et le vocabulaire authentique restent Q-301/Q-302. |
| Marché | Blueprint : Bénin puis ouverture possible vers l’Afrique de l’Ouest ; audit : Bénin prioritaire | **[RÉSOLU — D-37]** Lancement limité au Bénin, en français uniquement et en franc CFA ; tout changement de marché exige un nouvel arbitrage. |
| Problèmes métier | Valoriser le crochet, rendre l’offre compréhensible, simplifier les demandes et l’administration mobile | Cohérent avec les sources ; aucune règle commerciale supplémentaire inventée. |
| Vision | Expérience mobile-first, visuelle, narrative et administrative simple | **[DIRECTIVE DE LA MISSION]**, sans validation d’une stack ou d’une implémentation. |

### 1.3 Périmètre du MVP — contradiction historique CF-01

**À la date SRC-96, le MVP documenté comprenait un panier multi-articles persisté côté serveur (D-02/D-15).** Le nouveau prompt indiquait alors l’absence de panier au lancement ; le paiement en ligne était également exclu. Cette contradiction était **CF-01** ; elle a ensuite été résolue par **D-34/SRC-99** : le panier multi-articles et sa persistance côté serveur sont conservés.

Le paiement en ligne reste exclu dans les deux référentiels. L’historique de la contradiction est conservé ; le panier serveur est confirmé par D-34, sans créer de code ou de configuration implicite.

## 2. Modèle métier — section 4.2

### 2.1 Types d’offre

| Modèle | Contenu | Statut |
|---|---|---|
| Modèle antérieur D-24 | Créations **uniques, reproductibles et adaptées à un client**, avec règle et quantité par article | **[DÉCISION VALIDÉE comme principe ; règles à documenter]** |
| Modèle de la mission | Deux modes : **créations disponibles** et **créations personnalisées** | **[CADRE VALIDÉ D-35]** deux modes de présentation reliés aux règles D-24 ; correspondances à documenter. |

**[CADRE VALIDÉ D-35]** Les **deux modes d’offre** — créations disponibles et créations personnalisées — sont conservés comme cadre de présentation. Les règles D-24 (unique, reproductible, adapté) sont conservées comme règles d’article à relier aux deux modes, sans les effacer ni les transformer en une taxonomie définitive. Les correspondances exactes et les règles par article restent à documenter avec Vina.

### 2.2 Créations disponibles

- **[DÉCISION VALIDÉE]** Catalogue, catégories, fiches, photos, prix généralement fixes/visibles, suppléments possibles et masquage par Vina (D-24/D-25).
- **[À DÉCIDER]** Catégories, volume, règles et quantités par article, variantes, réservation, annulation et capacité restent ouverts (Q-101 à Q-106).
- **[HISTORIQUE — CADRE D-42/Q-607]** Le parcours de contact conserve un récapitulatif stable et une action explicite ; click-to-chat sans envoi automatique (D-17) reste l’historique/repli encadré, tandis que Cloud API est retenu par D-30 après consentement/configuration. Aucun envoi ou réception n’est présumé.
- **[RÉSOLU — D-34]** La présence du panier multi-articles et sa persistance côté serveur sont confirmées pour le MVP ; les détails de sécurité et de persistance restent à spécifier.

### 2.3 Créations personnalisées

- **[DÉCISION VALIDÉE]** Parcours formulaire léger + WhatsApp, avec données utiles et références facultatives (D-04).
- **[RECOMMANDATION ANTÉRIEURE]** Champs conditionnels selon la création, sélecteur simple de lots existants ou aucun choix ; les champs exacts restent Q-107/R-07.
- **[FAIT ÉTABLI dans les sources locales]** `04-ux/PERSONNALISATION.md` propose des champs conditionnels : type de demande, création/contexte, variante/couleur/dimensions, description/inspiration, photo de référence facultative, coordonnées minimales et consentement à définir. Ces champs ne sont pas une liste définitive (Q-107/R-07).
- **[CADRE VALIDÉ — D-36]** Les champs exacts et le traitement d’une photographie de référence restent à spécifier. La photo n’est jamais obligatoire ; si elle est acceptée, consentement, formats, stockage privé, droits, conservation et suppression sont définis avant tout traitement.
- **[DÉCISION VALIDÉE]** La faisabilité, le prix et le délai sont étudiés humainement ; toute demande peut être refusée ou annulée selon les règles à écrire avec Vina.

## 3. Acteurs et responsabilités — section 4.3

| Acteur | Responsabilité documentée | Permissions / limite |
|---|---|---|
| Vina | Créatrice et administratrice principale : catalogue, photos, prix, disponibilités, demandes et validation humaine | Comptes individuels, récupération/révocation et taxonomie à spécifier (D-26/Q-110/Q-112). |
| Visiteur | Découvrir la marque et consulter le catalogue | Aucun accès aux données privées. |
| Client intéressé | Examiner une création et initier une demande | Aucune confirmation déduite d’un clic WhatsApp. |
| Client personnalise | Fournir les informations utiles et, si validé, une référence visuelle | Champs, consentement, stockage et conservation à valider. |
| Intervenant technique futur | Maintenir l’infrastructure et les accès | Rôles, propriété, transfert et permissions minimales à définir ; aucun compte réel créé. |

**[PROPOSITION NOUVELLE]** Ne pas introduire de rôles complexes avant l’observation des tâches réelles de Vina et la validation des permissions.

## 4. Parcours utilisateurs — section 4.4

Les parcours ci-dessous sont une carte de consolidation, pas une validation des écrans ou des transitions.

| # | Parcours | État documentaire et résultat attendu | Dépendance / statut |
|---|---|---|---|
| 1 | Découvrir la marque | Accueil, présentation et entrée catalogue/personnalisation | Proposition UX ; arborescence à valider. |
| 2 | Consulter le catalogue | Catégories, cartes, états vide/chargement/erreur | Proposition UX ; contenus et actifs à fournir. |
| 3 | Trouver une création | Recherche simple ou filtres réellement fournis | Filtres avancés reportés D-21 ; ne pas inventer d’attributs. |
| 4 | Examiner une fiche | Photos validées, description, prix/masquage, variantes et disponibilité | D-24/D-25 ; règles par article ouvertes. |
| 5 | Contacter Vina | Récapitulatif stable + Cloud API ; repli click-to-chat encadré D-42/Q-607 | D-30/D-17/D-42, Q-607 ; page stable, compte et enregistrement à spécifier. |
| 6 | Demander une personnalisation | Formulaire léger, aperçu et reprise WhatsApp via Cloud API ou repli encadré par D-42 | D-04/D-30/D-17/D-42, Q-607 ; champs à spécifier selon D-36 ; photo facultative. |
| 7 | Fournir une référence visuelle | Photo ou lien vers une création existante | **[À DÉCIDER]** stockage, droits, conservation et transmission. |
| 8 | Recevoir une proposition | Échange humain avec Vina | **[À DÉCIDER]** proposition/devis éventuel et règles commerciales ; pas d’état automatique. |
| 9 | Confirmer une commande | Confirmation humaine distincte de la demande | **[DÉCISION VALIDÉE comme principe]** ; taxonomie et transitions à spécifier. |
| 10 | Suivre depuis l’administration | Liste et détail des demandes, annulation possible | D-05/D-26 ; G2 validé pour le dossier (D-45/SRC-101), mais mécanisme de création serveur avant redirection à confirmer/spécifier avant implémentation G5. |
| 11 | Mettre à jour la réalisation | Statuts de préparation/réalisation éventuels | **[CADRE VALIDÉ D-39]** ne pas étendre le MVP sans observation des tâches et séquencement. |
| 12 | Suivre les montants et paiements | Suivi manuel des rubriques à spécifier avec Vina | **[CADRE VALIDÉ D-38]** suivi financier manuel léger hors site ; aucun paiement en ligne. |

## 5. Modèle fonctionnel — section 4.5

| Domaine | Besoin et fonctions | Statut / source | Périmètre |
|---|---|---|---|
| Marque et contenus | Présentation, histoire authentique, CTA | Proposition phase 3 ; atelier Vina ouvert | MVP, contenu à valider |
| Accueil et catalogue | Pages, catégories, cartes, états | Documents UX existants | MVP documenté |
| Fiches et médias | Galeries, alternatives, droits, disponibilité | Documents UX et médias existants | MVP ; actifs manquants |
| Disponibilité et variantes | Règles par article, quantités, suppléments | D-24/D-25 ; Q-101 à Q-105 | MVP, règles ouvertes |
| Panier | Sélection multi-articles et persistance serveur | D-02/D-15/D-34 | **Panier serveur confirmé D-34 (CF-01 historique)** |
| Personnalisation | Formulaire, références, aperçu WhatsApp | D-04/D-36 ; Q-107/R-07 | MVP, champs à spécifier ; photo facultative |
| Demandes | Enregistrement, liste/détail, annulation | D-05/D-26 ; Q-205 | MVP, mécanisme à vérifier |
| Échanges commerciaux | Proposition, acceptation/refus, confirmation | Principe de confirmation humaine | Taxonomie et règles à spécifier |
| Commandes | Suivi des commandes confirmées | D-26 | Exigence, implémentation absente |
| Suivi opérationnel | Préparation/réalisation éventuelle | Proposition historique SRC-96 ; cadre D-39 | **[CADRE VALIDÉ D-39]** observer et séquencer les tâches supplémentaires. |
| Suivi financier | Montants, acomptes, soldes manuels | Mission/SRC-96 ; D-14 conserve le paiement hors site ; cadre D-38 | **Suivi manuel léger hors site ; règles à écrire avec Vina.** |
| Administration | Comptes, catalogue/photos, listes, statuts | D-26 | MVP, taxonomie ouverte |
| Authentification/permissions | Comptes individuels, autorisations serveur | Exigences actées, contrôles non implémentés | Avant production |
| Mesure d’activité | Indicateurs utiles | Catégories existantes ; aucun outil complexe D-13 | À séquencer, aucune cible arbitraire |
| Évolutivité e-commerce | Architecture capable d’évoluer | Stack documentaire D-27 à D-31 ; fournisseur final et détails ouverts | **[À SÉQUENCER]** ne pas surdimensionner le MVP sans décision |

## 6. États et transitions métier — section 4.6

**[RECOMMANDATION ANTÉRIEURE]** Les documents existants distinguent publication, disponibilité, réservation, demande, réception, confirmation, commandes en cours/annulées et ventes validées. Les noms exacts restent Q-112.

**[HISTORIQUE SRC-96 / CADRE D-39]** Les cycles de structuration éventuellement proposés — nouvelle, examen, informations attendues, faisabilité, proposition, acceptation, refus, annulation, préparation, réalisation, remise, livraison — ne sont pas une taxonomie actée. Ils seront confirmés et limités aux besoins réels de Vina avant séquencement.

Règles non finalisées :

- aucune transition automatique depuis un formulaire ou un clic WhatsApp ;
- aucune commande créée automatiquement à chaque demande ;
- aucune acceptation de proposition déduite d’un message non relu ;
- transitions, acteurs, conditions et effets sur les ventes validées à définir avec Vina.

## 7. Gestion financière interne — section 4.7

**[DÉCISION VALIDÉE]** Paiement et acomptes sont gérés par Vina sur WhatsApp, hors site ; aucun paiement en ligne au MVP (D-14).

**[DÉCISION VALIDÉE dans la mission]** Le **suivi financier manuel est conservé**, géré par Vina hors site. Les rubriques possibles — montants convenus, acomptes attendus/reçus, soldes, dates, statuts et corrections — sont à confirmer avec Vina ; aucun paiement en ligne n’est introduit (D-14).

**[FAIT ÉTABLI HISTORIQUE]** Les documents antérieurs D-14/D-26 ne détaillent pas ce suivi financier manuel. CF-05 trace cet écart historique ; le cadre D-38 conserve un suivi manuel léger hors site, sans paiement en ligne ni logiciel comptable complet.

**[PROPOSITION NOUVELLE]** Ce suivi doit rester un outil opérationnel limité, pas un logiciel comptable complet. Les règles de calcul, paiements partiels, annulations, corrections, historique, accès et conservation doivent être écrites avec Vina avant spécification. Aucun montant ou règle n’est inventé ici.

## 8. Expérience UX/UI et identité visuelle — section 4.8

- **[DÉCISION VALIDÉE]** Espaces public/privé séparés ; arborescence simple et quatre parcours à valider avant spécialisation.
- **[DÉCISION VALIDÉE]** Mobile-first, lisibilité, navigation clavier, textes alternatifs, états vides/erreurs/chargement/succès/indisponible.
- **[DÉCISION VALIDÉE]** WCAG 2.2 AA est une cible pour les parcours publics et d’administration, avec évaluation automatisée et manuelle ; aucune conformité acquise (Q-602).
- **[DÉCISION VALIDÉE]** T2 — Violet d’Atelier est la direction préférée (D-19), sans palette finale ni site entièrement violet.
- **[FAIT ÉTABLI]** Aucune photo, aucun logo ou catalogue produit réel n’est accessible ; les trois PNG sont des moodboards génératifs.
- **[CADRE VALIDÉ D-40]** Tout audit d’identité est limité aux actifs réellement fournis et à leurs droits, sans rouvrir l’exclusion D-06 de Marvin Cream Shop.

## 9. Motion design, animations et 3D — section 4.9

**[DÉCISION VALIDÉE]** La 3D est optionnelle et non imposée (D-13) ; transitions sobres, réexamen seulement si valeur et budget sont démontrés.

**[RECOMMANDATION ANTÉRIEURE]** `prefers-reduced-motion: reduce` est documenté comme exigence de conception à vérifier. SC 2.3.3 WCAG est de niveau AAA et n’est pas présenté comme une obligation AA. Aucune animation, 3D ou mesure n’a été implémentée ou testée.

## 10. Modèle de données conceptuel — section 4.10

**[RECOMMANDATION ANTÉRIEURE]** Le modèle existant propose `category`, `product`, `product_variant`, `media`, `media_derivative`, `media_use`, `cart`, `cart_line`, `request`, `request_item`, `request_contact`, `admin_user`, `role`, `permission`, `setting` et des événements d’audit. Aucun schéma SQL n’est créé.

**[FAIT ÉTABLI dans le blueprint §16]** Le blueprint initial cite les entités candidates `Product`, `Category`, `ProductImage`, `ProductVariant`, `CustomizationOption`, `BrandContent`, `AdminUser`, `Inquiry` et `SiteSetting`. Elles sont des exemples conceptuels, pas un modèle validé. Toute entité supplémentaire du nouveau prompt doit être vérifiée dans SRC-96 avant conception.

Points sensibles :

- relation demande ↔ proposition ↔ commande confirmée à formaliser ;
- panier multi-articles et persistance côté serveur confirmés par D-34 (contradiction CF-01 historique) ;
- coordonnées, photos clients, références de personnalisation, journaux et exports à minimiser et protéger ;
- conservation, suppression, droits et permissions à définir avant données réelles.

## 11. Architecture technique — section 4.11

**[DÉCISION VALIDÉE SRC-97/D-27 à D-31]** L’architecture documentaire retenue est la suivante :

- **Frontend :** React et TypeScript, avec Tailwind CSS/CSS pour le styling (D-29 ; règle D-43 validée, convention à documenter).
- **Base, authentification et persistance :** Supabase avec PostgreSQL (D-27).
- **WhatsApp :** Cloud API retenu (D-30) après consentement/configuration ; le click-to-chat D-17 reste l’historique et un repli encadré par D-42 (Q-607).
- **Hébergement :** Netlify/Vercel privilégiés pour le benchmark, Cloudflare comme comparateur (D-31) ; la méthode D-41 est validée, le fournisseur final reste ouvert (Q-606).
- **Exclusions :** Shopify et WordPress sont exclus (D-28).

```mermaid
flowchart LR
  R["React + TypeScript"] --> S["Supabase + PostgreSQL"]
  R --> W["WhatsApp Cloud API"]
  S --> A["Administration React"]
  W --> H["Confirmation humaine par Vina"]
  A --> H
```

**Schéma conceptuel, non implémenté.** Le panier est confirmé par D-34 ; aucun service n’est configuré et aucune intégration Cloud API n’est testée.

| Composant | Choix courant | Statut et limite |
|---|---|---|
| Interface publique et administration | React + TypeScript | Choix D-29 validé ; code non créé |
| Styling | Tailwind CSS/CSS | Choix D-29 validé ; règle D-43 validée, convention à documenter |
| Base et persistance | Supabase + PostgreSQL | Choix D-27 validé ; schéma, RLS, Storage et sauvegardes à spécifier |
| WhatsApp | Cloud API | Choix D-30 validé ; compte, consentement, jetons, quotas, coûts et webhooks à spécifier |
| Hébergement | Netlify/Vercel pour le benchmark | Préférence D-31 ; fournisseur final Q-606 ouvert |
| Cloudflare | Comparateur de benchmark | Option D-31, pas un choix final |
| Shopify et WordPress | Exclus | D-28 ; analyses historiques seulement |

## 12. Stack technique — section 4.12

**La stack est maintenant un choix documentaire explicite (SRC-97/D-27 à D-31), mais aucune installation, configuration, compilation ou test n’a été réalisé.** Les tarifs et quotas historiques restent à revérifier avant tout budget ou déploiement.

| Technologie | Rôle retenu | Statut SRC-97 | Limite et prochaine preuve attendue |
|---|---|---|---|
| React + TypeScript | Frontend public et administration | **Choix validé D-29** | Composants, parcours et tests à spécifier en PARTIE II ; aucun code |
| Tailwind CSS/CSS | Styling du frontend | **Choix validé D-29 ; règle D-43** | Tailwind pour les utilitaires et CSS pour les tokens globaux/accessibilité/adaptations ; convention à documenter |
| Supabase + PostgreSQL | Base, authentification et persistance serveur | **Choix validé D-27** | Schéma, RLS, Storage, sauvegardes, comptes et tests à spécifier |
| WhatsApp Cloud API | Messages et médias via l’API officielle | **Choix validé D-30** | Compte, numéro, consentement, jetons, quotas, coûts, webhooks et autorisations ; Q-607 |
| Netlify/Vercel | Options privilégiées pour le benchmark d’hébergement | **Préférence validée D-31** | Fournisseur final Q-606 ouvert ; coûts, quotas, permissions et propriété des comptes à comparer |
| Cloudflare | Comparateur de benchmark | **Option D-31, non choisie comme final** | Familiarité, tarifs, quotas et compatibilité à vérifier |
| Shopify | Commerce géré | **Exclu D-28** | Analyse historique seulement ; aucun paiement en ligne D-14 |
| WordPress | CMS open source | **Exclu D-28** | Analyse historique seulement |

**Sprint d’introduction de toute technologie : non planifié.** La PARTIE II documentaire est autorisée par D-32/SRC-98 ; toute implémentation reste soumise à une autorisation explicite distincte.

## 13. Photographies et médias — section 4.13

**[FAIT ÉTABLI]** Les seuls fichiers visuels accessibles sont `T1_FIL_ET_TERRE.png`, `T2_VIOLET_D_ATELIER.png` et `T3_LIN_ET_ENCRE.png`, des références génératives de recherche.

**[FAIT ÉTABLI]** Aucun fichier photo produit, logo ou catalogue réel n’est accessible. Aucun audit photographique, association image/produit ou droits/consentement n’a été réalisé.

**[RECOMMANDATION ANTÉRIEURE]** Conserver les originaux, inventorier source/auteur/droits/usage/association/technique, distinguer photos catalogue et photos clients, et définir conservation/suppression avant publication ou transfert.

**[CADRE VALIDÉ D-36]** Si une photographie de référence est acceptée dans le formulaire, ses formats, son stockage temporaire/durable, son lien sécurisé, son accès, ses droits, son consentement, sa rétention et sa suppression sont à définir avant traitement. La photo reste facultative ; aucun téléversement ou envoi automatique n’est promis.

## 14. Intégration WhatsApp — section 4.14

- **[DÉCISION VALIDÉE SRC-97/D-30]** Cloud API est retenu pour l’intégration WhatsApp. Compte, numéro, consentement, jetons, quotas, coûts, webhooks et autorisations restent à spécifier et à tester dans un cadre autorisé.
- **[HISTORIQUE — CADRE D-42/Q-607]** Le click-to-chat D-17 avec texte prérempli et récapitulatif stable reste tracé comme décision antérieure et comme repli ; Cloud API D-30 est le canal retenu après consentement/configuration. Le cadre est validé, mais la configuration reste à spécifier.
- **[FAIT ÉTABLI]** Aucune réponse API acceptée ne prouve la livraison, la réception par Vina ou une commande confirmée. Aucun statut ne doit être déduit d’un clic ou d’une requête.
- **[À VÉRIFIER]** Une photographie locale ne peut pas être jointe automatiquement à un simple lien WhatsApp. Les médias Cloud API exigent une stratégie de stockage, d’URL, de droits et de conservation validée.
- **[FAIT ÉTABLI]** Le numéro fourni dans un espace privé n’est pas recopié ; il devra être configuré uniquement dans un espace privé.

## 15. Qualité, sécurité et performance — section 4.15

| Domaine | Exigences documentées | État de preuve |
|---|---|---|
| Responsive/mobile | Parcours publics et administration sur petit écran | Spécifications et scénarios futurs, non testés |
| Performance | Core Web Vitals comme référence ; budgets après inventaire | Seuils proposés non mesurés ; Q-601 partielle |
| Accessibilité | WCAG 2.2 AA pour public et administration | Cible validée Q-602, aucune conformité revendiquée |
| Sécurité | AuthN/AuthZ, autorisations serveur, médias publics/privés, secrets non exposés | Exigences actées, contrôles non implémentés/testés |
| Formulaires et fichiers | Validation, minimisation, contrôle des téléversements | Propositions à spécifier ; aucun téléversement réel |
| Données personnelles | Minimisation, conservation, accès, exports et droits | Analyse applicable ouverte Q-505 |
| Sauvegardes/restauration | Base + originaux comme exigence ; périmètre complet à définir | Aucun export réel ni test de restauration |
| Juridique | Obligations béninoises et marchés visés à examiner | **[À VÉRIFIER]** aucune conformité ou dispense déduite |

## 16. Roadmap initiale — historique SRC-96 et transition PARTIE II

> **Historique SRC-96/SRC-97 :** le journal trace six phases documentaires antérieures, une consolidation SRC-95 et la directive stack SRC-97, toutes sans implémentation applicative. La phase 6 documentaire est terminée. À cette date, SRC-96 imposait l’arrêt après la PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire.

**[FAIT ÉTABLI HISTORIQUE]** Aucun calendrier officiel de sprints, aucune durée de sprint et aucun backlog validé n’existent dans le workspace à cette date.

> **Gouvernance initiale SRC-96 — conservée comme historique :** la mission prévoyait Partie I, puis arrêt et autorisation explicite avant Partie II, puis Partie II avec points d’arrêt, puis Partie III après approbation. Cette liste ne décrit pas l’autorisation actuelle.

1. Partie I — inventaire, inspection, consolidation et audit ;
2. arrêt et autorisation explicite avant Partie II ;
3. Partie II — études, spécifications, backlog, roadmap et sprint planning avec points d’arrêt ;
4. Partie III — audit de l’écosystème après approbation de la Partie II ; **périmètre confirmé par D-50/SRC-106 : audit de l’écosystème et de l’agentique, documentation seulement**.

> **Transition actuelle D-32 à D-52/SRC-98 à SRC-108 :** la PARTIE II est close par D-49/SRC-105 ; **G2, G3 et les dates indicatives sont validés par D-45/SRC-101** ; **le prompt Sprint 01 est autorisé en G4 par D-46/SRC-102 et D-52/SRC-108, référence proposée, a lancé son exécution documentaire pour revue** ; **les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103** ; **D-50/SRC-106 ouvre la PARTIE III pour l’audit documentaire de l’écosystème et de l’agentique**. G5 reste non autorisée.

## 17. Décisions, risques et questions ouvertes — section 4.17

Les registres conservent aujourd’hui **50 décisions D-01 à D-50**, dont **D-27 à D-31/SRC-97** et **D-32 à D-50/SRC-98/SRC-99/SRC-100/SRC-101/SRC-102/SRC-103/SRC-104/SRC-105/SRC-106**, **52 repères ARB**, **21 risques RSK-01 à RSK-21**, **51 questions** — 48 historiques et Q-606 à Q-608 — ainsi que **8 repères CF** dans [REGISTRE_QUESTIONS_OUVERTES.md](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md). Les contradictions et sources ci-dessous restent historiques ; la dernière colonne donne le statut courant.

| ID | Contradiction | Sources | Conséquence | Résolution proposée / statut |
|---|---|---|---|---|
| CF-01 | Panier présent dans D-02/D-15, absent du lancement selon le nouveau prompt | `00-pilotage/REGISTRE_DECISIONS.md`, `EXIGENCES_MVP.md` contre SRC-96 | Changement majeur du MVP, du modèle de données et de l’architecture | **Résolu par D-34 : panier serveur conservé.** L’historique SRC-96 est conservé sans résolution silencieuse. |
| CF-02 | Trois types D-24 contre deux modes d’offre à distinguer | `01-cadrage/REGLES_METIER.md`, `DECISIONS_ET_DIRECTIVES.md` contre la mission/SRC-96 | Taxonomie, fiches, disponibilité et données impactés | **Cadre validé D-35.** Les deux modes sont conservés pour la présentation ; les correspondances et règles par article restent à documenter. |
| CF-03 | Formulaire minimal/références facultatives ; liste détaillée et photo à confirmer | D-04/Q-107/R-07 et `04-ux/PERSONNALISATION.md` contre les précisions éventuelles de SRC-96 | Champs, confidentialité, stockage et parcours WhatsApp impactés | **Cadre validé D-36.** Champs exacts, consentement et traitement photo à spécifier ; la photo reste facultative. |
| CF-04 | Marché et formulation langue/devise à confirmer | Blueprint/audit contre la formulation éventuelle de SRC-96 | Marché, contenus, langue et devise à reconsidérer | **Résolu par D-37.** Bénin, français uniquement et franc CFA ; tout changement de marché exige un nouvel arbitrage. |
| CF-05 | Suivi financier manuel absent du socle validé détaillé | Mission/SRC-96 contre D-14/D-26 | Données financières et règles de calcul à documenter | **Cadre validé D-38.** Suivi manuel léger hors site ; rubriques et règles à écrire avec Vina, hors paiement en ligne et logiciel comptable complet. |
| CF-06 | Exigences d’administration mobile à conserver ; tâches supplémentaires éventuelles | D-26/Q-115 et mission/SRC-96 | Surcharge possible pour Vina et nouveau périmètre | **Cadre validé D-39.** MVP limité aux tâches D-05/D-26 ; observer et séquencer les autres tâches sans mini-CRM implicite. |
| CF-07 | Audit d’identité éventuel contre exclusion de Marvin Cream Shop | Mission/SRC-96 à confirmer contre D-06 | Risque de violer une exclusion ou d’auditer un actif absent | **Cadre validé D-40.** Audit limité aux actifs réellement fournis et à leurs droits ; D-06 maintenu. |
| CF-08 | D-22/D-23 autorisent l’implémentation directe, le nouveau prompt impose des arrêts | D-22/D-23 contre SRC-96 | Risque d’action avant autorisation | **Autorisation PARTIE II documentaire tracée D-32/SRC-98.** Implémentation, tests et PARTIE III restent soumis à des autorisations distinctes. |

**[TRAÇABILITÉ PARTIE II]** Les repères CF-01 à CF-08 sont suivis dans ce référentiel et dans la section « Questions de la PARTIE I » du [registre des questions](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md) ; leurs statuts courants sont D-32 à D-50/SRC-98/SRC-99/SRC-100/SRC-101/SRC-102/SRC-103/SRC-104/SRC-105/SRC-106. Ils ne créent pas de nouvelle décision numérotée ni de risque numéroté sans validation.

### Directive stack SRC-97 — lecture des statuts antérieurs et courants

| Sujet | Statut antérieur | Statut courant (SRC-97 puis D-41 à D-43) |
|---|---|---|
| Base et authentification | Supabase = piste principale D-16 | Supabase + PostgreSQL = choix D-27, non implémenté |
| Frontend | Aucune technologie imposée | React + TypeScript + Tailwind CSS/CSS = choix D-29 ; règle D-43 validée, convention à documenter |
| WhatsApp | Click-to-chat D-17 ; Cloud API non retenu par défaut à cette date | Cloud API = choix D-30 ; click-to-chat = historique/repli encadré D-42/Q-607 |
| Shopify et WordPress | Options comparées | **Exclus D-28** |
| Hébergement | Aucun fournisseur choisi | Netlify/Vercel privilégiés pour le benchmark, Cloudflare comparateur D-31 ; méthode D-41 validée, fournisseur final Q-606 ouvert |


## 18. Indicateurs de réussite — section 4.18

**[RECOMMANDATION ANTÉRIEURE]** Catégories déjà identifiées : découverte de la marque, consultation du catalogue et des fiches, démarrage/soumission d’une demande, clic WhatsApp, demandes traitées, transformation en commandes, délais, utilisation de l’administration et exactitude du catalogue.

**[DÉCISION VALIDÉE]** Aucun outil de suivi complexe au MVP (D-13). **[À DÉCIDER]** Les services de mesure, leur coût, leur rétention et leurs autorisations restent Q-605. Aucun objectif numérique arbitraire n’est fixé.

## 19. Inventaire de l’environnement — étape 2 du prompt

| Capacité | Statut | Preuve et limite |
|---|---|---|
| Lecture/écriture du workspace | **CONFIRMÉ pour la documentation** | Fichiers lus et créés dans `/home/user` ; aucune action destructive. |
| Dépôt Git, branche, commits, push | **NON DISPONIBLE dans le workspace actuel** | Aucun dépôt Git détecté ; aucun workflow Git à exécuter. |
| Code frontend/backend | **NON VÉRIFIÉ / ABSENT** | Aucun fichier source ou configuration projet identifiable. |
| Base de données et services | **NON IDENTIFIÉS / NON CONFIGURÉS pour le projet** | Aucun service projet identifié ; aucune connexion testée. |
| Outils terminal | Git, Node/npm, Python, curl et psql présents | Présence de l’outil seulement, pas preuve de projet ou de permissions externes. |
| Navigateur/Docker | **NON DÉTECTÉS** | `chromium`, `google-chrome` et `docker` absents des commandes testées. |
| Réseau et services externes | **NON VÉRIFIÉS dans cette Partie I** | Aucun nouvel appel réseau ou compte externe n’a été utilisé pour cette mission. |
| Secrets et comptes | **AUCUNE VALEUR SECRÈTE COPIÉE** | Aucun secret, jeton ou numéro WhatsApp recopié ; configurations externes non inspectées. |
| Déploiement, logs, sauvegardes | **NON RÉALISÉS** | Aucune preuve de déploiement, journal ou restauration. |

Cette table est un constat de PARTIE I, pas le verdict de la PARTIE III.

## 20. Informations manquantes — lecture historique et courante

> **Lecture :** la liste ci-dessous conserve les informations manquantes constatées en PARTIE I. Les résolutions et cadres D-32 à D-43 actualisent les statuts ; seuls les détails encore ouverts restent à traiter.

- CF-01 à CF-08 : contradictions initiales conservées ; résolutions ou cadres D-32 à D-43 tracés dans le registre des questions et la section 23.
- Q-606 : méthode D-41 validée, fournisseur final ouvert ; Q-607/Q-608 : cadres D-42/D-43 validés, configuration et convention à spécifier.
- Volume, catégories, règles et quantités par article, variantes, suppléments, réservation, annulation, capacité et délais.
- Champs exacts du formulaire, photo de référence, consentement, stockage, conservation et suppression.
- Règles de proposition/devis, acceptation, confirmation, statuts et ventes validées.
- Règles et rubriques du suivi financier manuel à préciser avec Vina ; tâches opérationnelles supplémentaires éventuelles à observer.
- Marché, langue et devise : Bénin, français uniquement et franc CFA confirmés par D-37 ; informations pratiques restantes à confirmer.
- Photos, vidéos, logo, contenus, associations, auteurs, licences et consentements.
- Palette, typographie et validation de Vina sur la marque et l’arborescence/parcours.
- Propriété/transfert des comptes, hébergement, domaine, budget, RPO/RTO, maintenance et observabilité.
- Analyse juridique applicable avant production ou données réelles.
- Dépôt Git réel, branches, permissions, services, comptes et moyens de test si une implémentation est ultérieurement autorisée.

## 21. Vérifications réalisées dans cette Partie I

- Inventaire initial de 40 fichiers (37 Markdown) puis contrôle final de 42 fichiers (39 Markdown et 3 PNG).
- Contrôle documentaire final SRC-97 **historique PARTIE I** : **305 liens locaux dont 3 images incorporées (302 liens textuels), 0 cassé, 0 lien dans du code, 36 versions Index concordantes et 0 incohérence de pipes** ; identifiants contrôlés sans référence inconnue (31 D, 97 SRC, 51 Q, 52 ARB, 21 RSK, 41 EXQ, 41 VAL). Ces chiffres ne remplacent pas le contrôle post-PARTIE II.
- Termes stack SRC-97 vérifiés dans le référentiel global, la source de vérité et le registre des sources ; aucun fichier de code applicatif créé.
- Inspection du répertoire, de l’absence de dépôt Git et de l’absence de code/configuration identifiable.
- Lecture ciblée ou intégrale des sources nécessaires (blueprint, directives, registres, plan, journal, règles métier, UX, architecture, qualité et synthèse) ; titres/en-têtes des autres Markdown inventoriés.
- Comparaison des directives disponibles dans la conversation/SRC-96/SRC-97 avec les décisions D-02 à D-31 et les documents existants ; les précisions non confirmées sont marquées à vérifier.
- Constat des actifs réels : trois moodboards PNG seulement, aucun actif produit.
- Aucun test fonctionnel, test WhatsApp, test mobile, audit WCAG, mesure de performance, export réel, test de restauration ou déploiement exécuté.

## 22. Limites de l’audit

- Aucun accès à un dépôt Git ou à un environnement de développement distinct n’a été trouvé.
- Aucune interview ou validation avec Vina n’a été réalisée dans cette Partie I.
- Aucune nouvelle recherche web n’a été nécessaire pour inventorier les sources ; les sources techniques antérieures conservent leurs limites de lecture partielle.
- Le texte intégral du nouveau prompt n’est pas un fichier du workspace ; il est reçu dans la conversation et tracé comme SRC-96. Les paraphrases et points « à vérifier » doivent être confrontés à ce texte avant toute spécification.
- Les applications connectées ne sont pas utilisées pour cette Partie I.
- SRC-97 ne vaut pas installation, configuration, compte réel, test, intégration ou déploiement ; la PARTIE II documentaire est autorisée par D-32, mais ces actions techniques restent soumises à autorisation distincte.
- La PARTIE III documentaire est ouverte par D-50/SRC-106 et son audit initial est réalisé dans `09-partie-iii/` ; son verdict final et sa clôture restent à faire valider humainement.
- Les contradictions ne sont pas résolues silencieusement ; elles restent visibles avec leur historique et leurs résolutions/cadres D-32 à D-43.

## 23. Arbitrages initiaux SRC-96 (historique) et transition PARTIE II

> **Historique SRC-96 :** à cette date, les questions suivantes étaient à expliciter avant toute Partie II. Elles sont conservées pour la traçabilité ; leurs statuts actuels sont donnés après la liste.

1. **CF-01 :** panier inclus ou exclu du lancement ?
2. **CF-02 :** comment relier les deux modes d’offre aux règles D-24 sans les effacer ?
3. **CF-03 :** confirmer dans SRC-96 les champs exacts du formulaire et le traitement de toute photo de référence ?
4. **CF-04 :** confirmer dans SRC-96 la formulation du marché et ses conséquences éventuelles sur langue/devise ?
5. **CF-05 :** conserver le suivi financier manuel en précisant ses règles et son périmètre, sans paiement en ligne ?
6. **CF-06 :** tâches d’administration supplémentaires à inclure ou à séquencer, en conservant D-26 ?
7. **CF-07 :** si un audit d’identité est demandé dans SRC-96, confirmer son périmètre sans rouvrir D-06 ?
8. **CF-08 :** confirmation de l’arrêt après Partie I et des conditions d’autorisation de la Partie II ?
9. **Q-606 :** quel fournisseur d’hébergement final retenir après le benchmark Netlify/Vercel/Cloudflare, et la formulation « Netlify versel » est-elle bien confirmée ?
10. **Q-607 :** Cloud API seul ou click-to-chat conservé comme repli, avec quelles autorisations, quel consentement et quels coûts ?
11. **Q-608 :** Tailwind CSS seul, CSS brut ou les deux selon les composants ?

> **Transition PARTIE II (SRC-98 à SRC-101) :**
>
> - **CF-01 :** résolu par D-34 — panier multi-articles et persistance côté serveur conservés.
> - **CF-02 / CF-03 / CF-05 / CF-06 / CF-07 :** cadres validés par D-35, D-36, D-38, D-39 et D-40 ; détails métier à spécifier.
> - **CF-04 :** résolu par D-37 — Bénin, français uniquement et franc CFA.
> - **CF-08 :** PARTIE II documentaire autorisée par D-32/SRC-98 ; **G2/G3 et dates indicatives validés par D-45/SRC-101** ; implémentation et PARTIE III restent distinctes.
> - **Q-606 :** méthode de comparaison validée par D-41 ; fournisseur final encore ouvert.
> - **Q-607 / Q-608 :** cadres validés par D-42/D-43 ; configuration et convention à documenter.
> - **D-44/SRC-100 :** séquencement en trois sprints documentaires avec trois prompts à examiner séparément, sans remises ni scripts de code.
> - **D-45/SRC-101 (historique au moment de la relecture G4) :** prompt Sprint 01 créé comme brouillon en relecture G4, non autorisé pour utilisation avant feu vert.
> - **D-46/SRC-102 :** prompt Sprint 01 autorisé en G4 ; à la consolidation D-46, le sprint 01 n’était pas exécuté, puis D-52/SRC-108 (référence proposée) a lancé son exécution documentaire pour revue.
> - **D-47/SRC-103 :** sprints 02/03 documentaires consolidés pour revue et prompt de transfert workspace préparé.
>
> **ARRÊT COURANT :** la PARTIE II documentaire est close par D-49/SRC-105 et **G2/G3 sont validés par D-45/SRC-101** ; **G4 est autorisé pour le prompt Sprint 01 par D-46/SRC-102** ; **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire du Sprint 01 pour revue** ; **les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103** et leurs prompts ne sont pas générés. Aucun code, POC, test, compte réel, intégration réelle, export/restauration réelle, déploiement ou G5 n’est autorisé par ce document ; la PARTIE III documentaire reste ouverte par D-50/SRC-106 pour son audit.
