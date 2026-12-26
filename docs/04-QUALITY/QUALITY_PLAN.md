# QUALITY_PLAN — ANBS’ Créart

**Version :** 1.0 — consolidation opérationnelle
**Date :** 26 décembre 2026 (UTC)
**Statut :** cibles et matrice de validation consolidées ; **aucun test exécuté** ; **G5 non autorisée**
**Sources :** [`EXIGENCES_TRANSVERSES.md`](../../Recherche%20documentaire/06-qualite/EXIGENCES_TRANSVERSES.md), [`PLAN_VALIDATION.md`](../../Recherche%20documentaire/06-qualite/PLAN_VALIDATION.md)

> **Limite essentielle.** Toutes les valeurs ci-dessous sont des **cibles
> documentaires proposées**, pas des résultats mesurés sur ANBS’ Créart.
> Aucun test, aucune mesure, aucun audit n’a été réalisé.

## 1. Principes de validation

1. Tester sur une version identifiable et dans un contexte explicitement autorisé.
2. Utiliser des **données fictives** et des actifs dont les droits sont documentés.
3. Ne jamais inscrire de mot de passe, clé secrète, coordonnée réelle ou contenu de demande réelle dans une preuve.
4. Conserver étapes, résultat attendu, résultat obtenu et preuve assainie.
5. Distinguer un résultat de laboratoire d’un résultat terrain, et une conformité documentaire d’un test réel.
6. Ne pas transformer un score Lighthouse ou une revue automatisée en certification de conformité.

## 2. Cibles

### 2.1 Accessibilité

| Élément | Cible | État |
|---|---|---|
| Niveau | **WCAG 2.2 AA** | Cible validée |
| Périmètre | Parcours publics et administration | Cible validée |
| Évaluation | Automatisée **et** manuelle | Non réalisée |
| Conformité | Aucune revendiquée avant preuves | Non évaluée |

### 2.2 Performance

| ID | Exigence | Référence | État |
|---|---|---|---|
| EXQ-PERF-01 | LCP des pages Accueil, Catalogue et Fiche produit | LCP ≤ 2,5 s au 75e percentile, segmenté mobile/desktop | Référence actée, non mesurée |
| EXQ-PERF-02 | Réactivité des interactions du panier, des filtres et du formulaire | INP ≤ 200 ms au 75e percentile | Référence actée, non mesurée |
| EXQ-PERF-03 | Absence de déplacements de mise en page intempestifs | CLS ≤ 0,1 au 75e percentile | Référence actée, non mesurée |
| EXQ-PERF-04 | Combiner mesures de laboratoire et de terrain | Rapport daté + terrain au 75e percentile si service autorisé | Méthode proposée |
| EXQ-PERF-05 | Budgets de poids par type de page | Mesure sur version identifiable, compressée, hors cache | Hypothèses à valider |

### 2.3 Budgets de poids proposés

Points de départ de travail, **pas des standards ni des mesures**.

| Budget | Hypothèse de départ |
|---|---:|
| Transfert initial de Catalogue | ≤ 1,5 Mo compressé, hors cache et hors WhatsApp |
| Transfert initial de Fiche produit | ≤ 2,5 Mo compressé, hors cache |
| Scripts initiaux | ≤ 200 Ko compressés |
| Polices | ≤ 200 Ko au total |
| Image par déclinaison affichée | ≤ 300 Ko |

### 2.4 Autres cibles

| Domaine | Cible | État |
|---|---|---|
| SEO | SEO technique et éditorial de base, sans promesse de classement | Incluse dans les spécifications futures |
| Sécurité | Autorisations côté serveur, médias publics/privés séparés, comptes individuels, aucun secret exposé | Exigences validées, contrôles à implémenter et tester |
| Sauvegardes | Base + originaux ; recommandation d’inclure déclinaisons, manifestes, droits et permissions | Périmètre complet et RPO/RTO à définir |
| Journaux | Journaux minimaux, alertes de quotas/coûts, runbook simple | Choix exact à spécifier |

## 3. Niveaux de test à définir avant exécution

| Niveau | Contenu | Condition |
|---|---|---|
| Unitaire | Règles pures de quantités, variantes, prix et validation | Code et environnement autorisés |
| Intégration | Chaîne administration → donnée → fiche publique → panier/demande | Code et environnement autorisés |
| Bout en bout | Parcours complet du visiteur et de Vina | Données fictives ; autorisation si compte ou intégration réelle |
| Visuel / responsive | Captures et contrôle des états et largeurs | Captures assainies |
| Accessibilité | Clavier, lecteur d’écran, reflow, contrastes, cibles, alternatives | Revue automatisée **et** manuelle |
| Performance | Mesures de laboratoire datées, puis terrain au 75e percentile | Service de mesure autorisé |
| Sécurité / restauration | Cas allow/deny ; restauration complète dans un environnement distinct | Autorisation explicite ; pas de données réelles |

## 4. Environnements

