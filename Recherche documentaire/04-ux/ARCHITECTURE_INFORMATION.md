# Architecture de l’information — ANBS’ Créart

**Version :** 0.7 — Sprint 01 documentaire à relire
**Date :** 26 décembre 2026 (UTC)
**Phase :** 4 — architecture de l’information et UX ; actualisation Sprint 01
**Statut :** propositions UX actualisées ; arborescence simple et taxonomie réelle à valider avant spécialisation ; aucun test réalisé
**Périmètre :** arborescence, hiérarchie des contenus, catégories, navigation et états
**Livrable Sprint 01 :** [01_2_CATALOGUE.md](../08-partie-ii/sprint-01/01_2_CATALOGUE.md) et [01_3_PERSONNALISATION_UX.md](../08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md)

> **Réserve de dépendance.** D-10 trace l’autorisation historique de la phase 4. D-12 valide les bilans fournis, puis SRC-95 acte les directives et confirme la phase 6 documentaire terminée, sans clôture automatique des autres phases. Q-401 reste une réserve historique ; Q-402 est partielle car T2 est préféré (D-19), mais la palette et les actifs finaux restent ouverts. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Entrées validées et limites

| Référence | Élément | Conséquence pour l’architecture |
|---|---|---|
| D-02 | Panier multi-articles inclus au MVP. | Le récapitulatif et ses états font partie du parcours central. |
| D-03 / D-17 / D-42 | Récapitulatif fiable ; Cloud API D-30 et click-to-chat D-17 comme repli encadré, avec photos/liens possibles et sans envoi automatique présumé. | Prévoir des références visuelles honnêtes et une page stable à spécifier. |
| D-04 | Personnalisation formulaire léger + WhatsApp. | Formulaire minimal, références facultatives et sélecteur simple de lots existants ou aucun choix. |
| D-05 / D-26 | Liste et détail des demandes dans l’administration. | La demande doit être visible et annulable ; statuts distincts à spécifier. |
| I-01 à I-04 / D-24/D-25 | Catalogue unique/reproductible/adapté, prix généralement fixes avec suppléments à définir, priorité catalogue/photos. | Ne pas inventer catégories, montants, disponibilités ou tâches administratives. |
| D-10 | Autorisation de phase 4 documentaire tracée dans la conversation. | Produire des propositions UX sans choisir la technologie ni valider les phases précédentes. |

**Observations :** les documents Digital Experience sont mis de côté pour le périmètre actuel (D-20). T2 est la direction préférée (D-19), pas une charte finale. Les photos/vidéos, leurs associations, droits et consentements restent à inventorier (Q-113, Q-304 et Q-307).

## 2. Arborescence proposée — P-UX-IA-01

La séparation public/privé est demandée ; l’arborescence simple et les quatre parcours critiques doivent être validés avant spécialisation. Les noms de catégories réelles restent à confirmer avec Vina (Q-101).

```text
Accueil
├── Catalogue
│   ├── Créations disponibles
│   ├── Créations sur commande ou à discuter, si Vina le confirme
│   └── Catégories réelles à définir avec Vina
├── Personnalisation
├── Contact et réassurance
└── Panier / récapitulatif
    ├── Articles, variantes et quantités
    ├── Références visuelles validées ou emplacement honnête
    └── Aperçu de la demande à Vina
```

```text
Administration privée — séparée du parcours public
├── Catalogue et photos
└── Demandes
    ├── Liste
    └── Détail d’une demande
```

**Navigation publique proposée :** Accueil, Catalogue, Personnalisation, Contact. Le panier doit avoir un libellé accessible explicite, pas seulement une icône. L’administration ne doit pas être mélangée à la navigation publique.

## 3. Hiérarchie des contenus par page

