import { NavLink, Outlet } from 'react-router-dom'

/**
 * Structure commune des pages.
 *
 * Une seule « balise de phase » par page est garantie par `h1` unique
 * dans chaque route. Le lien d'évitement permet d'atteindre le contenu
 * principal directement au clavier.
 */
export function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <a className="skip-link" href="#contenu-principal">
        Aller au contenu principal
      </a>

      <header className="border-b border-[var(--creart-line)]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-5">
          <NavLink to="/" className="text-lg tracking-wide">
            ANBS’ Créart
          </NavLink>
          <nav aria-label="Navigation principale">
            <ul className="flex gap-6 text-sm">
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
        </div>
      </header>

      <main
        id="contenu-principal"
        className="mx-auto w-full max-w-5xl flex-1 px-6 py-10"
      >
        <Outlet />
      </main>

      <footer className="border-t border-[var(--creart-line)]">
        <div className="mx-auto max-w-5xl px-6 py-6 text-sm text-[var(--creart-ink-muted)]">
          <p>
            Site en construction. Aucun prix, aucune quantité et aucun statut de
            disponibilité ne sont publiés pour l’instant.
          </p>
        </div>
      </footer>
    </div>
  )
}
