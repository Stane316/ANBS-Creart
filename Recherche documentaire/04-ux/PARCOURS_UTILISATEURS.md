# Parcours utilisateurs — ANBS’ Créart

**Version :** 0.7 — Sprint 01 documentaire à relire
**Date :** 26 décembre 2026 (UTC)
**Phase :** 4 — architecture de l’information et UX ; actualisation Sprint 01
**Statut :** scénarios actualisés avec SRC-95 ; Sprint 01 documentaire préparé pour revue ; tests après spécification/implémentation, aucun test réalisé
**Objectif :** relier les parcours critiques de bout en bout sans présumer la technologie
**Livrable Sprint 01 :** [01_3_PERSONNALISATION_UX.md](../08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md)

> **Limite.** Les profils et parcours sont à confronter à Vina. Les principes panier serveur (D-15/D-34), récapitulatif stable et repli click-to-chat (D-42), formulaire minimal et administration sont actés ; les règles de prix, disponibilité, champs et statuts restent à spécifier. Aucun test utilisateur ou test sur appareil n’a été réalisé.


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Profils et points de départ

| Profil | Besoin de travail | Statut de la connaissance |
|---|---|---|
| Visiteur | Comprendre la marque et trouver une création | Profil déduit du blueprint, à valider |
| Client intéressé par une création disponible | Examiner la pièce, ses choix et ses prix avant de demander | Besoin déduit du cadrage, règles commerciales partielles |
| Client souhaitant une personnalisation | Décrire son besoin et obtenir une étude humaine | Parcours hybride validé par D-04, champs ouverts Q-107/R-07 |
| Vina | Gérer catégories, photos et prix, consulter et annuler les demandes depuis son téléphone | Priorités catalogue/photos/prix et liste/détail actées ; comptes individuels et statuts à spécifier (D-26) |

## 2. Parcours UX-P-01 — Découvrir une création et initier une demande

**Résultat attendu :** le visiteur comprend quelle création il sélectionne et ce qui sera transmis à Vina avant de quitter la fiche ou le panier.

1. Sur l’accueil, le visiteur choisit **Catalogue** ; il ne doit pas être obligé de regarder une animation.
2. Il parcourt les catégories réellement disponibles ou utilise un filtre si des données existent.
3. Il ouvre une carte pour lire la fiche : photos validées, description, prix généralement fixe ou masqué selon D-25, variantes et disponibilité lorsqu’elles sont connues.
4. Si une variante est obligatoire, il la choisit avant l’ajout ; aucune variante par défaut n’est inventée.
5. Il ajoute la ligne au récapitulatif avec une confirmation textuelle accessible.
6. Il ouvre le panier et vérifie les articles, variantes, quantités et statuts de prix.
7. Il consulte l’aperçu de la demande : créations, choix, quantités, prix/suppléments selon les règles validées, références visuelles disponibles et informations de personnalisation éventuellement ajoutées.
8. Il déclenche explicitement la demande. La recommandation technique est à valider en G2 : créer la demande côté serveur avant redirection ; l’ouverture de WhatsApp ne prouve ni réception ni confirmation.
9. Le scénario prévoit ensuite que Vina examine la demande et confirme humainement disponibilité, prix, délai et modalités selon les règles validées.

**Dépendance visuelle :** D-03/D-17 actent le click-to-chat avec texte prérempli et récapitulatif stable avec photos/liens possibles, sans envoi automatique. Une URL ne joint pas automatiquement les images à WhatsApp.

## 3. Parcours UX-P-02 — Retour au catalogue et réouverture du panier

**Résultat attendu :** la sélection reste compréhensible après un retour au catalogue grâce à la persistance serveur (D-15).

1. Le client ajoute deux créations ou deux variantes distinctes.
2. Il revient au catalogue pour poursuivre sa visite.
3. Il rouvre le panier et vérifie que les deux lignes, leurs choix et leurs quantités sont présents dans le contexte de navigation prévu.
4. Si le serveur est indisponible, l’interface avertit l’utilisateur et ne prétend pas que la sélection est persistante.
5. Le client peut modifier ou retirer une ligne sans affecter les autres.

**Statut :** persistance serveur selon D-15, panier serveur confirmé par D-34 ; Supabase + PostgreSQL retenu D-27/SRC-97 et Cloud API D-30 avec repli click-to-chat encadré D-42/Q-607. Comportement à tester après implémentation autorisée ; architecture non implémentée.

## 4. Parcours UX-P-03 — Demander une création personnalisée

**Résultat attendu :** le client fournit seulement les informations utiles, vérifie ce qui sera transmis et poursuit la discussion avec Vina.

1. Le client ouvre **Personnalisation** depuis l’accueil ou une fiche.
2. Il lit une introduction expliquant qu’il s’agit d’une demande à étudier, pas d’une commande confirmée.
3. Il remplit le formulaire léger proposé dans [Personnalisation](PERSONNALISATION.md), avec des libellés, instructions et erreurs accessibles.
4. Il vérifie un récapitulatif de ses réponses et, s’il le souhaite, choisit un lot existant proche ou aucun lot avant de poursuivre.
5. Il active explicitement la reprise sur WhatsApp ou utilise un repli validé si le canal est indisponible.
6. Le scénario prévoit que Vina étudie la faisabilité, le prix et le délai avant toute confirmation.

