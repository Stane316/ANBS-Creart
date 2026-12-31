# Registre des questions ouvertes — ANBS’ Créart

**Version :** 2.5 — lancement documentaire du Sprint 01
**Date de mise à jour :** 26 décembre 2026 (UTC) — directive D-52/SRC-108, référence de consolidation proposée
**Source de vérité :** [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md) et directives SRC-95/SRC-97/SRC-98/SRC-99/SRC-100/SRC-101/SRC-102/SRC-103/SRC-104/SRC-105/SRC-106/SRC-107/SRC-108

Les questions historiques sont conservées avec leur statut actualisé après les directives du porteur des 25 décembre 2026 et 26 décembre 2026 (UTC pour D-45/SRC-101).

> **Note stack SRC-97 :** Cloud API est retenu par D-30 ; le click-to-chat D-17 reste l’historique et son repli est encadré par D-42 (Q-607). Supabase + PostgreSQL est retenu par D-27, React + TypeScript + Tailwind CSS/CSS par D-29, Shopify et WordPress sont exclus par D-28, et le benchmark d’hébergement est D-31. Les anciennes réponses ci-dessous sont conservées comme historique lorsqu’elles contredisent ces choix ; à cette date SRC-97, Q-606 à Q-608 étaient ouverts ; la note PARTIE II ci-dessous actualise ces statuts. Aucun code, compte, test ou déploiement n’est autorisé par cette note.
>
> **Rappel de gouvernance :** **une réponse actée ne vaut pas implémentation, test, conformité ou autorisation de production.** D-12/SRC-83 validait les bilans fournis et autorisait la phase 6 documentaire. SRC-95 actait D-13 à D-26 et demandait historiquement l’implémentation directe ; SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire. Les comptes réels, intégrations, exports/restaurations et déploiements restent soumis à autorisation explicite distincte.

> **Note PARTIE I / SRC-96 :** le nouveau prompt imposait alors un arrêt après la Partie I ; SRC-98 a ensuite autorisé la PARTIE II documentaire. Les directives historiques D-22/D-23 ne valent pas autorisation implicite de poursuivre. Les repères CF-01, CF-02, CF-03, CF-04, CF-05, CF-06, CF-07 et CF-08 ci-dessous distinguent contradictions confirmées, divergences et points à vérifier ; ils ne sont pas des décisions à la date SRC-96 ; leurs statuts courants sont actualisés par SRC-98/SRC-99.
> **Note PARTIE II et transition PARTIE III / SRC-98 à SRC-106 :** le porteur a validé la PARTIE I et le bilan, autorisé la PARTIE II documentaire (D-32) et validé les recommandations (D-33). CF-01 est résolu en faveur du panier serveur (D-34), CF-04 en faveur du Bénin, français et franc CFA (D-37). Les cadres CF-02, CF-03, CF-05, CF-06 et CF-07 sont validés (D-35, D-36, D-38, D-39 et D-40). Q-606 valide seulement la méthode de comparaison (D-41) et son fournisseur final reste ouvert ; Q-607 et Q-608 sont encadrés par D-42 et D-43. **D-45/SRC-101 valide G2, G3 et les dates indicatives ; D-46/SRC-102 autorise le prompt 01 pour utilisation en G4 ; D-47/SRC-103 consolide les sprints 02/03 en documentation pour revue ; D-48/SRC-104 valide les bilans fournis. D-49/SRC-105 clôt explicitement la PARTIE II ; D-50/SRC-106 confirme que la PARTIE III porte sur l’audit de l’écosystème et de l’agentique, avec une portée strictement documentaire ; les questions ouvertes ne sont pas résolues par cette transition.** D-12/SRC-83 reste une validation historique distincte. Les points ouverts restent tracés ; aucune implémentation n’est autorisée.

## Questions de cadrage résolues

