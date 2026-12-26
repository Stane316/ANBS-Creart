# Scénarios du panier multi-articles — ANBS’ Créart

**Version :** 0.6 — scénarios actualisés avec SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** scénarios à exécuter après spécification/implémentation ; aucun test fonctionnel, sur appareil ou sur navigateur n’a été réalisé  
**Références :** [SPECIFICATION_PANIER.md](SPECIFICATION_PANIER.md), [ETUDE_WHATSAPP.md](ETUDE_WHATSAPP.md)


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Objet et conventions

Ces scénarios décrivent les résultats attendus, pas des résultats obtenus. Ils couvrent l’ajout, les variantes, les quantités, la suppression, le retour au catalogue, le rafraîchissement, le panier vide, l’indisponibilité et la persistance serveur, avec stockage local seulement en appoint.

Pour la trace pédagogique, les identifiants `CRE-A`, `CRE-B`, `V-A1` et `V-B1` sont **fictifs**. Ils ne décrivent pas de produits réels ANBS’ Créart et ne doivent pas être remplacés par des photos ou des prix supposés.

## 2. Trace pédagogique : deux créations, retour au catalogue puis réouverture

| Étape | Action du client | État attendu | Preuve à observer lors d’un test futur |
|---|---|---|---|
| 1 | Ouvre la création A et choisit la variante V-A1, quantité 1. | Une ligne A est ajoutée avec sa référence visuelle validée ou son emplacement réservé. | Ligne A, variante V-A1, quantité 1 |
| 2 | Ouvre la création B et choisit V-B1, quantité 2. | Deux lignes sont présentes : A et B. | Deux lignes, pas de fusion entre créations |
| 3 | Revient au catalogue sans vider le panier. | La sélection est conservée dans le contexte de navigation. | Panier toujours accessible ; deux lignes |
| 4 | Rouvre le panier. | Les lignes A et B, leurs variantes et leurs quantités sont identiques. | Aucun doublon ; références visuelles toujours associées |
| 5 | Rafraîchit la page. | La sélection serveur est rechargée selon l’identifiant et les autorisations. Si le serveur est indisponible, un avertissement est affiché. | Persistance serveur D-15 ; aucune perte silencieuse |
| 6 | Retire la ligne B. | Seule la ligne A reste ; B ne réapparaît pas au rechargement si la persistance est effective. | Quantité et contenu de A inchangés |
| 7 | Réajoute B avec quantité 2, puis clique explicitement sur « Demander ». | La recommandation technique est à valider en G2 : créer la demande serveur avant redirection ; WhatsApp préremplit un texte sans envoi automatique. | Ni l’ouverture ni le clic ne prouvent une réception ou une commande |
| 8 | Vina consulte la demande dans l’administration. | Si la demande est enregistrée côté serveur, elle retrouve A et B, leurs choix et leurs références. | Liste et détail ; sinon le critère n’est pas satisfait et le mécanisme doit être corrigé ou précisé |
| 9 | Vina confirme la commande et, si nécessaire, communique les modalités ou un devis conditionnel. | La confirmation humaine est distincte d’un échange éventuel et du paiement. | Confirmation humaine tracée, pas déduite du WhatsApp |

**Point critique :** un clic, une requête Cloud API ou un simple click-to-chat ne prouve pas l’enregistrement d’une demande. La recommandation technique est à valider en G2 ; après autorisation explicite, créer la demande côté serveur à la soumission avant transmission, puis vérifier que Vina la voit et peut l’annuler. Le panier reste persisté côté serveur selon D-15 et confirmé par D-34.

## 3. Catalogue des scénarios

