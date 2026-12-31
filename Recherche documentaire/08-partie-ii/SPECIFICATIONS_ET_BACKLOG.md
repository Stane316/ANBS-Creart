# PARTIE II — Spécifications et Product Backlog conditionnels

**Version :** 1.0 — lancement documentaire du Sprint 01
**Date :** 26 décembre 2026 (UTC) — directive D-52/SRC-108, référence de consolidation proposée
**Statut :** **spécifications validées en G2 et backlog/roadmap validés en G3 par D-45/SRC-101, points ouverts conservés ; prompt 01 autorisé en G4 par D-46/SRC-102 ; Sprint 01 documentaire exécuté pour revue par D-52/SRC-108 (référence proposée) ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 ; aucune implémentation**
**Dépendances :** [Recommandations d’arbitrage](ARBITRAGES_RECOMMANDATIONS.md), [source de vérité des décisions](../07-synthese/DECISIONS_ET_DIRECTIVES.md) et [exigences transverses](../06-qualite/EXIGENCES_TRANSVERSES.md)

> **Avertissement.** Les recommandations ont été validées par le porteur, avec les précisions CF-01 et CF-04 et la réserve Q-606 sur le fournisseur final. Le porteur a ensuite validé **G2 pour les spécifications et G3 pour le backlog, la roadmap et les dates indicatives** (D-45/SRC-101), avec les points ouverts explicitement conservés, puis **a autorisé le prompt Sprint 01 pour utilisation en G4** (D-46/SRC-102). **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire du Sprint 01 pour revue dans `sprint-01/`** ; les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103. Les critères ci-dessous sont des critères observables pour de futurs tests ; **aucun test n’a été exécuté**. Aucun code, compte réel, intégration réelle, export/restauration réelle ou déploiement n’est autorisé par ce document.

> **Livrables de consolidation D-47/SRC-103 :** [bilan](BILAN_PARTIE_II_DOCUMENTAIRE.md), [ponts entre sous-sprints](PONTS_ENTRE_SOUS_SPRINTS.md), [Sprint 02](SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md), [Sprint 03](SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md) et [prompt de transfert workspace](PROMPT_TRANSFERT_DOCUMENTATION_WORKSPACE.md).
>
> **Exécution du Sprint 01 D-52/SRC-108 (référence proposée) :** [dossier Sprint 01](sprint-01/README.md), avec règles métier, catalogue, manifeste média, personnalisation/UX et bilan pour revue.

> **État courant — transition PARTIE III (D-49/SRC-105 et D-50/SRC-106) :** la PARTIE II est close. La PARTIE III est ouverte pour l’**audit documentaire de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le gate G6 est limité à cette documentation ; **G5 reste non autorisée**. Q-606 et les autres points ouverts restent tracés. Les formulations antérieures des sections historiques ne représentent pas l’état courant.

## 1. Matrice des décisions et dépendances

| Arbitrage | Décision courante et effet sur les spécifications |
|---|---|
| CF-01 | **D-34 :** panier multi-articles persisté côté serveur conservé ; les détails de sécurité et de persistance restent à spécifier. |
| CF-02 | **D-35 :** deux modes de présentation reliés aux règles D-24 ; correspondances par article à documenter. |
| CF-03 | **D-36 :** formulaire minimal et références facultatives ; champs exacts et traitement photo à spécifier. |
| CF-04 | **D-37 :** Bénin, français uniquement et franc CFA confirmés pour le lancement. |
| CF-05 | **D-38 :** suivi financier manuel hors site ; rubriques et règles à écrire avec Vina. |
| CF-06 | **D-39 :** MVP limité aux tâches D-05/D-26 ; autres tâches à observer ou séquencer. |
| CF-07 | **D-40 :** audit limité aux actifs réellement fournis ; exclusion Marvin Cream Shop maintenue. |
| CF-08 | **D-32 :** PARTIE II documentaire uniquement ; aucune implémentation ou PARTIE III automatique. |
| Q-606 | **D-41 :** méthode de comparaison validée ; fournisseur final encore ouvert. |
| Q-607 | **D-42 :** récapitulatif stable, action explicite et repli click-to-chat ; configuration à spécifier. |
| Q-608 | **D-43 :** Tailwind pour les utilitaires et CSS pour les tokens globaux ; convention à documenter. |