| ID | Question | Réponse actualisée | Statut |
|---|---|---|---|
| Q-01 | Panier multi-articles au MVP ? | Panier multi-articles persisté côté serveur, confirmé par D-34/SRC-99 ; D-02/D-15 conservés | **Résolue pour le MVP** ; implémentation non réalisée |
| Q-02 | Niveau de référence visuelle requis ? | Récapitulatif stable avec photos/liens possibles ; click-to-chat D-17 historique/repli encadré par D-42, Cloud API retenu D-30, sans envoi automatique présumé | Principe conservé ; page stable, médias et articulation à spécifier |
| Q-03 | Canal de personnalisation ? | Formulaire léger + WhatsApp, avec données utiles et références facultatives | Résolue comme parcours ; champs exacts ouverts |
| Q-04 | Suivi des demandes dans l’administration ? | Liste et détail, avec demande visible et annulable ; statuts distincts à spécifier (D-26) | Résolue comme besoin ; taxonomie ouverte |

## Questions de phase 1

| ID | Question | Criticité | Statut après SRC-95 | Reste à faire / responsable proposé |
|---|---|---|---|---|
| Q-101 | Quelles catégories et quel volume de créations sont prêts à publier ? | Importante | **Partiel** : catalogue mixte acté (D-24), volume et taxonomie à définir pendant le développement | Vina / porteur ; définir catégories et volume sans inventer |
| Q-102 | Les prix sont-ils fixes, variables ou estimés après discussion ? | Critique pour les fiches et le panier | **Partiel** : prix généralement fixes et visibles, suppléments possibles, masquage par Vina (D-25) | Vina ; définir suppléments/tailles/lots et règles d’affichage |
| Q-103 | Quelles variantes existent réellement ? | Critique pour le récapitulatif | **Partiel** : modèle flexible et limité à une utilité réelle | Vina ; définir les variantes utiles par article |
| Q-104 | Les créations sont-elles uniques, reproductibles ou les deux ? | Critique pour la disponibilité | **Partiel** : unique, reproductible et adapté actés (D-24) ; règles et quantité par article à documenter | Vina ; définir règle et quantité par article |
| Q-105 | Quelles règles de réservation, d’indisponibilité et d’annulation ? | Critique pour la commande | **Partiel** : publication/disponibilité/réservation/confirmation séparées ; règles d’annulation à écrire | Vina ; écrire les règles d’annulation |
| Q-106 | Quels délais et quelle capacité de production ? | Importante | **Partiel** : aucun délai promis avant validation de la capacité ; étude humaine pour les personnalisations | Vina ; valider capacité avant toute promesse |
| Q-107 | Quels champs et photos de référence sont nécessaires à la personnalisation ? | Critique pour le formulaire | **Cadre validé D-36/SRC-99** : formulaire minimal, données utiles, références facultatives et sélecteur simple de lots ou aucun choix | Vina ; confirmer les champs exacts, le sélecteur et le consentement/traitement des photos |
| Q-108 | Quels paiements hors ligne et règles d’acompte ? | Importante | **Partiel** : paiement/acompte gérés par Vina sur WhatsApp, hors site ; paiement en ligne exclu en aucun cas (D-14) | Vina ; documenter les règles commerciales |
| Q-109 | Quelles livraison, zones, retraits et retours sont proposés ? | Importante | **Partiel** : gestion manuelle par Vina, aucun module site au MVP | Vina ; documenter les informations pratiques et retours |
| Q-110 | Qui d’autre administrera le site et comment récupérer les accès ? | Importante | **Partiel** : comptes individuels et récupération/révocation documentées exigés (D-26) | Porteur / Vina ; confirmer personnes, propriété et transfert |
| Q-111 | Quelles langues et informations pratiques sont nécessaires ? | Importante | **Périmètre validé D-37/SRC-99** : Bénin, français uniquement et franc CFA | Vina / porteur ; confirmer les informations pratiques restantes, sans multilingue ni multi-devises |
| Q-112 | Quels statuts de demandes sont réellement utiles ? | Secondaire pour le MVP | **Partiel** : demande/réception/confirmation et commandes lancées/en cours/annulées exigés ; ventes validées séparées (D-26) | Vina ; nommer les étiquettes et règles de récapitulatif |
| Q-113 | Quelles photos, quel logo et quels droits sont disponibles ? | Critique pour les contenus | **Ouvert / inventaire requis** : originaux à conserver ; photos et vidéos possibles avec droits/consentements avant publication | Vina / porteur ; inventorier actifs, auteurs, licences et consentements |
| Q-114 | Faut-il transmettre les documents Digital Experience ? | Secondaire | **Résolue pour le périmètre actuel** : mis de côté par D-20 | Porteur ; toute réutilisation ultérieure exige une nouvelle demande explicite |
| Q-115 | Quelles autres tâches d’administration sont fréquentes et prioritaires ? | Importante | **Cadre validé D-39/SRC-99** : MVP limité aux tâches D-05/D-26 ; autres tâches à observer | Vina ; observer et séquencer les évolutions sans mini-CRM implicite |

