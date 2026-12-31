# Vague 5 — Navigation, SEO et performance

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **NON DÉMARRÉE**
**Chantiers :** C-12, C-13, C-14, C-14b

---

## 1. Objectifs

Rendre le site **navigable par URL, indexable et rapide**, sans dénaturer le
socle visuel.

---

## 2. Périmètre

| Chantier | Contenu |
|---|---|
| **C-12** | Navigation et URL propres |
| **C-13** | SEO de base |
| **C-14** | Optimisation des images |
| **C-14b** | Contrôle responsive |

---

## 3. État actuel

| Élément | Constat |
|---|---|
| Navigation | **Hash routing** — `#/catalogue`, `#/produit/{id}` |
| Routeur | Aucun |
| Indexation | **Nulle** |
| Métadonnées | Une seule paire, globale |
| `robots.txt` / `sitemap.xml` | Absents |
| Images | 8,6 Mo, aucun WebP/AVIF |

---

## 4. Fichiers concernés

| Fichier | Action |
|---|---|
| `src/App.tsx` | Intégration du routeur |
| `src/context/StoreContext.tsx` | Retrait de la navigation |
| `index.html` | Métadonnées de base |
| `public/robots.txt` | Création |
| `public/sitemap.xml` | Création |
| `src/assets/` et `public/assets/` | Optimisation des images |

---

## 5. Dépendances

| Dépendance | Nature |
|---|---|
| Vague 3 | Forte — slugs et identifiants |
| Vague 4 | Moyenne — les pages admin dépendent de l’authentification |

---

## 6. Travaux prévus

### C-12 — Navigation

- [ ] Intégrer React Router
- [ ] Définir les routes définitives
- [ ] Gérer la page 404
- [ ] Vérifier le rechargement direct
- [ ] Vérifier le bouton retour
- [ ] Configurer le fallback de l’hébergement

### C-13 — SEO

- [ ] Métadonnées par page
- [ ] Balises canonical
- [ ] Open Graph par page
- [ ] `robots.txt` — exclure `/admin`
- [ ] `sitemap.xml`
- [ ] Hiérarchie des titres

### C-14 — Images

- [ ] Inventaire complet
- [ ] Conversion WebP/AVIF
- [ ] Variantes responsive
- [ ] `loading="lazy"` sur images non prioritaires
- [ ] Dimensions explicites
- [ ] **Préserver la qualité photographique**

### C-14b — Responsive

- [ ] Contrôler 5 largeurs
- [ ] Examiner les composants React Bits et 21st.dev
- [ ] Vérifier débordements, lisibilité, interactions tactiles

---

## 7. Largeurs à contrôler

| Appareil | Largeur indicative |
|---|---|
| Téléphone | 360 px |
| Téléphone grand | 430 px |
| Tablette | 768 px |
| Ordinateur portable | 1280 px |
| Écran de bureau | 1920 px |

**Écrans atypiques** : vérifier également au-delà de 1920 px et en dessous de 360 px.

---

## 8. Critères d’acceptation

| # | Critère | Vérification |
|---|---|---|
| 1 | Routes propres, sans hash | URLs |
| 2 | Page 404 | Test |
| 3 | Rechargement direct | Test |
| 4 | Bouton retour | Test |
| 5 | Métadonnées par page | Balises |
| 6 | `robots.txt` | Fichier |
| 7 | `sitemap.xml` | Fichier |
| 8 | `/admin` exclu | `robots.txt` |
| 9 | Images WebP/AVIF | Inventaire |
| 10 | `loading="lazy"` | Code |
| 11 | Dimensions explicites | Code |
| 12 | **Qualité photographique préservée** | **Revue humaine** |
| 13 | Responsive sur 5 largeurs | **Revue humaine** |

---

## 9. Tests

| Test | Méthode | Automatisable ici |
|---|---|---|
| Navigation | Revue humaine | **Non** |
| Métadonnées | Lecture du code | Partiellement |
| Images | Inventaire | Oui |
| Responsive | Revue humaine | **Non** |

**Aucun navigateur n’est disponible.** Les contrôles visuels et responsive
doivent être faits par un humain.

---

## 10. Risques

| Risque | Gravité | Parade |
|---|---|---|
| Régression visuelle | **Élevé** | Revue humaine systématique |
| Perte de qualité photographique | Élevé | Comparaison avant/après |
| Routes incompatibles avec l’hébergement | Moyen | Configurer le fallback |
| Composants tiers non responsives | Moyen | Examiner avant de modifier |

---

## 11. Règle de préservation

**Ne pas remplacer les composants simplement pour des préférences
personnelles.** Un composant tiers n’est modifié que si un problème réel est
observé.

---

## 12. Résultats

*À compléter après exécution.*

---

## 13. Statut de validation

| Élément | État |
|---|---|
| Plan | À produire |
| Exécution | Non démarrée |
| Passage à la vague 6 | Non autorisé |