## 2. Spécifications fonctionnelles proposées

| Domaine | Proposition conditionnelle | Critère observable à utiliser plus tard | Dépendance / statut |
|---|---|---|---|
| Catalogue et fiches | Présenter catégories, cartes et fiches avec description, prix lorsqu’il est validé, disponibilité, variantes utiles et médias autorisés. | Chaque article affiché possède les informations validées, un prix cohérent ou masqué selon Vina, et des médias dont les droits sont documentés. | D-24/D-25 ; catégories, actifs et règles par article à confirmer. |
| Deux modes d’offre | Présenter « créations disponibles » et « créations personnalisées » sans effacer les règles D-24. | Chaque article est rattaché à un mode de présentation et à une règle unique, reproductible ou adapté, selon la réponse CF-02. | **Cadre validé — D-35 ; règles par article à documenter.** |
| Panier serveur | Persister les lignes, variantes et quantités côté serveur, avec identifiant opaque, autorisations, confidentialité et instantanés de prix et de disponibilité selon les règles validées. | La sélection est retrouvée après retour ou rechargement selon l’identifiant et les autorisations ; un avertissement honnête est affiché si le serveur est indisponible. | **Périmètre validé — D-34** ; mécanismes et tests à spécifier. |
| Lancement | Site en français uniquement, pour le Bénin, avec le franc CFA comme seule devise ; aucun multilingue ou multi-devises sans nouvel arbitrage. | Les contenus et informations pratiques sont en français et tous les montants affichés sont en franc CFA ; tout changement de marché exige un nouvel arbitrage. | **Validé — D-37** ; informations pratiques restantes à confirmer. |
| Personnalisation | Formulaire minimal avec références facultatives et sélecteur simple de lots existants ou aucun choix. | Les champs obligatoires et conditionnels sont validés ; aucune photo n’est exigée sans consentement et traitement sécurisé. | **Cadre validé — D-36 ; champs et médias à spécifier.** |
| Demande | **Recommandation technique du dossier G2 :** créer la demande côté serveur à la soumission avant transmission, puis la rendre visible et annulable dans l’administration. | La demande existe avec les articles, variantes, quantités et références validés ; aucun statut de réception n’est déduit d’un clic ou d’une requête. | G2 validé pour le dossier (D-45/SRC-101) ; mécanisme à confirmer/spécifier, puis implémentation/vérification après autorisation G5. |
| WhatsApp | Récapitulatif stable et parcours initié par une action explicite ; Cloud API et click-to-chat selon D-42. | Aucun message n’est envoyé automatiquement par un simple clic ; aucune livraison, réception ou commande confirmée n’est déduite d’une API. | **Cadre validé — D-42 ; compte, consentement, jetons et webhooks à spécifier.** |
| Administration | Listes et détails des demandes/commandes, catégories/photos, comptes individuels, récupération/révocation, statuts et annulation. | Vina voit uniquement les informations autorisées et peut suivre ou annuler les demandes selon les règles validées. | D-05/D-26 ; cadre validé D-39, taxonomie et tâches supplémentaires à confirmer. |
| Suivi financier manuel | Suivi léger hors site des montants convenus, acomptes, soldes, dates, statuts et corrections. | Chaque rubrique est définie avec Vina ; aucun paiement en ligne ou logiciel comptable complet n’est ajouté. | **Cadre validé — D-38 ; rubriques et règles à valider avec Vina.** |
| Authentification et permissions | Comptes individuels, récupération/révocation et autorisations côté serveur avec refus par défaut. | Un client ne peut pas lire la demande ou le média privé d’un autre ; la révocation d’un administrateur est effective. | Exigences à spécifier ; aucun contrôle implémenté ou testé. |
| UX et accessibilité | Parcours publics et administration mobile-first, états vide, chargement, erreur, succès et indisponible, navigation clavier et mouvement réduit. | Les parcours restent utilisables au reflow et au clavier ; WCAG 2.2 AA reste une cible à évaluer, pas une conformité acquise. | Cible Q-602 ; tests futurs uniquement. |
| Médias et sauvegardes | Conserver originaux, associations, droits et manifestes ; sauvegarder base et originaux, puis compléter selon le périmètre validé. | Les médias et relations sont retrouvés selon le périmètre documenté ; aucun export ou restauration réel n’est présumé. | Q-604 ; aucun test de restauration autorisé. |