**Limite :** le formulaire reste minimal avec références facultatives et sélecteur simple de lots existants ou aucun choix. Les champs exacts sont Q-107/R-07 ; aucun téléversement ou envoi automatique d’image n’est promis.

## 5. Parcours UX-P-04 — Administration mobile par Vina

**Résultat attendu :** Vina retrouve rapidement le catalogue, les photos et le détail d’une demande sur petit écran.

1. Vina accède à l’espace privé avec un compte individuel et une récupération documentée ; Supabase Auth est retenu avec Supabase + PostgreSQL D-27/SRC-97, sans configuration testée.
2. Elle gère les catégories, la liste des créations, les photos et les prix, priorités administratives consolidées.
3. Elle ouvre le détail d’une création pour modifier les informations selon les règles validées.
4. Elle consulte la liste des demandes, puis le détail : articles, variantes, quantités et références visuelles disponibles.
5. Elle vérifie que la demande enregistrée côté serveur apparaît dans la liste et peut être annulée ; la création avant redirection reste à valider en G2 puis à implémenter/vérifier après autorisation explicite (Q-205).
6. Elle vérifie le rendu public après une modification sur un vrai téléphone si les tests sont autorisés (Q-403).

**Limite :** les étiquettes exactes des statuts et les autres tâches restent Q-112/Q-115 ; les ventes validées sont séparées des demandes.

## 6. États d’erreur et replis proposés

| Situation | Comportement proposé | Ce qu’il ne faut pas prétendre |
|---|---|---|
| Panier vide | Afficher un message et un lien vers le catalogue ; masquer l’action de demande vide | Ne pas proposer une demande sans article |
| Article devenu indisponible | Expliquer l’indisponibilité et préserver les autres lignes | Ne pas supprimer silencieusement ou promettre une réservation |
| Serveur indisponible | Avertir et distinguer l’état en mémoire d’une sélection persistée côté serveur | Ne pas affirmer une conservation après fermeture |
| Partage annulé ou WhatsApp indisponible | Rester sur une page compréhensible et proposer un repli validé | Ne pas affirmer que le message a été envoyé ou reçu |
| Erreur de formulaire | Afficher un résumé textuel et des erreurs en ligne, conserver les saisies et placer le focus sur la première erreur | Ne pas se contenter d’une couleur ou de recharger le formulaire sans message |
| Photo absente ou droits incertains | Afficher un emplacement honnête ou un lien vers la fiche si disponible | Ne pas utiliser un moodboard génératif comme photo produit |
| Erreur dans l’administration | Préserver les données et proposer une action de récupération proportionnée | Ne pas exposer de secret ou de donnée personnelle dans les messages |

Le repli **texte + liens vers les fiches** reste conditionnel si la page stable est indisponible (Q-206) ; il sera vérifié avec Vina lors de l’implémentation.

## 7. Exercice pédagogique — vérifier ce qui sera envoyé

Avant de quitter une fiche ou le panier, le visiteur doit pouvoir répondre par écrit aux questions suivantes :

- Quelles créations et quelles variantes sont sélectionnées ?
- Quelles quantités sont demandées ?
- Quel prix ou supplément est connu et quand une confirmation humaine est-elle nécessaire ?
- Quelles références visuelles seront consultables dans le récapitulatif stable D-17 ?
- Quelles informations de personnalisation seront transmises ?
- Quelle action le client doit-il effectuer lui-même ?
- Que signifie une demande, et que ne signifie-t-elle pas ?

**Test proposé, non exécuté :** faire relire cet aperçu à Vina ou à un utilisateur représentatif, puis vérifier qu’il peut expliquer la différence entre demande, échange WhatsApp, confirmation humaine, éventuel échange de modalités et paiement hors site.

## 8. Critères d’acceptation et sources

| Critère | Preuve attendue | État |
|---|---|---|
| Parcours disponible relié de bout en bout | UX-P-01 avec aperçu avant action | Spécifié, non testé |
| Panier multi-articles et retour catalogue | UX-P-02 avec deux lignes | Spécifié, non testé |
| Personnalisation hybride | UX-P-03 et [Personnalisation](PERSONNALISATION.md) | Spécifié, champs ouverts |
| Administration liste/détail | UX-P-04 et [Administration mobile](ADMINISTRATION_MOBILE.md) | Spécifié, tests à autoriser |
| États erreur et repli | Matrice du §6 | Spécifié, non exécuté |

Sources principales : décisions D-02 à D-05 et D-10, phase 2 [Spécification du panier](../02-commande/SPECIFICATION_PANIER.md) et [Étude WhatsApp](../02-commande/ETUDE_WHATSAPP.md), phase 3 [Stratégie médias](../03-marque/STRATEGIE_MEDIAS.md), W3C WCAG 2.2 SRC-40 à SRC-52. Les liens et les limites de consultation sont dans [Registre des sources](../00-pilotage/REGISTRE_SOURCES.md). L’autorisation de phase 4 est tracée par SRC-53, sans validation des phases précédentes.

**Non réalisé :** tests utilisateurs, tests sur téléphone, tests WhatsApp, développement, choix de stack complète ou déploiement.
