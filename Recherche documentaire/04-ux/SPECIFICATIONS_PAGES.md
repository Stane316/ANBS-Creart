# Spécifications des pages et états — ANBS’ Créart

**Version :** 0.7 — Sprint 01 documentaire à relire
**Date :** 26 décembre 2026 (UTC)
**Phase :** 4 — architecture de l’information et UX ; actualisation Sprint 01
**Statut :** spécifications UX actualisées avec SRC-95 ; Sprint 01 documentaire préparé pour revue ; non implémentées et non testées
**Périmètre :** Accueil, Catalogue, Fiche produit, Panier, Personnalisation, Contact et réassurance
**Livrables Sprint 01 :** [01_2_CATALOGUE.md](../08-partie-ii/sprint-01/01_2_CATALOGUE.md) et [01_3_PERSONNALISATION_UX.md](../08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md)

> **Réserve.** Ces spécifications décrivent des contenus et comportements attendus, pas des composants développés. T2 est la direction préférée (D-19), mais palette et actifs finaux restent ouverts. Panier serveur (D-15/D-34), récapitulatif stable et repli click-to-chat (D-42) et formulaire minimal sont actés ; règles commerciales, médias et statuts restent à spécifier. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Règles communes à toutes les pages

- Une page a un titre et une hiérarchie de titres compréhensibles.
- Les actions principales ont un libellé explicite ; une icône seule n’est pas suffisante pour le panier ou une action critique.
- Les informations essentielles restent disponibles sans animation, sans couleur seule et sans dépendance à une photo.
- Les états de chargement, vide, erreur, succès et indisponible expliquent ce qui se passe et proposent une action utile.
- Le focus clavier est visible, les messages de statut sont annoncés lorsque nécessaire et le contenu suit les règles de reflow.
- Les images utilisent uniquement des actifs dont l’association et les droits sont validés ; les images responsives sont traitées dans `../03-marque/STRATEGIE_MEDIAS.md`.

## 2. Accueil

**Objectif proposé :** faire comprendre l’offre et orienter vers le catalogue ou la personnalisation sans longue introduction animée.

| Bloc proposé | Contenu | État et limite |
|---|---|---|
| Titre et introduction | Proposition de marque à valider avec Vina | Ne pas utiliser la plateforme de phase 3 comme texte définitif |
| Accès Catalogue | Lien vers les créations disponibles | Doit rester accessible au clavier et au lecteur d’écran |
| Accès Personnalisation | Lien vers une demande à étudier | Expliquer qu’il ne s’agit pas d’une commande confirmée |
| Contact | Coordonnées ou information pratique seulement si validées | Ne pas inventer de livraison, retour, paiement ou délai |

**États à prévoir :** contenu incomplet, erreur de chargement et absence de contenus publiés. Aucun carrousel automatique n’est nécessaire.

## 3. Catalogue

**Objectif proposé :** permettre de parcourir et de comparer les créations avec un effort minimal.

| Élément | Spécification proposée | État à couvrir |
|---|---|---|
| En-tête | Titre « Catalogue » et nombre de résultats si les données sont réelles | Vide, chargement, erreur |
| Catégories et filtres | Uniquement les attributs fournis par Vina | Aucun résultat avec réinitialisation des filtres |
| Cartes | Photo validée si disponible, nom, prix généralement fixe ou masqué selon D-25, disponibilité si connue | Photo absente, création indisponible |
| Action de carte | Ouvrir la fiche avec un libellé accessible incluant le nom de la création | Ne pas confondre ouverture de fiche et ajout au panier |
| État vide | Expliquer l’absence de créations publiées et proposer une action utile | Ne pas afficher une grille vide sans message |

**Accessibilité :** les filtres ont des libellés et instructions persistants. Les changements de résultats sont annoncés par un message de statut lorsque le contexte ne change pas. Les cartes restent utilisables au clavier et avec un zoom important.

## 4. Fiche produit

**Objectif proposé :** permettre au visiteur d’examiner une création avant de la sélectionner.