## 3. Spécifications techniques conditionnelles

| Composant | Choix documentaire conservé | Spécification à compléter | Statut |
|---|---|---|---|
| Interface publique et administration | React + TypeScript | Arborescence des pages, composants, état, formulaires, navigation et accessibilité. | Choix D-29 ; aucun code. |
| Style et tokens | Tailwind CSS/CSS | Convention entre utilitaires Tailwind et couche CSS globale selon Q-608. | **Règle validée — D-43 ; convention à documenter.** |
| Base et authentification | Supabase + PostgreSQL | Schéma conceptuel, identifiants, autorisations, stockage, comptes, exports et sauvegardes. | Choix D-27 ; aucun schéma SQL ni configuration. |
| WhatsApp | Cloud API | Compte, numéro privé, consentement, jetons, templates, quotas, coûts, webhooks, médias et autorisations. | Choix D-30 ; **Cadre validé — D-42**. |
| Hébergement | Netlify/Vercel pour la comparaison ; Cloudflare comme comparateur | Critères de comparaison, tarifs datés, quotas, domaine, médias, portabilité et propriété des comptes. | **Méthode validée — D-41 ; fournisseur final ouvert.** |
| Exclusions | Shopify et WordPress | Ne pas retenir ces options pour le MVP ou l’architecture. | Exclues par D-28 ; analyses historiques seulement. |

## 4. Modèle de données conceptuel à faire valider

Les entités candidates sont : catégories, produits, variantes, médias et déclinaisons, paniers et lignes selon D-34, comptes/administrateurs, rôles/permissions, paramètres et événements d’audit. Les relations entre demande, proposition éventuelle et commande confirmée doivent rester distinctes.

Aucun schéma SQL, aucune table réelle et aucune donnée personnelle ne sont créés. Les identifiants stables, la minimisation des données, la conservation, la suppression et les permissions seront spécifiés après les arbitrages.

## 5. Exigences transverses à conserver

- **Sécurité et confidentialité :** autorisations serveur, médias publics et privés séparés, secrets jamais exposés, journaux minimaux et analyse juridique applicable avant production ou données réelles.
- **Performance :** Core Web Vitals comme référence ; budgets à fixer après inventaire des images, polices et dépendances, sans seuil mesuré à ce stade.
- **Accessibilité :** cible WCAG 2.2 AA pour les parcours publics et d’administration, avec évaluation automatisée et manuelle future.
- **Sauvegardes :** base et originaux obligatoires ; déclinaisons, manifestes, droits et permissions à définir pour une restauration complète, sans test réel autorisé ici.
- **SEO :** socle technique et éditorial de base, sans promesse de classement.
- **Paiement et livraison :** paiement et acomptes hors site via WhatsApp ; aucun paiement en ligne, module de livraison automatisé ou CRM complet.

## 6. Product Backlog validé en G3 — séquencement conservé

