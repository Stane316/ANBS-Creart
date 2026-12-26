# Motion et interactions — ANBS’ Créart

**Version :** 0.4 — directives SRC-95  
**Date :** 25 décembre 2026  
**Phase :** 4 — architecture de l’information et UX  
**Statut :** intentions actualisées avec D-13 ; 3D strictement optionnelle, aucune animation ou 3D implémentée  
**Utilité de ce livrable :** définir les replis d’interaction, le mouvement réduit et l’évaluation de la 3D

## 1. Principes proposés

1. Une information essentielle ne dépend jamais d’une animation.
2. Le mouvement est facultatif et doit apporter une valeur démontrée.
3. Lorsque `prefers-reduced-motion: reduce` est demandé, les animations non essentielles sont supprimées ou remplacées par un état immédiat.
4. Les confirmations, erreurs et statuts restent textuels et accessibles.
5. La 3D ne s’accumule pas avec les photos, les transitions ou les effets décoratifs.

**Source d’accessibilité :** WCAG 2.2 SC 2.3.3 Animation from Interactions est de niveau AAA. Il permet de désactiver le mouvement d’animation déclenché par une interaction, sauf s’il est essentiel à la fonctionnalité ou à l’information. Ce document utilise ce repère comme principe de conception sans affirmer une conformité AA ou AAA ([SRC-48](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html)).

MDN documente `prefers-reduced-motion` comme une fonctionnalité CSS qui détecte la préférence de l’utilisateur pour réduire ou remplacer les animations non essentielles ([SRC-52](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion), extrait 0 consulté). Aucun test de compatibilité sur les appareils ANBS’ Créart n’a été réalisé.

## 2. Inventaire des interactions

| Interaction | Comportement proposé | Repli avec mouvement réduit | Exigence d’accessibilité |
|---|---|---|---|
| Filtrer le catalogue | Mettre à jour les résultats et annoncer le nombre si les données sont réelles | Mise à jour immédiate du texte et des résultats | Message de statut SRC-47, focus visible SRC-44 |
| Ajouter ou retirer une ligne du panier | Confirmer textuellement l’action et actualiser le récapitulatif | Confirmation immédiate, sans surbrillance animée | Statut accessible et libellé de ligne explicite |
| Changer d’image dans une galerie | Sélection manuelle des images | Changement immédiat sans fondu | Vignettes accessibles, texte alternatif et absence de rotation automatique |
| Valider un formulaire | Afficher le résumé et les erreurs | Affichage immédiat du résumé et focus sur la première erreur | Erreurs textuelles SRC-41/SRC-42/SRC-51 |
| Naviguer vers une fiche ou une demande | Navigation directe par lien | Aucune transition obligatoire | Titre de page, focus et retour explicite |
| Reprendre la discussion sur WhatsApp | Action explicite du client avec aperçu des données | Message texte expliquant l’action et le repli | Ne pas simuler un envoi par une animation |
| Consulter une liste d’administration ou son détail | Navigation directe liste → détail | Navigation immédiate | Titres, libellés et statut de modification accessibles |

## 3. Modèles de mouvement proposés

| Modèle | Valeur potentielle | Repli proposé | Statut |
|---|---|---|---|
| Surbrillance discrète d’une ligne ajoutée | Attirer l’attention après une action | Message texte immédiat, aucune surbrillance | Facultatif, à tester |
| Fondu entre deux images de galerie | Faciliter la perception d’un changement | Changement immédiat de l’image | Facultatif, jamais obligatoire |
| Transition de page | Adoucir un changement de contexte | Navigation immédiate | **Exclue par défaut dans cette proposition** |
| Parallaxe ou mouvement au défilement | Effet décoratif | Suppression complète du mouvement | **Exclu sans valeur démontrée** |
| Vue 3D d’un produit | Montrer une dimension ou une texture si une valeur réelle est démontrée | Photos et informations textuelles | **Optionnelle D-13, non imposée** |

