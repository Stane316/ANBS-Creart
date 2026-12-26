import assert from 'node:assert/strict'
import { readFileSync, readdirSync, statSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

/**
 * Tests des design tokens — P2-B18 / P2-B10.
 *
 * Ces tests lisent le fichier CSS réel : ils vérifient des valeurs
 * livrées, pas des intentions. Un token qui disparaît ou un couple de
 * couleurs qui perd son contraste fait échouer le test.
 */

// `import.meta.url` pointe vers tests/tokens.test.ts : un niveau
// remonte à la racine du dépôt.
const RACINE = join(dirname(fileURLToPath(import.meta.url)), '..')
const FEUILLE_STYLES = join(RACINE, 'src/styles/index.css')
const css = readFileSync(FEUILLE_STYLES, 'utf8')

/** Extrait le bloc `:root { … }` en respectant l'imbrication des accolades. */
function blocRoot(source: string): string {
  const debut = source.indexOf(':root {')
  assert.notEqual(debut, -1, 'Le bloc :root est introuvable.')

  let profondeur = 0
  let index = source.indexOf('{', debut)

  for (; index < source.length; index += 1) {
    if (source[index] === '{') profondeur += 1
    if (source[index] === '}') {
      profondeur -= 1
      if (profondeur === 0) break
    }
  }

  return source.slice(debut, index + 1)
}

const ROOT = blocRoot(css)
const HORS_ROOT = css.replace(ROOT, '')

/** Valeur d'un token `--creart-*`. */
function token(nom: string): string {
  const correspondance = new RegExp(`--creart-${nom}:\\s*([^;]+);`).exec(ROOT)
  assert.ok(correspondance, `Le token --creart-${nom} est introuvable.`)
  return correspondance[1].trim()
}

function hexVersRgb(hex: string): [number, number, number] {
  const valeur = hex.replace('#', '')
  assert.equal(valeur.length, 6, `Couleur hexadécimale attendue, reçu : ${hex}`)

  return [
    parseInt(valeur.slice(0, 2), 16),
    parseInt(valeur.slice(2, 4), 16),
    parseInt(valeur.slice(4, 6), 16),
  ]
}

function luminance([r, g, b]: [number, number, number]): number {
  const canal = (valeur: number) => {
    const s = valeur / 255
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
  }

  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)
}

/** Rapport de contraste WCAG entre deux couleurs. */
function contraste(premiere: string, seconde: string): number {
  const a = luminance(hexVersRgb(premiere))
  const b = luminance(hexVersRgb(seconde))
  const [clair, sombre] = a > b ? [a, b] : [b, a]

  return (clair + 0.05) / (sombre + 0.05)
}

/** Liste récursive des fichiers `.tsx` d'un dossier, en chemins relatifs. */
function fichiersTsx(dossier: string): string[] {
  const resultat: string[] = []

  for (const entree of readdirSync(join(RACINE, dossier))) {
    const chemin = join(dossier, entree)

    if (statSync(join(RACINE, chemin)).isDirectory()) {
      resultat.push(...fichiersTsx(chemin))
    } else if (entree.endsWith('.tsx')) {
      resultat.push(chemin)
    }
  }

  return resultat
}

