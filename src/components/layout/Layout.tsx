import { NavLink, Outlet } from 'react-router-dom'

import { Container, Text } from '../ui'

/**
 * Structure commune des pages.
 *
 * Assemblée à partir des primitives du Design System : la coquille ne
 * porte aucune valeur visuelle propre. Une seule « balise de phase » par
 * page est garantie par un `h1` unique dans chaque route. Le lien
 * d'évitement permet d'atteindre le contenu principal directement au
 * clavier.
 */
export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a className="skip-link" href="#contenu-principal">
        Aller au contenu principal
      </a>

      <header className="border-b border-line">
        <Container
          size="lg"
          className="flex flex-wrap items-center justify-between gap-md py-lg"
        >
          <NavLink to="/" className="font-display text-heading-s">
            ANBS’ Créart
          </NavLink>

          <nav aria-label="Navigation principale">
            <ul className="flex gap-lg text-body-s">
              <li>
                <NavLink
                  to="/"
                  end
                  className="underline-offset-4 aria-[current=page]:underline"
                >
                  Accueil
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/personnalisation"
                  className="underline-offset-4 aria-[current=page]:underline"
                >
                  Personnalisation
                </NavLink>
              </li>
            </ul>
          </nav>
        </Container>
      </header>

      <main id="contenu-principal" className="flex-1">
        <Container size="lg" className="py-2xl">
          <Outlet />
        </Container>
      </main>

      <footer className="border-t border-line">
        <Container size="lg" className="py-lg">
          <Text size="body-s" tone="muted">
            Site en construction. Aucun prix, aucune quantité et aucun statut de
            disponibilité ne sont publiés pour l’instant.
          </Text>
        </Container>
      </footer>
    </div>
  )
}
