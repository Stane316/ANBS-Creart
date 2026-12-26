# Administration mobile — ANBS’ Créart

**Version :** 0.6 — directives SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Phase :** 4 — architecture de l’information et UX  
**Statut :** cartographie actualisée avec D-26 ; comptes individuel et statuts à spécifier ; aucun composant développé ou test réalisé  
**Périmètre :** tâches de Vina sur petit écran, états, accessibilité et protocole de test

> **Limite.** Les priorités catalogue, photos, prix et liste/détail sont consolidées. D-26 exige catégories/photos, comptes individuels avec récupération, statuts distincts et récapitulatif des ventes validées par Vina. Les étiquettes exactes, autres tâches et propriété/transfert des accès restent à confirmer.


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Cartographie des tâches

| Tâche | Priorité et statut | Proposition UX | Validation restante |
|---|---|---|---|
| Accéder à l’espace privé | Comptes individuels et récupération/révocation documentées exigés (D-26) | Écran de connexion sobre, sans identifiants dans la documentation ; Supabase Auth retenu avec Supabase + PostgreSQL D-27/SRC-97 | Q-110 ; propriété et transfert des comptes à documenter |
| Consulter les créations | Priorité fournie I-04 | Liste mobile avec nom, statut de base et lien vers le détail | Catégories et règles R-01 à R-05 |
| Ajouter ou modifier une création | Priorité catalogue fournie | Formulaire d’administration avec champs nécessaires et confirmation explicite | Contenu et règles commerciales à valider |
| Gérer les catégories et photos | Priorité actée, avec ajout/suppression contrôlée et archivage/réattribution recommandé | Liste des catégories/médias, association création/variante et statut des droits/consentements | Q-101/Q-113/Q-304/Q-307 |
| Modifier prix, variantes et disponibilité | Prix généralement fixes/visibles, suppléments à définir et masquage possible par Vina (D-25) | Champs limités aux règles validées, sans total inventé | R-02 à R-05 et Q-102/Q-103 |
| Consulter la liste des demandes | **Besoin validé D-05/D-26** | Liste avec identifiant, création/type, statuts distincts et possibilité d’annulation | Recommandation d’enregistrement serveur avant redirection à valider en G2 (Q-205) |
| Consulter le détail d’une demande | **Besoin validé D-05/D-26** | Articles, variantes, quantités, références visuelles, statuts et annulation | La demande doit apparaître ; ne pas déduire une réception du clic |
| Changer les statuts | Exigence D-26 : demande/réception/confirmation et commandes lancées/en cours/annulées | Étiquettes exactes et règles de transitions à spécifier ; ventes validées séparées | Q-112/Q-115 |
| Gérer catégories et contenus de marque | Catégories/photos exigées par D-26 ; contenus de marque avec atelier Vina | Taxonomie et comportements de suppression à définir ; archivage/réattribution recommandé | Q-101/Q-301 à Q-307 |

## 2. Architecture d’information proposée pour mobile

### Liste des créations ou des demandes

- Titre de la vue et action principale explicite.
- Éléments de repérage : nom, type de demande, statut de base et information essentielle.
- Lien ou bouton « Voir le détail » avec un nom accessible comprenant l’identifiant ou le nom.
- État vide avec une action utile, sans tableau dense impossible à lire sur petit écran.

### Détail

- Titre et retour explicite vers la liste.
- Informations regroupées par sujet : création, choix, prix/disponibilité, photos ou demande.
- Actions de modification seulement si elles sont autorisées et compréhensibles.
- Message de confirmation après une modification réellement enregistrée.

**Proposition de navigation :** liste → détail → retour à la liste. Éviter les tableaux larges et les actions collées qui masquent le contenu. T2 est la direction préférée ; palette et direction visuelle finale restent à valider.

## 3. États à prévoir

| État | Contenu et action proposés | Risque à éviter |
|---|---|---|
| Catalogue vide | Expliquer l’absence de créations et proposer l’ajout si autorisé | Afficher une liste vide sans explication |
| Aucune demande | Expliquer qu’aucune demande n’est visible et proposer d’actualiser si pertinent | Ne pas confondre absence de demande et erreur |
| Chargement | Message bref et zone stable | Ne pas masquer toute l’information sans retour |
| Erreur de chargement | Expliquer l’échec et proposer une nouvelle tentative | Ne pas perdre les données ou afficher un faux succès |
| Hors ligne | Expliquer la limitation et le repli possible | Ne pas prétendre qu’une modification est enregistrée |
| Permission refusée | Expliquer l’accès refusé sans exposer de secret | Ne pas contourner les autorisations |
| Modification non enregistrée | Avertir avant de quitter si des saisies sont perdues | Ne pas supprimer silencieusement les saisies |
| Photo absente ou droits incertains | Afficher un emplacement honnête | Ne pas utiliser un moodboard génératif comme photo produit |
| Demande introuvable | Expliquer l’absence et proposer un retour à la liste | Ne pas afficher un détail vide sans message |