| Bloc proposé | Contenu | État et limite |
|---|---|---|
| Fil d’Ariane | Retour au catalogue avec un libellé clair | Ne pas perdre le contexte de navigation |
| Galerie | Images validées, vignettes accessibles et texte alternatif décrivant le contenu réel | Aucune rotation automatique ; repli si image indisponible |
| Identification | Nom de la création et type d’offre si pertinent | Ne pas inventer de catégorie ou de variante |
| Description | Matière, dimensions et finitions seulement si Vina les fournit | Ne pas déduire ces informations d’une photo |
| Prix et disponibilité | Prix fixe validé, supplément à définir ou prix masqué par Vina ; disponibilité réelle | Ne pas afficher un total fictif ou une réservation implicite |
| Choix | Variantes réellement proposées et quantités si applicables | Erreur accessible si un choix obligatoire manque |
| Action | Ajouter au récapitulatif avec confirmation textuelle | Ne pas présenter l’ajout comme une commande |

**Galerie et interaction :** la sélection d’une image doit être possible au clavier et au tactile. Une transition de galerie est facultative et doit être désactivée ou remplacée lorsque `prefers-reduced-motion: reduce` est demandé ; voir [Motion et interactions](MOTION_ET_INTERACTIONS.md).

## 5. Panier et récapitulatif

**Objectif proposé :** vérifier une sélection multi-articles et préparer une demande globale sans ambiguïté.

| Bloc proposé | Contenu | État et limite |
|---|---|---|
| Articles | Création, variante, quantité et statut de disponibilité | Article indisponible sans suppression silencieuse |
| Références visuelles | Photos validées ou emplacement honnête et lien vers la fiche si disponible | D-03/D-17 : récapitulatif stable, sans envoi automatique |
| Prix | Prix fixe validé, supplément défini ou masquage par Vina selon D-25 | Ne pas inventer de total pour les suppléments non définis |
| Actions | Modifier une ligne, retirer une ligne, revenir au catalogue | Panier vide sans action de demande |
| Aperçu de la demande | Contenu qui sera transmis, selon la méthode validée | Ne pas affirmer que WhatsApp recevra automatiquement les images |
| Action principale | Demander ces créations avec une action explicite du client | Ouverture WhatsApp ≠ réception ≠ commande confirmée |

**Persistance :** le panier est persisté côté serveur selon D-15 et confirmé par D-34, avec Supabase + PostgreSQL retenu D-27/SRC-97. Après retour ou rechargement, le serveur doit retrouver la sélection selon l’identifiant et les autorisations ; en cas d’indisponibilité, afficher un avertissement. Aucun test réalisé.

## 6. Personnalisation

**Objectif proposé :** structurer une demande avec un formulaire léger, puis permettre une discussion avec Vina.

| Bloc proposé | Contenu | État et limite |
|---|---|---|
| Introduction | Explication de la demande personnalisée et de la confirmation humaine | Ne pas promettre faisabilité, prix ou délai |
| Formulaire | Champs minimaux dans [Personnalisation](PERSONNALISATION.md), références facultatives et sélecteur simple de lots existants ou aucun choix | Champs exacts et formats à spécifier Q-107/R-07 |
| Erreurs | Résumé textuel en haut, erreurs en ligne et focus sur la première erreur | Conserver les saisies et fournir une correction possible |
| Récapitulatif | Vérification des réponses avant la reprise WhatsApp | Ne pas transmettre sans action explicite si cela peut être évité |
| Reprise WhatsApp | Récapitulatif stable et action explicite ; Cloud API D-30 après consentement/configuration et click-to-chat D-17 comme repli encadré D-42, sans envoi automatique | D-42/Q-607 ; enregistrement serveur avant redirection à valider en G2 puis à implémenter/vérifier après autorisation explicite |

**Accessibilité :** libellés visibles et associés, instructions persistantes, groupes de choix avec légendes lorsque pertinent, messages d’erreur textuels et notifications de statut. Les détails sont dans [Personnalisation](PERSONNALISATION.md).

## 7. Contact et réassurance

**Objectif proposé :** répondre aux questions sans inventer de règles commerciales.