## Questions de phase 2

| ID | Question | Criticité | Statut après SRC-95 | Reste à faire / responsable proposé |
|---|---|---|---|---|
| Q-201 | Quel numéro et quel compte WhatsApp Business seraient utilisés, et qui en est responsable ? | Critique pour toute intégration | **Partiel** : un numéro a été fourni dans un espace privé, non recopié ici ; compte/responsable/accès à documenter | Vina / porteur ; configurer dans un espace privé uniquement |
| Q-202 | La demande doit-elle être initiée par le client avec click-to-chat/partage natif, ou automatisée avec Cloud API ? | Critique pour le parcours | **Cadre validé D-42/SRC-99** : action explicite, récapitulatif stable, Cloud API D-30 et click-to-chat D-17 comme repli | Spécifier le parcours et les autorisations ; aucune intégration sans autorisation explicite |
| Q-203 | Faut-il transmettre les photos par API ou privilégier une page de récapitulatif stable ? | Critique pour l’exigence visuelle | **Cadre validé D-42/SRC-99** : récapitulatif stable conservé ; Cloud API D-30 et repli D-17 encadrés | Spécifier la page stable, les médias Cloud API et leurs droits ; aucun test réalisé |
| Q-204 | Le panier doit-il rester local ou être persisté côté serveur et retrouvé sur plusieurs appareils ? | Importante pour l’architecture | **Résolue : panier serveur conservé D-34/SRC-99** ; Supabase + PostgreSQL D-27 | Spécifier puis implémenter et tester les autorisations uniquement dans une étape autorisée |
| Q-205 | Comment une demande issue d’un simple clic WhatsApp sera-t-elle enregistrée ou suivie dans l’administration ? | Critique pour D-05 | **Partiel** : demande visible et annulable exigée ; G2 validé pour le dossier (D-45/SRC-101), mais le mécanisme de création serveur avant transmission reste à confirmer/spécifier ; Cloud API D-30 et click-to-chat D-17 articulation encadrée par D-42/Q-607 | Spécifier le mécanisme, puis implémenter/vérifier uniquement après autorisation G5 ; ne pas déduire une réception du clic ou d’une requête |
| Q-206 | Le repli texte + liens est-il acceptable si une page visuelle stable ne peut pas être garantie ? | Critique pour le repli | **Partiel / conditionnel** : repli texte + liens consigné si la page stable est indisponible | Vérifier le rendu et la récupération par Vina ; ne pas promettre une expérience identique |
| Q-207 | Quels consentement, coûts, quotas et règles de conservation sont acceptables pour Cloud API ? | Critique pour l’intégration retenue | **Cadre validé D-42/SRC-99** : Cloud API D-30 avec action explicite et repli D-17 ; conditions encore à documenter | Documenter compte, consentement, coûts, quotas, conservation et autorisations avant toute intégration réelle |
| Q-208 | Quels tests sur appareils, navigateurs ou compte de test sont explicitement autorisés ? | Importante pour la validation | **Ouvert / aucune exécution** : D-22 historique est subordonné à l’arrêt PARTIE I/SRC-96 ; aucun environnement fictif séparé présumé | Autoriser explicitement installation, comptes réels, intégrations Cloud API ou déploiement selon le cas |

## Questions de phase 3