| Page | Objectif | Blocs de contenu proposés | Lien avec les autres livrables |
|---|---|---|---|
| Accueil | Comprendre l’offre et choisir une entrée | Proposition de marque validée seulement après atelier ; entrée Catalogue ; entrée Personnalisation ; contact si utile | [Parcours utilisateurs](PARCOURS_UTILISATEURS.md), [Spécifications des pages](SPECIFICATIONS_PAGES.md) |
| Catalogue | Parcourir et comparer les créations | Titre, catégories/filtres réellement disponibles, cartes, état vide, état sans résultat | [Spécifications des pages](SPECIFICATIONS_PAGES.md) |
| Fiche produit | Examiner une création avant de la sélectionner | Galerie, nom, description, prix généralement fixe validé ou masquage selon D-25, variantes et disponibilité si connues, action d’ajout | [Parcours utilisateurs](PARCOURS_UTILISATEURS.md), [Motion et interactions](MOTION_ET_INTERACTIONS.md) |
| Panier / récapitulatif | Vérifier une sélection multi-articles | Articles, variantes, quantités, statut des prix, références visuelles, action de demande | [Parcours utilisateurs](PARCOURS_UTILISATEURS.md), [Spécification du panier](../02-commande/SPECIFICATION_PANIER.md) |
| Personnalisation | Structurer une demande sans formulaire excessif | Introduction, formulaire léger, récapitulatif des données, reprise WhatsApp | [Personnalisation](PERSONNALISATION.md) |
| Contact et réassurance | Répondre aux questions sans inventer de règles | Coordonnées réellement validées, informations pratiques confirmées, repli si WhatsApp est indisponible | [Personnalisation](PERSONNALISATION.md), [Étude WhatsApp](../02-commande/ETUDE_WHATSAPP.md) |
| Administration mobile | Gérer le catalogue et lire les demandes | Liste des créations, gestion des photos, liste des demandes, détail d’une demande | [Administration mobile](ADMINISTRATION_MOBILE.md) |

## 4. Taxonomie et concepts de contenu

### Types d’offre à distinguer

- **Création disponible :** pièce déjà réalisée, avec disponibilité et règles de réservation à confirmer.
- **Création reproductible :** création pouvant être reproduite selon la règle et la quantité validées par Vina.
- **Création adaptée à un client :** besoin à discuter, avec faisabilité, prix et délai à confirmer humainement ; elle peut produire une pièce unique.

Ces trois types sont issus des directives consolidées, mais leurs règles exactes restent ouvertes (R-01 à R-07). Ils ne doivent pas être transformés en catégories commerciales définitives sans validation de Vina.

### Concepts proposés, sans schéma technique

| Concept | Contenu utile à structurer | Statut |
|---|---|---|
| Création | Nom, description, type d’offre, catégories réelles, disponibilité, règles de prix, variantes | Proposition dépendant de R-01 à R-05 |
| Variante | Attribut réel comme couleur, taille ou dimensions, avec disponibilité éventuelle | Q-103 partielle ; attributs exacts à confirmer |
| Média | Création ou variante associée, texte alternatif, source, droits et consentement pour photos/vidéos | Q-113/Q-304 ouverts ; originaux à conserver |
| Panier | Articles, variantes, quantités et état de disponibilité | **Persistance serveur D-15 confirmée par D-34** ; Supabase + PostgreSQL retenu D-27/SRC-97 |
| Demande | Sélection, références visuelles, coordonnées strictement nécessaires et statut métier | D-05/D-26 ; création serveur avant redirection = recommandation technique à valider en G2 |

### Filtres et catégories

- Ne proposer un filtre que si Vina fournit un attribut réel et exploitable.
- Éviter les filtres fondés sur des couleurs ou des matières supposées à partir des moodboards génératifs.
- Prévoir un état « aucun résultat » avec une action de réinitialisation des filtres, sans supprimer la sélection du panier.
- Les filtres avancés, la recherche complète, les favoris et les alertes de stock sont des évolutions demandées dont le séquencement reste à définir (D-21) ; le sélecteur simple de lots du MVP n’est pas une recherche avancée.

## 5. États d’interface à couvrir