| ID | Scénario et étapes | Résultat attendu | Statut du test |
|---|---|---|---|
| SC-P-01 | Ajouter une création disponible avec une variante valide. | Une ligne est créée avec création, variante, quantité et référence visuelle. | À exécuter |
| SC-P-02 | Ajouter une deuxième création différente. | Deux lignes distinctes sont visibles dans un récapitulatif global. | À exécuter |
| SC-P-03 | Ajouter deux variantes de la même création. | Deux lignes restent distinctes ; elles ne sont pas fusionnées incorrectement. | À exécuter |
| SC-P-04 | Quitter vers le catalogue puis rouvrir le panier. | Les deux créations de la trace pédagogique et leurs choix sont conservés dans le contexte prévu. | À exécuter |
| SC-P-05 | Rafraîchir la page après les ajouts. | Restauration depuis le serveur selon l’identifiant/autorisation ; sinon avertissement explicite, jamais de perte silencieuse. | À exécuter après implémentation autorisée |
| SC-P-06 | Ouvrir un panier vide. | Message d’état vide et lien catalogue ; aucun bouton de demande WhatsApp vide. | À exécuter |
| SC-P-07 | Supprimer une des deux lignes. | Seule la ligne choisie est retirée ; l’autre ligne et ses quantités restent intactes. | À exécuter |
| SC-P-08 | Augmenter et diminuer une quantité. | La quantité reste un entier positif ; les bornes validées sont respectées et la mise à jour est visible. | À exécuter ; R-04/R-05 à valider |
| SC-P-09 | Réajouter la même création et la même variante. | Les lignes sont fusionnées selon la règle de fusion proposée dans la spécification, sans doublon ; une autre variante reste séparée. | À exécuter |
| SC-P-10 | Tenter un ajout sans variante obligatoire. | L’ajout est bloqué avec un message accessible ; aucune valeur par défaut n’est inventée. | À exécuter ; R-03 ouverte |
| SC-P-11 | Un article du panier devient indisponible. | La ligne est signalée, non supprimée silencieusement ; les autres lignes sont conservées. | À exécuter ; R-05 ouverte |
| SC-P-12 | Un article devient indisponible entre l’ajout et la demande. | Une nouvelle validation est demandée ; la demande ne peut pas être présentée comme confirmée. | À exécuter |
| SC-P-13 | Afficher un prix fixe, un supplément défini ou un prix masqué par Vina. | Aucun total fictif ; le récapitulatif respecte D-25 et les règles de suppléments validées. | À exécuter ; règles de prix à spécifier |
| SC-P-14 | Bloquer le stockage local ou rendre le serveur indisponible. | Avertissement et état honnête ; le stockage local ne remplace pas la persistance serveur et aucune synchronisation n’est prétendue. | À exécuter après implémentation autorisée |
| SC-P-15 | Persister côté serveur avec le même identifiant de session. | La sélection est retrouvée selon les autorisations ; un autre appareil nécessite le même accès validé. | À exécuter seulement si serveur autorisé |
| SC-P-16 | Persister côté serveur avec un autre identifiant ou sans autorisation. | Aucun accès à la sélection d’un autre client ; erreur ou isolation explicite. | À exécuter seulement si serveur autorisé |
| SC-P-17 | Cliquer sur WhatsApp puis annuler ou ne pas envoyer. | La conversation peut s’ouvrir avec texte prérempli ; si la recommandation est implémentée, une demande serveur existe après la soumission, mais aucun statut de réception ou commande confirmée n’est déduit du clic. | À exécuter |
| SC-P-18 | Partage natif absent, refusé ou annulé. | Le click-to-chat ou le repli texte + liens reste disponible ; le panier n’est pas perdu. | À exécuter |
| SC-P-19 | Ouvrir le récapitulatif avec une URL ou une image inaccessible. | Afficher une erreur et les liens texte/produits ; ne pas annoncer que le média a été reçu. | À exécuter |
| SC-P-20 | Recevoir une réponse Cloud API acceptée sans webhook de livraison. | Le statut technique reste en attente ; ne pas afficher « livré » ou « commande confirmée ». | À exécuter seulement avec compte de test autorisé |
| SC-P-21 | Tenter un message de service hors fenêtre de 24 heures. | Le message libre n’est pas envoyé ; un modèle (template) valide ou une action initiée par le client est requis. | À exécuter seulement avec compte de test autorisé |
| SC-P-22 | Consulter la liste puis le détail d’une demande dans l’administration mobile. | Les deux lignes, variantes, quantités, références visuelles et statuts sont retrouvés ; Vina peut annuler la demande. | À exécuter ; D-05/D-26 |
| SC-P-23 | Naviguer au clavier et avec un lecteur d’écran sur mobile. | Focus, libellés, erreurs et textes alternatifs sont utilisables ; les animations ne sont pas indispensables. | À exécuter |
| SC-P-24 | Double-cliquer sur la demande ou rejouer une requête API. | Aucun doublon silencieux de demande ou de message ; mécanisme d’idempotence à définir si serveur/API. | À exécuter ; proposition |
| SC-P-25 | Soumettre une demande personnalisée avec le formulaire léger et le sélecteur simple de lots existants ou aucun choix. | Les champs minimaux sont renseignés, WhatsApp est ouvert avec un résumé et aucun téléversement automatique de photo n’est promis ; Vina étudie faisabilité, prix et délai. | À exécuter ; champs exacts à spécifier |

## 4. Persistance serveur requise ; stockage local seulement en appoint