## 4. Accessibilité mobile proposée

- **Cibles tactiles :** au moins 24 × 24 pixels CSS pour les cibles de pointeur, avec les exceptions WCAG applicables ; prévoir une marge suffisante pour les actions importantes et la tester sur téléphone (SRC-46).
- **Reflow :** contenu vertical lisible à 320 pixels CSS sans défilement bidirectionnel, hors exceptions prévues (SRC-45).
- **Focus :** indicateur visible pour la navigation clavier et les contrôles associés (SRC-44).
- **Libellés :** chaque champ a un libellé et des instructions persistants (SRC-40/SRC-50).
- **Erreurs :** messages textuels, suggestions de correction et focus sur la première erreur (SRC-41/SRC-42/SRC-51).
- **Statuts :** confirmations et erreurs importantes annoncées sans voler le focus (SRC-47).
- **Mouvement :** aucune information essentielle dépendante d’une animation ; respecter `prefers-reduced-motion: reduce` (SRC-48/SRC-52).
- **Couleur :** ne jamais transmettre un statut ou une erreur uniquement par une teinte.

## 5. Protocole de test avec Vina — non exécuté

Les tests viendront après spécification et implémentation (D-22), sans environnement fictif séparé présumé ; comptes réels ou intégrations restent soumis à autorisation explicite. Aucun résultat n’est revendiqué.

| Test proposé | Tâche observable | Critère de réussite |
|---|---|---|
| ADM-T-01 | Ouvrir la liste des créations sur un vrai téléphone | Vina trouve une création sans aide technique |
| ADM-T-02 | Modifier une information de création | La modification est confirmée et vérifiable dans le détail |
| ADM-T-03 | Associer ou remplacer une photo validée | L’association création/variante et les droits restent traçables |
| ADM-T-04 | Ouvrir la liste puis le détail d’une demande | Vina retrouve articles, variantes, quantités et références visuelles disponibles |
| ADM-T-05 | Soumettre une demande puis ouvrir WhatsApp | Demande visible et annulable si la création serveur avant redirection est validée en G2 puis implémentée après autorisation ; aucun statut déduit du clic |
| ADM-T-06 | Tester une erreur de chargement ou une perte de connexion | Message clair, aucune perte silencieuse des saisies |
| ADM-T-07 | Naviguer au clavier, avec zoom et mouvement réduit | Focus visible, reflow et information accessible sans animation |

## 6. Sécurité, confidentialité et limites

- Aucun mot de passe, jeton, numéro réel ou donnée personnelle inutile dans les documents.
- Les autorisations côté serveur, la protection des accès, les sauvegardes base + originaux, les exports et la conservation sont à implémenter/spécifier ; médias publics/privés séparés et aucun `service_role` ou clé exposé.
- Une redirection WhatsApp ne prouve pas l’enregistrement ou la réception. La recommandation technique est à valider en G2 ; après G2 et autorisation explicite, créer la demande côté serveur à la soumission avant redirection, puis vérifier qu’elle apparaît et peut être annulée (Q-205).
- Les statuts distincts sont exigés par D-26 ; leurs étiquettes exactes et les règles de récapitulatif des ventes validées restent à spécifier avec Vina (Q-112).

## 7. Critères d’acceptation et sources

| Critère | Preuve attendue | État actuel |
|---|---|---|
| Catalogue et photos utilisables sur mobile | Tests ADM-T-01 à ADM-T-03 | Protocole proposé, non exécuté |
| Liste et détail des demandes | Tests ADM-T-04 et ADM-T-05 après implémentation | Besoin validé D-26 ; création/annulation à vérifier, aucun test réalisé |
| États erreur et indisponible | Matrice du §3 et tests ADM-T-06 | Spécifié, non exécuté |
| Accessibilité mobile | Tests ADM-T-07 et contrôles WCAG | Critères sources, non testés |

Sources : D-05/D-26, I-04, Q-110/Q-112/Q-115/Q-205, SRC-95 et W3C SRC-40 à SRC-52. Les documents Digital Experience sont mis de côté pour le périmètre actuel (D-20).

**Non réalisé :** tests avec Vina, tests sur téléphone, authentification, gestion des droits, code, stack complète, POC, sauvegarde ou déploiement.