| État | Contenu et action proposés | Exigence d’accessibilité |
|---|---|---|
| Catalogue vide | Expliquer qu’aucune création n’est publiée et proposer un retour à l’accueil ou un contact validé | Message texte, pas seulement une illustration |
| Aucun résultat de filtre | Indiquer l’absence de résultat et proposer de réinitialiser les filtres | Conserver le focus sur une zone compréhensible |
| Chargement ou erreur de catalogue | Expliquer l’état et proposer une nouvelle tentative si pertinent | Ne pas laisser une zone vide sans explication |
| Création indisponible | Marquer clairement l’indisponibilité et empêcher une demande implicite | Ne pas supprimer silencieusement la ligne du panier |
| Panier vide | Proposer le catalogue et ne pas afficher d’action de demande vide | Message explicite et lien accessible |
| Formulaire en erreur | Conserver les saisies et identifier les champs en erreur | Résumé textuel, erreurs en ligne et focus sur la première erreur |
| Demande non reçue | Ne pas affirmer que Vina a reçu la demande | Distinguer action du client, ouverture WhatsApp et réception humaine |
| Administration vide ou en erreur | Expliquer l’absence de données ou l’échec sans perdre les informations | Message accessible et action de récupération proportionnée |

Les états détaillés sont spécifiés dans [Spécifications des pages](SPECIFICATIONS_PAGES.md) et les scénarios dans [Parcours utilisateurs](PARCOURS_UTILISATEURS.md).

## 6. Structure et accessibilité transverses

- Utiliser une hiérarchie de titres compréhensible et des libellés persistants pour les champs.
- Associer chaque champ à son libellé et à ses instructions ; ne pas utiliser le texte d’exemple comme unique libellé.
- Rendre le focus clavier visible et conserver les informations d’erreur sous forme de texte.
- Annoncer les changements de statut importants, comme l’ajout au panier, sans voler le focus.
- Prévoir le reflow à 320 pixels CSS pour le contenu vertical non exceptionnel et des cibles de pointeur d’au moins 24 × 24 pixels CSS, avec les exceptions WCAG applicables.
- Ne pas faire dépendre une information essentielle d’une animation ou d’une couleur.

Sources : W3C WCAG 2.2 et pages Understanding, notamment [SRC-40](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html), [SRC-41](https://www.w3.org/WAI/WCAG22/Understanding/error-identification.html), [SRC-44](https://www.w3.org/WAI/WCAG22/Understanding/focus-visible.html), [SRC-45](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [SRC-46](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html) et [SRC-47](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html). Seuls les extraits indiqués dans le registre ont été lus.

## 7. Critères d’acceptation tracés

| Critère de phase 4 | Preuve documentaire proposée | État actuel |
|---|---|---|
| Parcours critiques reliés de bout en bout | [Parcours utilisateurs](PARCOURS_UTILISATEURS.md) | Documenté, à tester avec Vina |
| États vide, erreur et indisponible prévus | Matrice du présent document et [Spécifications des pages](SPECIFICATIONS_PAGES.md) | Spécifié, non exécuté |
| Informations essentielles indépendantes de l’animation | [Motion et interactions](MOTION_ET_INTERACTIONS.md) | Principe proposé, à tester |
| Tâches mobiles testables | [Administration mobile](ADMINISTRATION_MOBILE.md) | Protocole proposé, aucun test réalisé |
| 3D non imposée | [Motion et interactions](MOTION_ET_INTERACTIONS.md) | 3D strictement optionnelle D-13 ; réexamen seulement si valeur et budget sont démontrés ; aucune implémentation |

## 8. Sources et non-réalisé

- Cadrage : `../../BLUEPRINT_ANBS_CREART.md` à la racine du workspace (SRC-01) ; l’ancien chemin `uploads/BLUEPRINT_ANBS_CREART.md` reste une trace historique. Arbitrages D-02 à D-05 et informations I-01 à I-04.
- Phase 2 : [SPECIFICATION_PANIER.md](../02-commande/SPECIFICATION_PANIER.md), [ETUDE_WHATSAPP.md](../02-commande/ETUDE_WHATSAPP.md) et [SCENARIOS_PANIER.md](../02-commande/SCENARIOS_PANIER.md).
- Phase 3 : `../03-marque/PLATEFORME_MARQUE.md` et les trois autres livrables, tous des propositions.
- Autorisation de phase 4 : message du porteur du 25 décembre 2026, tracé comme D-10 et SRC-53 ; réserve Q-401 à conserver.
- Référentiels UX/accessibilité : SRC-40 à SRC-52 dans [Registre des sources](../00-pilotage/REGISTRE_SOURCES.md).

**Non réalisé :** atelier UX avec Vina, test utilisateur, test sur téléphone, test clavier ou lecteur d’écran, développement de composants, choix visuel définitif, stack complète, POC ou déploiement.