Aucun modèle n’est implémenté. Les durées, accélérations et valeurs visuelles ne sont pas fixées sans test et validation.

## 4. Évaluation de la 3D

### Question à trancher

La 3D apporte-t-elle une valeur réelle que la photographie, le texte ou une galerie ne peuvent pas fournir pour ANBS’ Créart ?

### Critères proposés

| Critère | Preuve nécessaire avant de retenir la 3D |
|---|---|
| Utilité | Un besoin de Vina ou des utilisateurs démontré, pas un effet à la mode |
| Contenus | Des actifs 3D réels, leurs droits et leur association aux créations |
| Compréhension | Une information difficile à transmettre par les photos ou le texte |
| Performance | Des mesures sur appareils et connexions représentatifs |
| Accessibilité | Une alternative textuelle et non animée équivalente |
| Validation | Une autorisation explicite de Vina et du porteur |

**Observation actuelle :** aucune photo produit, aucun actif 3D et aucun besoin utilisateur démontré ne sont disponibles. **Directive D-13 :** la 3D est strictement optionnelle et ne sera réexaminée que si sa valeur et son budget sont démontrés ; transitions sobres et mouvement réduit.

## 5. Spécification du mouvement réduit — documentation seulement

- Détecter la préférence `prefers-reduced-motion: reduce`.
- Supprimer ou remplacer les animations non essentielles par des changements d’état immédiats.
- Conserver toutes les informations, les actions et les confirmations.
- Examiner aussi les animations déclenchées en JavaScript, pas seulement le CSS.
- Ne pas utiliser le mouvement pour simuler l’envoi d’un message WhatsApp ou la réception par Vina.
- Tester les deux réglages `reduce` et `no-preference`, au clavier, au tactile et avec zoom.

Cette section décrit des intentions, pas du code produit.

## 6. Matrice de test proposée, non exécutée

| Test | Réglage ou contexte | Résultat attendu |
|---|---|---|
| MOT-T-01 | `prefers-reduced-motion: reduce` | Aucune animation non essentielle, information et actions inchangées |
| MOT-T-02 | `no-preference` | Tout mouvement facultatif reste discret et ne bloque pas la lecture |
| MOT-T-03 | Navigation clavier | Focus visible et ordre de lecture compréhensible |
| MOT-T-04 | Lecteur d’écran si autorisé | Statuts et erreurs annoncés sans interruption inutile |
| MOT-T-05 | Zoom important et largeur de 320 pixels CSS | Reflow sans perte d’information ou de fonctionnalité |
| MOT-T-06 | Connexion lente | Aucun contenu essentiel masqué par une animation |
| MOT-T-07 | Galerie et panier | Changement d’image et confirmation du panier possibles sans mouvement |

Les tests viendront après spécification et implémentation (D-22), sans environnement fictif séparé présumé ; comptes réels ou appareils/intégrations restent soumis à autorisation explicite.

## 7. Critères d’acceptation et sources

| Critère de phase 4 | Preuve attendue | État actuel |
|---|---|---|
| Informations essentielles indépendantes de l’animation | Matrice du §2 et tests MOT-T-01 à MOT-T-07 | Spécifié, non testé |
| Repli de mouvement réduit | Préférence respectée et information conservée | Spécification proposée |
| 3D optionnelle | Analyse du §4 et nouvelle validation si valeur/budget démontrés | Optionnelle D-13, non implémentée |

Sources : W3C SRC-44 à SRC-48 et MDN SRC-52 ; [registre des sources](../00-pilotage/REGISTRE_SOURCES.md) pour les dates, éditeurs et limites de consultation. Les pages GOV.UK tentées mais inaccessibles ne sont pas utilisées. L’autorisation de phase 4 est tracée par D-10 et SRC-53, sans validation créative.

**Non réalisé :** animation, 3D, test de mouvement, test sur appareil, code, stack complète, POC ou déploiement.