| Environnement | Usage prévu | Données autorisées | Condition préalable |
|---|---|---|---|
| Développement | Vérifications locales ou de composant | Données fictives uniquement | Accès à définir |
| Test / préproduction | Seulement si nécessaire et explicitement autorisé | Jeu fictif versionné, sans données personnelles réelles | Autorisation explicite |
| Terrain / production | Mesure utilisateur seulement après validation | Aucun test intrusif sans autorisation séparée | Décision de mise en production et mesures de protection des données |

> Aucun environnement fictif séparé n’est présumé. Aucun environnement de
> test n’existe actuellement.

## 5. Matrice de tests proposée

### 5.1 Fonctionnel

| Domaine | Scénarios futurs | État |
|---|---|---|
| Catalogue | Affichage des catégories, fiches, prix validés ou masqués, disponibilité, variantes utiles, médias autorisés | Non testé |
| Panier | Ajout multi-articles, variantes, quantités, persistance serveur après rechargement | Non testé |
| Personnalisation | Formulaire minimal, références facultatives, sélecteur simple de lots ou aucun choix | Non testé |
| Demande | Enregistrement serveur avant redirection, absence de statut déduit du clic | Non testé |
| Administration | Gestion catégories/photos, listes/détails, annulation, statuts, ventes validées | Non testé |
| Comptes | Création, récupération, révocation, contrôle d’accès | Non testé |

### 5.2 Visuel et responsive

| Domaine | Scénarios futurs | État |
|---|---|---|
| États | Vide, erreur, chargement, succès, indisponible | Non testé |
| Largeurs | Mobile, tablette, desktop | Non testé |
| Administration mobile | Gestion depuis un téléphone | Non testé |

### 5.3 Accessibilité

| Domaine | Scénarios futurs | État |
|---|---|---|
| Clavier | Navigation complète, focus visible, ordre logique | Non testé |
| Lecteur d’écran | Structure, libellés, annonces d’état | Non testé |
| Contrastes | Textes, composants, états | Non testé |
| Cibles | Dimensionnement et espacement | Non testé |
| Reflow et zoom | 320 px, 400 % | Non testé |
| Alternatives | Textes alternatifs documentés | Non testé |

### 5.4 Performance

| Domaine | Scénarios futurs | État |
|---|---|---|
| Core Web Vitals | LCP, INP, CLS au 75e percentile | Non mesuré |
| Poids des pages | Budgets par type de page | Non mesuré |
| Images | Formats, dimensions, poids, repli | Non mesuré |
| Polices | Poids total téléchargé | Non mesuré |

### 5.5 Sécurité

| Domaine | Scénarios futurs | État |
|---|---|---|
| Autorisations | Cas allow/deny, refus par défaut | Non testé |
| Médias | Séparation public/privé, accès non autorisé refusé | Non testé |
| Secrets | Aucun secret exposé côté client | Non testé |
| Comptes | Récupération, révocation, sessions | Non testé |

### 5.6 Exploitation

| Domaine | Scénarios futurs | État |
|---|---|---|
| Sauvegarde | Base + originaux + manifestes + droits | Non réalisé |
| Restauration | Test dans un environnement distinct autorisé | Non réalisé |
| Journaux | Minimisation et rétention | Non défini |
| Alertes | Quotas et coûts | Non défini |

## 6. Critères de sortie qualité

Aucun critère n’est atteint à ce jour. Ils seront vérifiés lors d’étapes
autorisées.

- Les scénarios fonctionnels critiques passent sur une version identifiable.
- Les parcours publics et d’administration respectent la cible WCAG 2.2 AA, avec preuve automatisée et manuelle.
- Les budgets de poids et de performance sont mesurés et documentés.
- Les contrôles de sécurité allow/deny passent.
- La sauvegarde et la restauration sont éprouvées dans un environnement autorisé.
- Aucun paiement en ligne ni module de livraison automatisée n’est présent.

## 7. Points ouverts qualité

| Référence | Point | Responsable |
|---|---|---|
| Q-208 | Tests sur appareils, navigateurs ou compte de test autorisés | Porteur |
| Q-403 | Tests utilisateurs, navigateurs, accessibilité et intégrations autorisés | Porteur |
| Q-506 | Tests d’export, restauration, permissions et intégration WhatsApp autorisés | Porteur |
| Q-601 | Budgets de performance et conditions de mesure | Vina / porteur |
| Q-603 | Environnements, comptes et données fictives autorisés | Porteur |
| Q-604 | Sauvegardes, rétention, RPO/RTO | Porteur / prestataire |
| Q-605 | Observabilité, alertes, rétention | Porteur / prestataire |

## 8. Sources

- [`EXIGENCES_TRANSVERSES.md`](../../Recherche%20documentaire/06-qualite/EXIGENCES_TRANSVERSES.md) — exigences transverses.
- [`PLAN_VALIDATION.md`](../../Recherche%20documentaire/06-qualite/PLAN_VALIDATION.md) — plan de validation.
- [`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md) — source de vérité.