| ID | Question | Criticité | Statut après SRC-95 | Reste à faire / responsable proposé |
|---|---|---|---|---|
| Q-301 | Quels publics prioritaires et quels mots Vina choisit-elle pour décrire ANBS’ Créart ? | Importante pour la plateforme | **Ouvert** : atelier avec Vina requis | Vina ; définir publics et vocabulaire authentique |
| Q-302 | Quelle promesse et quelle différence Vina peut-elle affirmer réellement, sans engagement inventé ? | Critique pour la plateforme | **Partiel** : histoire authentique sans mensonge ni verbiage et CTA clair exigés | Vina ; préciser promesse et différence réelles |
| Q-303 | Quel territoire créatif préfère Vina après comparaison de T1, T2 et T3, et quelle place le violet doit-il avoir ? | Critique pour la direction créative | **Partiel** : T2 préféré (D-19) ; palette finale ouverte | Comparer lavande/autres palettes avec les photos réelles |
| Q-304 | Quels logo, supports, photos et droits sont réellement disponibles ? | Critique pour les contenus | **Ouvert / inventaire requis** : originaux photos et droits/consentements pour vidéos à inventorier | Vina / porteur ; inventorier avant publication |
| Q-305 | Quels usages typographiques sont prioritaires : titres, textes, prix, formulaires ou administration mobile ? | Importante pour le choix typographique | **Ouvert** : lisibilité prioritaire ; choix après rendu, licences et poids | Vina / porteur ; comparer les rendus |
| Q-306 | Faut-il transmettre les documents Digital Experience et quels référentiels sont réellement applicables ? | Secondaire | **Résolue pour le périmètre actuel** : mis de côté par D-20 | Porteur ; réutilisation ultérieure seulement sur demande explicite |
| Q-307 | Quelles photos manquent et quelles prises de vue Vina peut-elle réaliser ? | Critique pour les médias | **Ouvert** : Vina fournira les photos disponibles ; liste non exhaustive et aucun actif présumé | Vina ; inventorier les besoins et prises de vue |

## Questions de phase 4

| ID | Question | Criticité | Statut après SRC-95 | Reste à faire / responsable proposé |
|---|---|---|---|---|
| Q-401 | Le message de validation désigne-t-il un bilan de phase 2, de phase 3 ou un autre bilan, et quelle clôture est validée ? | Critique pour la transition historique | **Réponse partielle** : D-12 valide les bilans fournis ; SRC-95 confirmait la phase 6 documentaire terminée et demandait historiquement l’implémentation directe ; SRC-96 imposait alors l’arrêt, puis SRC-98 a autorisé la PARTIE II documentaire | Ne pas créer rétroactivement un bilan absent ; conserver la trace de l’arrêt PARTIE I historique et les réserves actuelles |
| Q-402 | Quelle direction créative et quels actifs Vina valide-t-elle après la phase 3 ? | Critique pour le choix visuel | **Partiel** : T2 préféré ; palette, typographie et actifs finaux restent à valider | Vina / porteur ; atelier et comparaison avec photos réelles |
| Q-403 | Quels tests utilisateurs, navigateurs, appareils mobiles, accessibilité/WCAG ou intégrations sont explicitement autorisés en phase 4 ? | Importante pour la validation | **Partiel** : tests après spécification/implémentation ; pas d’environnement fictif séparé pour le moment ; actions réelles à autoriser | Définir les tests au moment de l’implémentation, avec autorisation explicite si nécessaire |

## Questions de phase 5