| ID de travail | Élément du backlog | Critère de sortie documentaire | Dépendance / statut |
|---|---|---|---|
| P2-B01 | Atelier d’arbitrage avec le porteur et Vina | Chaque cadre CF/Q est validé, modifié ou répondu personnellement et tracé ; le choix final Q-606 reste explicitement ouvert. | **Recommandations validées D-33 à D-43 ; G2/G3 validés par D-45/SRC-101, points ouverts conservés.** |
| P2-B02 | Catalogue, catégories et fiches | Taxonomie, règles par article, prix et disponibilité sont validés et reliés aux exigences. | Q-101 à Q-106 ; actifs à inventorier. |
| P2-B03 | Inventaire et manifeste des médias | Originaux, associations, auteurs, licences, consentements et déclinaisons sont documentés. | Q-113/Q-304/Q-307 ; aucun actif supposé. |
| P2-B04 | Panier serveur et persistance | Les lignes, variantes, quantités, identifiants, autorisations et instantanés sont spécifiés selon D-34. | **Périmètre validé — D-34 ; détails à spécifier.** |
| P2-B05 | Formulaire de personnalisation | Champs, références facultatives, consentement et traitement photo sont spécifiés. | **Cadre validé — D-36 ; détails à spécifier.** |
| P2-B06 | Demande serveur et administration | Demande visible et annulable, comptes, listes/détails, statuts et ventes validées sont spécifiés ; la création serveur avant transmission reste une recommandation du dossier G2 à confirmer/spécifier avant implémentation. | D-05/D-26 ; cadre validé D-39, taxonomie à confirmer ; G2/G3 validés par D-45/SRC-101 ; implémentation/vérification après autorisation G5. |
| P2-B07 | Intégration WhatsApp | Parcours Cloud API/click-to-chat, consentement, médias, webhooks, coûts et autorisations sont documentés. | **Cadre validé — D-42 ; aucun test réel autorisé.** |
| P2-B08 | Authentification, rôles et sécurité | Matrice des permissions, médias publics/privés, secrets, journaux et révocation sont spécifiés. | Exigences existantes ; aucune implémentation. |
| P2-B09 | Suivi financier manuel | Rubriques, règles de paiement partiel, annulation, correction, accès et conservation sont validés. | **Cadre validé — D-38 ; règles à valider avec Vina.** |
| P2-B10 | UX, responsive et accessibilité | Parcours, états, clavier, reflow, contrastes et mouvement réduit sont spécifiés pour évaluation future. | Cible Q-602 ; aucun test exécuté. |
| P2-B11 | Sauvegardes, export et portabilité | Périmètre base et originaux, manifestes, droits, permissions, fréquences, rétention et RPO/RTO sont définis. | Q-604 ; restauration seulement si autorisée. |
| P2-B12 | Comparaison d’hébergement | Comparaison Netlify/Vercel/Cloudflare documentée avec critères, sources datées et propriété des comptes. | **Méthode validée — D-41 ; fournisseur final ouvert.** |
| P2-B13 | Évolutions après MVP | Comptes clients/historique, filtres, recherche, favoris et alertes sont séquencés après observation. | D-21 ; hors périmètre initial tant que non validé. |

**État après la passe documentaire du Sprint 01 :** P2-B01, P2-B02, P2-B03, P2-B05, P2-B09 et P2-B10 ont des livrables préparés pour revue dans `sprint-01/`. Cette préparation ne change pas les statuts « ouvert » des règles métier, médias, champs, rubriques financières et tests ; P2-B13 reste exclu.

**Ordre validé en G3 par D-45/SRC-101 :** décisions → socle catalogue et médias → demande et administration → intégrations et hébergement → qualité, sécurité et sauvegardes → évolutions. Les trois sprints et leurs dates indicatives sont validés dans la roadmap ; P2-B13 reste après le MVP. Cette validation ne vaut pas autorisation d’implémentation.

## 7. Critères de sortie de cette étape documentaire

- Les décisions d’arbitrage sont enregistrées dans D-32 à D-50, avec le fournisseur final Q-606 explicitement encore ouvert ; la PARTIE II est close et la PARTIE III documentaire est ouverte par D-50/SRC-106.
- Le dossier de spécifications a été validé en G2 par D-45/SRC-101, avec les points ouverts conservés.
- Le backlog, la roadmap et les dates indicatives ont été validés en G3 par D-45/SRC-101.
- Le prompt 01 est autorisé en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire du Sprint 01 pour revue** ; les sprints 02/03 sont documentaires consolidés pour revue par D-47/SRC-103 et leurs prompts ne sont pas générés.
- Aucun code, POC, test, compte réel, intégration réelle, export/restauration réelle ou déploiement n’est revendiqué.