test('les tokens de couleur obligatoires sont définis', () => {
  const obligatoires = [
    'paper',
    'surface',
    'surface-muted',
    'ink',
    'ink-muted',
    'line',
    'thread',
    'focus',
    'success',
    'warning',
    'error',
    'info',
  ]

  for (const nom of obligatoires) {
    assert.match(token(nom), /^#[0-9a-f]{6}$/i, `Le token ${nom} n'est pas une couleur hexadécimale.`)
  }
})

test('les tokens typographiques couvrent l’échelle annoncée', () => {
  const tailles = [
    'display',
    'heading-xl',
    'heading-l',
    'heading-m',
    'heading-s',
    'body-l',
    'body-m',
    'body-s',
    'caption',
    'label',
    'micro',
  ]

  for (const taille of tailles) {
    assert.ok(token(`text-${taille}`).length > 0, `Taille manquante : ${taille}`)
    assert.ok(token(`leading-${taille}`).length > 0, `Interligne manquant : ${taille}`)
  }
})

test('le texte courant respecte le contraste AA (4,5:1)', () => {
  const paires: Array<[string, string, string]> = [
    ['texte principal sur fond de page', 'ink', 'paper'],
    ['texte secondaire sur fond de page', 'ink-muted', 'paper'],
    ['accent lisible sur fond de page', 'thread-strong', 'paper'],
    ['texte principal sur surface', 'ink', 'surface'],
    ['texte secondaire sur surface', 'ink-muted', 'surface'],
    ['texte secondaire sur surface discrète', 'ink-muted', 'surface-muted'],
  ]

  for (const [libelle, avant, arriere] of paires) {
    const ratio = contraste(token(avant), token(arriere))
    assert.ok(
      ratio >= 4.5,
      `${libelle} : contraste ${ratio.toFixed(2)}:1, inférieur au minimum AA de 4,5:1.`,
    )
  }
})

test('les couleurs sémantiques respectent le contraste AA sur leur surface', () => {
  const paires: Array<[string, string, string]> = [
    ['succès', 'success', 'success-surface'],
    ['avertissement', 'warning', 'warning-surface'],
    ['erreur', 'error', 'error-surface'],
    ['information', 'info', 'info-surface'],
    ['accent de marque', 'thread-strong', 'thread-soft'],
  ]

  for (const [libelle, avant, arriere] of paires) {
    const ratio = contraste(token(avant), token(arriere))
    assert.ok(
      ratio >= 4.5,
      `${libelle} : contraste ${ratio.toFixed(2)}:1, inférieur au minimum AA de 4,5:1.`,
    )
  }
})

test('les boutons pleins respectent le contraste AA', () => {
  const paires: Array<[string, string, string]> = [
    ['bouton principal', 'paper', 'ink'],
    ['bouton principal au survol', 'paper', 'ink-hover'],
    ['bouton de danger', 'paper', 'error'],
    ['bouton de danger au survol', 'paper', 'error-hover'],
  ]

  for (const [libelle, avant, arriere] of paires) {
    const ratio = contraste(token(avant), token(arriere))
    assert.ok(
      ratio >= 4.5,
      `${libelle} : contraste ${ratio.toFixed(2)}:1, inférieur au minimum AA de 4,5:1.`,
    )
  }
})

test('l’anneau de focus respecte le contraste non textuel (3:1)', () => {
  const ratioSurPage = contraste(token('focus'), token('paper'))
  const ratioSurSurface = contraste(token('focus'), token('surface'))

  assert.ok(
    ratioSurPage >= 3,
    `Focus sur fond de page : ${ratioSurPage.toFixed(2)}:1, inférieur à 3:1.`,
  )
  assert.ok(
    ratioSurSurface >= 3,
    `Focus sur surface : ${ratioSurSurface.toFixed(2)}:1, inférieur à 3:1.`,
  )
})

test('le texte discret reste distinct mais est réservé aux éléments désactivés', () => {
  // En dessous de 4,5:1 : ce token ne doit jamais porter un texte informatif.
  // Il sert uniquement aux éléments désactivés, exemptés par WCAG 1.4.3.
  const ratio = contraste(token('ink-subtle'), token('surface'))

  assert.ok(ratio >= 3, `Texte discret : ${ratio.toFixed(2)}:1, insuffisant même pour un état passif.`)
  assert.ok(ratio < 4.5, 'Le texte discret ne doit pas être utilisé comme texte informatif.')
})

test('l’échelle d’espacement est strictement croissante', () => {
  const noms = ['2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl']
  const valeurs = noms.map((nom) => parseFloat(token(`space-${nom}`)))

  for (let index = 1; index < valeurs.length; index += 1) {
    assert.ok(
      valeurs[index] > valeurs[index - 1],
      `L'espacement ${noms[index]} (${valeurs[index]}rem) n'est pas supérieur à ${noms[index - 1]} (${valeurs[index - 1]}rem).`,
    )
  }
})

test('le mouvement réduit est respecté', () => {
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/)
  assert.match(css, /animation-duration:\s*0\.01ms/)
  assert.match(css, /transition-duration:\s*0\.01ms/)
})

test('aucune police web n’est chargée — limite connue et documentée', () => {
  // Anomalie R-01 du registre des tests : les familles sont déclarées mais
  // les fichiers ne sont pas chargés. Le test fige cet état plutôt que de
  // laisser croire que le rendu utilise Cormorant Garamond ou Jost.
  // La règle elle-même, pas la mention dans un commentaire.
  assert.doesNotMatch(css, /@font-face\s*\{/)
  assert.match(css, /--creart-font-display:/)
  assert.match(css, /--creart-font-body:/)
})

test('aucune couleur brute ne sort du bloc de tokens', () => {
  const correspondances = HORS_ROOT.match(/#[0-9a-fA-F]{6}/g) ?? []

  assert.deepEqual(
    correspondances,
    [],
    `Couleurs codées en dur hors du bloc :root — ${correspondances.join(', ')}`,
  )
})

test('aucune couleur brute dans les composants et les pages', () => {
  const fichiers = [...fichiersTsx('src/components'), ...fichiersTsx('src/pages')]
  const coupables: string[] = []

  for (const fichier of fichiers) {
    const contenu = readFileSync(join(RACINE, fichier), 'utf8')

    if (/\[#[0-9a-fA-F]{3,8}\]/.test(contenu)) {
      coupables.push(fichier)
    }
  }

  assert.deepEqual(coupables, [], `Couleurs arbitraires détectées dans : ${coupables.join(', ')}`)
})

test('les tokens sont exposés à Tailwind', () => {
  assert.match(css, /@theme inline/)
  assert.match(css, /--color-ink: var\(--creart-ink\)/)
  assert.match(css, /--radius-card: var\(--creart-radius-card\)/)
})