| ID | Question | Criticité | Statut après SRC-95 | Reste à faire / responsable proposé |
|---|---|---|---|---|
| Q-501 | Quelle famille d’architecture correspond à l’autonomie de Vina, aux scénarios et au budget ? | Critique pour le choix technique | **Partiel** : Supabase + PostgreSQL retenu D-27/SRC-97 ; stack frontend D-29, hébergement final Q-606 et budget non validés | Comparer les options sans créer `ARCHITECTURE_CIBLE.md` sans validation humaine explicite |
| Q-502 | Le panier reste-t-il local ou doit-il être retrouvé sur plusieurs appareils et dans l’administration ? | Importante pour les données et la sécurité | **Résolue : persistance serveur confirmée D-34/SRC-99** ; Supabase + PostgreSQL D-27 | Spécifier identifiant, autorisations, confidentialité et synchronisation ; aucune implémentation actuelle |
| Q-503 | Comment une demande issue d’un simple clic WhatsApp entre-t-elle dans la liste et le détail ? | Critique pour D-05 | **Partiel** : demande visible/annulable exigée ; G2 validé pour le dossier (D-45/SRC-101), mais le mécanisme de création serveur avant transmission reste à confirmer/spécifier ; Cloud API D-30 et click-to-chat D-17 articulation encadrée par D-42/Q-607 | Spécifier puis implémenter/vérifier uniquement après autorisation G5 ; aucun statut automatique déduit du clic ou d’une requête |
| Q-504 | Quel budget mensuel, quel plafond de dépense, quelle devise et quels frais locaux/taxes sont acceptables ? | Importante pour l’arbitrage | **Reporté** : aucun plafond mensuel demandé à ce stade | Porteur ; fixer le budget avant choix de fournisseur/production, sans inventer |
| Q-505 | Quelles formalités APDP, quelle base légale, quelles durées de conservation, quels contrats et quels transferts de données faut-il valider ? | Critique avant production | **Ouvert** : analyse applicable avant production ou données réelles ; aucune dispense déduite de SRC-95 | Vina / conseil compétent ; analyse juridique documentée |
| Q-506 | Quels tests d’export, de restauration, de permissions et d’intégration WhatsApp sont explicitement autorisés ? | Importante pour la validation | **Ouvert / aucune exécution** : D-22 historique est subordonné à l’arrêt PARTIE I/SRC-96 | Autoriser explicitement un export, une restauration, des comptes ou des intégrations Cloud API ; aucun test réalisé |

## Questions de phase 6

| ID | Question | Criticité | Statut après SRC-95 | Reste à faire / responsable proposé |
|---|---|---|---|---|
| Q-601 | Quels budgets de poids, quels appareils/réseaux de référence et quels seuils de performance ANBS’ Créart adopte-t-on ? | Importante pour la recette | **Partiel** : Core Web Vitals comme référence ; budgets à fixer après inventaire | Vina / porteur ; fixer budgets et conditions de mesure, sans revendiquer de résultat |
| Q-602 | Quelle cible d’accessibilité retenir : WCAG 2.2 AA, autre niveau ou périmètre, et quelle évaluation complète est attendue ? | Critique pour la recette accessibilité | **Résolue comme cible** : WCAG 2.2 AA pour public et administration, évaluation automatisée et manuelle | Évaluer après implémentation ; aucune conformité revendiquée avant preuves |
| Q-603 | Quels environnements, comptes, appareils, navigateurs et données fictives sont explicitement autorisés pour les tests ? | Critique pour toute exécution | **Ouvert / aucune exécution** : SRC-96 imposait alors l’arrêt après PARTIE I ; la PARTIE II documentaire est autorisée par D-32, mais les tests restent non autorisés et D-22 ne vaut pas autorisation | Autoriser explicitement toute installation, tout compte réel, intégration, test ou déploiement |
| Q-604 | Quels périmètres, fréquences, rétentions, RPO et RTO pour les sauvegardes et restaurations ? | Critique pour l’exploitation | **Partiel** : base et originaux obligatoires ; déclinaisons/manifestes/droits/permissions recommandés ; indicateurs ouverts | Définir périmètre complet, fréquences, rétention, RPO/RTO et test autorisé |
| Q-605 | Quels services d’observabilité, de mesure terrain, de quotas et d’alertes sont acceptables, avec quels coûts et quelles durées de conservation ? | Importante pour l’exploitation | **Partiel** : aucun outil de suivi complexe ; journaux minimaux, alertes de quotas/coûts et runbook simple si nécessaires | Spécifier services, coûts et rétention ; aucune mesure réelle réalisée |

## Réponses partielles et constats techniques conservés