- Coordonnées de contact réellement validées par Vina.
- Informations sur les délais, livraison, retrait, paiement ou retours uniquement selon les règles confirmées avec Vina : paiement/acompte sur WhatsApp hors site, livraison manuelle, aucun délai promis avant validation de la capacité.
- Explication claire que la demande est examinée humainement.
- Repli proposé si WhatsApp est indisponible, sans promettre une réception automatique.

**États à prévoir :** coordonnées absentes, information pratique non validée et canal de contact indisponible. Ne pas afficher de fausses promesses pour remplir la page.

## 8. Administration mobile

Les spécifications détaillées sont dans [Administration mobile](ADMINISTRATION_MOBILE.md). Les deux niveaux indispensables sont :

1. liste des demandes avec informations de repérage et statuts distincts ;
2. détail d’une demande avec articles, variantes, quantités, références visuelles et possibilité d’annulation.

La gestion des catégories, du catalogue, des photos et des prix est prioritaire ; les tâches exactes et leur fréquence seront confirmées avec Vina (D-26).

## 9. Matrice globale des états

| État | Contenu attendu | Comportement d’accessibilité proposé |
|---|---|---|
| Chargement | Message bref et zone stable | Ne pas masquer toute la page sans explication |
| Vide | Message explicite et action vers une page utile | Message texte, pas seulement une illustration |
| Erreur | Explication et action de récupération si possible | Ne pas perdre les saisies ou la sélection |
| Indisponible | Statut clairement nommé et conséquence pour la demande | Ne pas utiliser seulement une couleur |
| Succès | Confirmation de l’action réellement effectuée | Annoncer le statut sans voler le focus |
| Hors ligne ou canal indisponible | Explication et repli validé | Ne pas prétendre que la demande a été transmise |

## 10. Tests proposés, non exécutés

| ID | Scénario | Résultat observable attendu |
|---|---|---|
| UX-T-01 | Catalogue vide et absence de résultat de filtre | Message clair et action de réinitialisation |
| UX-T-02 | Ajout de deux créations avec variantes | Deux lignes distinctes et confirmation accessible |
| UX-T-03 | Retour au catalogue puis réouverture du panier | Sélection serveur retrouvée selon l’identifiant/autorisation ou avertissement si serveur indisponible |
| UX-T-04 | Article indisponible dans le panier | Alerte texte et autres lignes conservées |
| UX-T-05 | Formulaire avec champ obligatoire manquant | Résumé, erreur en ligne, focus et saisie conservée |
| UX-T-06 | Annulation du partage ou WhatsApp indisponible | Aucune affirmation d’envoi ou de réception |
| UX-T-07 | Navigation clavier et zoom important | Focus visible, reflow et absence de perte de fonctionnalité |
| UX-T-08 | `prefers-reduced-motion: reduce` | Informations et actions disponibles sans animation non essentielle |

Les tests viendront après spécification et implémentation (D-22), sans environnement fictif séparé présumé ; comptes réels ou intégrations resteront soumis à autorisation explicite. Aucun résultat de test n’est revendiqué ici.

## 11. Sources et limites

- Phase 2 : [SPECIFICATION_PANIER.md](../02-commande/SPECIFICATION_PANIER.md) et [SCENARIOS_PANIER.md](../02-commande/SCENARIOS_PANIER.md).
- Phase 3 : `../03-marque/STRATEGIE_MEDIAS.md` pour les images et les droits.
- W3C : labels et instructions SRC-40, erreurs SRC-41/SRC-42, relations SRC-43, focus SRC-44, reflow SRC-45, cibles SRC-46, statuts SRC-47, mouvement SRC-48, formulaires SRC-49 à SRC-51.
- MDN `prefers-reduced-motion` : SRC-52. Les pages GOV.UK tentées mais non accessibles ne sont pas utilisées comme sources.
- Autorisation de phase 4 : D-10 et SRC-53, avec la réserve Q-401.

**Non réalisé :** maquettes visuelles définitives, composants, tests, code, stack complète, POC ou déploiement.