| Situation | Stockage local en appoint | Panier serveur requis (D-15) |
|---|---|---|
| Retour au catalogue dans le même onglet | Le stockage local peut servir d’appoint, sans remplacer D-15. | Doit être rechargé depuis le serveur selon l’identifiant et les autorisations. |
| Rafraîchissement | Le stockage local peut restaurer un appoint sur la même origine, sans suffire au MVP. | Le serveur doit fournir la même sélection et détecter les conflits. |
| Fermeture du navigateur | Le stockage local peut survivre, mais ne répond pas seul à la persistance serveur. | Le serveur conserve la sélection selon sa politique. |
| Autre appareil | Non garanti par le stockage local. | Possible avec le même compte/session et des autorisations ; à spécifier, non présumé. |
| Navigation privée ou stockage local bloqué | Perte ou effacement possible de l’appoint local ; avertir l’utilisateur sans prétendre à la persistance serveur. | Le serveur peut persister ; le client doit pouvoir initier une nouvelle session sans promesse de récupération. |
| Administration | Un panier local seul ne crée pas automatiquement une demande administrable et ne répond pas à D-15. | La demande doit être visible et annulable pour Vina ; la création serveur avant transmission reste une recommandation technique à valider en G2, puis à implémenter/tester après autorisation explicite. |

Sources de comportement : SRC-18 à SRC-20. La persistance serveur est actée par D-15 et confirmée par D-34 ; Supabase + PostgreSQL est retenu D-27/SRC-97, sans architecture implémentée.

## 5. Scénarios de transmission WhatsApp à relier au panier

| ID | Événement | Résultat attendu |
|---|---|---|
| SC-W-01 | Le client clique sur « Demander via WhatsApp ». | Ouverture/préremplissage seulement ; le client relit et envoie. |
| SC-W-02 | Le client partage via le système. | La destination est choisie par lui ; WhatsApp n’est pas garanti. |
| SC-W-03 | Le client partage des fichiers. | `canShare()` peut valider les données, mais la réception par WhatsApp/Vina reste à prouver. |
| SC-W-04 | La page de récapitulatif est partagée. | Le lien stable est transmis ; ses images ne sont pas jointes automatiquement. |
| SC-W-05 | Cloud API accepte une requête. | Ne pas conclure à la livraison ; attendre les webhooks de statut. |
| SC-W-06 | La fenêtre de 24 heures est close. | Pas de message de service libre ; template valide ou initiation par le client. |
| SC-W-07 | Vina reçoit et examine la demande. | Elle peut confirmer une commande ou, si nécessaire, communiquer un devis conditionnel ; le paiement reste distinct. |

Les classifications détaillées et les sources sont dans [ETUDE_WHATSAPP.md](ETUDE_WHATSAPP.md).

## 6. Protocole de test proposé

1. **Préparer des données fictives** : deux créations, deux variantes, quantités 1 et 2, aucun prix réel inventé, sans créer d’environnement fictif séparé présumé.
2. **Exécuter la trace du §2** dans le mode de persistance choisi, puis répéter avec stockage bloqué.
3. **Tester les erreurs** : variante absente, article indisponible, suppression, panier vide, partage annulé, média inaccessible.
4. **Tester les canaux** uniquement avec autorisation : click-to-chat, partage natif et, séparément, compte Cloud API de test.
5. **Consigner les preuves** : date, OS, navigateur/application, version, résultat, captures assainies, réponse API et webhooks éventuels.
6. **Faire valider les résultats par Vina**, notamment le repli visuel et la récupération des demandes dans son administration.

Aucun secret, numéro réel ou donnée personnelle ne doit être inscrit dans les fichiers de test.

## 7. Critères de clôture de la phase 2

> **Note de consolidation SRC-95/SRC-96/SRC-97 historique et transition PARTIE II :** la phase 6 documentaire est terminée. D-22/SRC-95 demandait historiquement l’implémentation directe ; SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-97 retenait Cloud API D-30 avec click-to-chat D-17 en historique/repli ; SRC-98 autorise ensuite la PARTIE II documentaire et D-42 encadre ce repli. Cela ne coche aucun test, ne crée pas rétroactivement `BILAN_PHASE_2.md` et ne vaut pas autorisation d’implémentation, de comptes réels ou d’intégrations.

- [ ] Les scénarios SC-P-01 à SC-P-25 ont un résultat observable ou sont explicitement reportés avec responsable.
- [ ] La persistance serveur est implémentée et testée selon les autorisations ; le stockage local n’est pas présenté comme suffisant.
- [ ] Les deux créations de la trace sont retrouvées après retour au catalogue et réouverture.
- [ ] Aucun média n’est déclaré joignable sans preuve.
- [ ] Demande, échanges humains éventuels, confirmation et paiement sont distingués dans les écrans et les tests.
- [ ] Le récapitulatif stable et Cloud API D-30 sont vérifiés après autorisation ; click-to-chat D-17 et le repli texte + liens sont testés selon le cadre D-42/Q-607 et après autorisation explicite.
- [ ] Les résultats des tests futurs sont consignés sans créer rétroactivement un bilan absent.

**État actuel :** aucune case de test n’est cochée. La PARTIE II documentaire est autorisée par D-32/SRC-98, mais la phase 2 n’est pas formellement clôturée, les spécifications/backlog/roadmap restent à faire valider et les tests ne sont pas exécutés.