- **Q-102 :** l’information initiale « prix variables ou sur devis » est remplacée pour le MVP par D-25 : prix généralement fixes et visibles, suppléments à définir et masquage possible par Vina.
- **Q-104 :** le catalogue est désormais unique, reproductible **et adapté à un client**, avec une règle et une quantité par article.
- **Q-105 / Q-108 / Q-109 :** le canal de paiement/acompte est WhatsApp géré par Vina, la livraison est manuelle et les règles d’annulation restent à écrire.
- **Q-115 :** les priorités initiales sont catalogue, photos, prix et liste/détail ; les autres tâches seront observées puis séquencées.
- Le click-to-chat préremplit un texte, il ne prouve pas un envoi automatique. Web Share dépend du navigateur, du système et d’une action utilisateur. Cloud API est retenu par D-30, mais reste conditionnel à un compte, des permissions, un consentement, des coûts et des règles de service ; son articulation avec D-17 est encadrée par D-42/Q-607.
- Un numéro WhatsApp a été fourni dans la conversation, mais il n’est recopié dans aucun livrable partagé. Il devra être configuré uniquement dans un espace privé.
- Les trois moodboards PNG sont des références génératives de recherche, pas des photos de création ni des actifs produit validés.
- `ARCHITECTURE_CIBLE.md`, `02-commande/poc/` et `BILAN_PHASE_2.md` restent absents ; ne pas les créer pour masquer une absence ou une validation inexistante.

## Questions stack — SRC-97

Ces questions ne rouvrent pas les choix D-27 à D-31 ; elles portent uniquement sur les détails encore non tranchés pour la spécification de la PARTIE II.

| ID | Question | Statut | Source et reste à faire |
|---|---|---|---|
| Q-606 | Quel fournisseur d’hébergement final retenir : Netlify, Vercel ou Cloudflare ? | **Partiel — méthode validée D-41/SRC-99 ; fournisseur final ouvert** | Comparer compatibilités, quotas, coûts, permissions et propriété des comptes ; nouveau feu vert requis pour le fournisseur final |
| Q-607 | Cloud API remplace-t-il le click-to-chat ou reste-t-il un repli ? Quels consentement, compte, jetons, quotas, coûts, webhooks et autorisations sont requis ? | **Cadre validé D-42/SRC-99 ; configuration ouverte** | Récapitulatif stable et action explicite ; click-to-chat D-17 comme repli, Cloud API D-30 après consentement/configuration ; aucun test réel |
| Q-608 | Tailwind CSS seul, CSS brut ou les deux selon les composants ? | **Règle validée D-43/SRC-99 ; convention à documenter** | Tailwind pour les utilitaires et CSS pour les tokens globaux, accessibilité et adaptations ; aucun code créé |

## Questions de la PARTIE I — SRC-96

Ces repères sont des points de suivi, pas de nouvelles décisions D. Les formulations « à vérifier » doivent être confrontées au texte intégral du nouveau prompt reçu dans la conversation avant toute spécification.

| ID | Point à arbitrer ou à vérifier | Statut | Sources et impact |
|---|---|---|---|
| CF-01 | Panier multi-articles inclus ou absent du lancement ? | **Résolu — panier serveur conservé D-34/SRC-99** | Contradiction SRC-96/D-02/D-15 conservée comme historique ; panier serveur confirmé pour le MVP |
| CF-02 | Comment relier les deux modes d’offre aux règles D-24 unique/reproductible/adapté ? | **Cadre validé D-35/SRC-99** | Deux modes de présentation reliés aux règles D-24 ; correspondances et règles par article à documenter |
| CF-03 | Champs exacts du formulaire et traitement de toute photo de référence ? | **Cadre validé D-36/SRC-99** | Formulaire minimal et références facultatives ; champs exacts, consentement, stockage et traitement photo à spécifier |
| CF-04 | Formulation du marché et conséquences éventuelles sur langue/devise ? | **Résolu pour le périmètre D-37/SRC-99** | Bénin, français uniquement et franc CFA confirmés ; pas de multilingue ou multi-devises |
| CF-05 | Règles et rubriques du suivi financier manuel ? | **Cadre validé D-38/SRC-99** | Suivi manuel léger hors site ; rubriques, calculs, corrections, accès et conservation à écrire avec Vina |
| CF-06 | Tâches d’administration supplémentaires à observer ou séquencer ? | **Cadre validé D-39/SRC-99** | MVP limité aux tâches D-05/D-26 ; autres tâches à observer, sans mini-CRM implicite |
| CF-07 | Un audit d’identité est-il demandé, et quel périmètre ? | **Cadre validé D-40/SRC-99** | Audit limité aux actifs réellement fournis ; D-06 maintenu ; inventaire des originaux et droits à réaliser |
| CF-08 | Confirmation de l’arrêt après Partie I et des conditions d’autorisation de la Partie II ? | **Autorisation tracée D-32/SRC-98 ; G2/G3 validés par D-45/SRC-101** | PARTIE II close par D-49/SRC-105 ; G2/G3 et dates indicatives validés ; prompt 01 autorisé en G4 par D-46/SRC-102 ; sprints 02/03 documentaires consolidés par D-47/SRC-103 ; PARTIE III ouverte pour l’audit de l’écosystème et de l’agentique par D-50/SRC-106, documentation seulement ; G5 non autorisée |

