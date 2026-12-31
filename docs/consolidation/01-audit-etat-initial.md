# Vérification de cohérence — bilan contre dépôt

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit vérifié :** `ac9a6e0`
**Méthode :** chaque chiffre du bilan a été recalculé directement dans le dépôt

---

## 1. Résultat

**Le bilan est cohérent avec l’état réel du dépôt.** Aucun écart significatif
n’a été trouvé.

| # | Affirmation du bilan | Vérification | Résultat |
|---|---|---|---|
| 1 | `.aistudio/` : 118 fichiers, 15 Mo | `git ls-files .aistudio \| wc -l` ; `du -sh` | **118 fichiers, 15 Mo** ✅ |
| 2 | `public/assets/aistudio/` : 22 fichiers | `git ls-files public/assets/aistudio \| wc -l` | **22 fichiers** ✅ |
| 3 | `src/assets/images/` : 6 fichiers, 4,7 Mo | `git ls-files` ; `du -sh` | **6 fichiers, 4,7 Mo** ✅ |
| 4 | Ces 6 images ne sont jamais utilisées | `grep -rl "assets/images" src/` | **0 référence** ✅ |
| 5 | 3 fichiers de test, 14 tests | `ls src/utils/*.test.ts` ; comptage | **3 fichiers, 14 tests** ✅ |
| 6 | Aucun script `test` dans `package.json` | `grep '"test"' package.json` | **0 occurrence** ✅ |
| 7 | `bun.lock` présent, `package-lock.json` absent | `ls` | **Confirmé** ✅ |
| 8 | 47 fichiers dans `src/` | `git ls-files src/ \| wc -l` | **47** ✅ |
| 9 | 3 dépendances inutilisées | Recherche d’imports | **Confirmé** (voir §2) |
| 10 | Navigation par hash | Lecture de `StoreContext.tsx` | **Confirmé** (voir §3) |

---

## 2. Dépendances inutilisées — vérification détaillée

| Dépendance | Imports dans `src/` | Verdict |
|---|---|---|
| `@google/genai` | **0** | **Inutilisée** |
| `express` | **0** | **Inutilisée** |
| `dotenv` | **0** | **Inutilisée** |
| `motion` | 8 fichiers | Utilisée |
| `lucide-react` | 22 fichiers | Utilisée |

**Précision sur `express`** : trois occurrences textuelles existent, mais ce
sont des faux positifs — le mot « expressives » dans des textes
(`NarrativeShowcase.tsx`, `seed.ts`, `AtelierPage.tsx`). Aucun import.

---

## 3. Navigation — précision apportée au bilan

Le bilan initial affirmait « aucune URL ». **C’était inexact** et a été
corrigé dans [`NEW_FRONTEND_AUDIT.md`](../03-TECHNICAL/NEW_FRONTEND_AUDIT.md)
§5.2.

| Fonction | Rôle |
|---|---|
| `parseCurrentRoute()` | Lit `window.location.pathname` et `window.location.hash` |
| `serializeRoute()` | Écrit la route dans le hash |

**Il existe donc des URL**, mais en **hash routing** : `#/catalogue`,
`#/produit/{id}`, `#/sur-mesure`, `#/atelier`, et `/admin` en chemin réel.

| Capacité | État |
|---|---|
| Partage de lien | Fonctionne |
| Bouton retour | Fonctionne |
| Rechargement direct | Fonctionne |
| **Indexation** | **Nulle** — les moteurs ignorent le contenu après `#` |

---

## 4. Écarts mineurs relevés

| Élément | Bilan | Réel | Impact |
|---|---|---|---|
| Taille du dépôt | 307 fichiers | **310 fichiers** | Négligeable — 3 documents d’audit créés depuis |
| Taille de `src/assets/images/` | ~800 Ko par image | 704 à 895 Ko | Cohérent |

---

## 5. Éléments non vérifiables dans cet environnement

| Élément | Raison |
|---|---|
| Rendu visuel | Aucun navigateur |
| Performances réelles | Non mesurables |
| Accessibilité | Non testable |
| Qualité photographique | Pas de capacité de vision |
| Licences exactes de Corbel | Source non consultable |

---

## 6. Conclusion

**Le bilan est exploitable en l’état.** Les chiffres sont exacts, les
constats sont fondés, et une seule formulation a dû être corrigée
(la navigation).

**Conséquence pour le programme :** les six vagues peuvent être lancées sur
la base de ce bilan, sans ré-audit préalable.