> **Directive de transfert D-51/SRC-107 :** le prompt integral adapté à ANBS’ Créart est prêt pour relecture, non exécuté. Cette directive ne résout aucune question ouverte et ne vaut pas autorisation de développement, de test réel, de compte, d’intégration, d’export/restauration ou de déploiement.

## Actualisation du Sprint 01 — 26 décembre 2026 (UTC)

La demande récente du porteur est consolidée comme **D-52/SRC-108, référence proposée**. Les livrables 01.1 à 01.3 sont préparés pour revue dans `08-partie-ii/sprint-01/`. Cette exécution documentaire ne résout aucune question par anticipation.

| Question ou famille | Statut après préparation du Sprint 01 | Preuve / document | Responsable proposé |
|---|---|---|---|
| Q-101 à Q-106, R-01 à R-06 | Cadres D-24/D-25/D-35 appliqués ; catégories, montants, suppléments, variantes, quantités, annulation et capacité toujours ouverts | `08-partie-ii/sprint-01/01_1_REGLES_METIER.md` et `01_2_CATALOGUE.md` | Vina / porteur |
| Q-107/R-07 et CF-03 | Formulaire minimal et photo facultative documentés ; champs exacts, contact, consentement et traitement photo ouverts | `08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md` | Vina / conseil compétent |
| Q-108/Q-109 et CF-05 | Suivi financier manuel hors site proposé ; rubriques, acomptes, corrections, accès, conservation et informations pratiques ouverts | `08-partie-ii/sprint-01/01_1_REGLES_METIER.md` | Vina / porteur |
| Q-113/Q-304/Q-307 et CF-07 | Manifeste partiel des quatre fichiers présents ; aucun média produit, logo, vidéo, droit ou consentement réel établi | `08-partie-ii/sprint-01/01_2_MANIFESTE_MEDIAS.md` | Vina / porteur |
| Q-205/Q-503 | La recommandation d’enregistrement serveur reste à confirmer/spécifier ; aucun clic ne prouve réception ou confirmation | `01_3_PERSONNALISATION_UX.md` et registre des risques | Vina / porteur |
| Q-401 à Q-403 et Q-601 à Q-605 | Critères UX/accessibilité documentés comme cibles ; aucun test, audit ou mesure réalisé | `01_3_PERSONNALISATION_UX.md` | Vina / porteur |
| Q-606 à Q-608 | Fournisseur final toujours ouvert ; cadres WhatsApp et convention CSS non modifiés | Registre des décisions et documents Sprint 01 | Porteur / Vina |

**Prochaine étape :** la PARTIE II est close par D-49/SRC-105 et la PARTIE III documentaire est ouverte par D-50/SRC-106. D-51/SRC-107 a préparé le transfert documentaire pour relecture. D-52/SRC-108, référence proposée, a lancé le Sprint 01 documentaire : le dossier `08-partie-ii/sprint-01/` est prêt pour revue humaine. Les bilans fournis sont validés par D-48/SRC-104. Les prompts 02/03 ne sont pas générés. Q-606 et les détails métier/techniques restent ouverts. G5 reste non autorisée : aucun code, test, export réel, test de restauration ou déploiement n’est automatiquement autorisé.
