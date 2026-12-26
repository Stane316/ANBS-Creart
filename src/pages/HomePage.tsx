import { Link } from 'react-router-dom'

/**
 * Page d’accueil minimale.
 *
 * Seule la porte d’entrée réellement fonctionnelle est proposée.
 * Aucune section de catalogue, aucun produit fictif, aucun prix.
 */
export function HomePage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-4xl sm:text-5xl">ANBS’ Créart</h1>

      <p className="measure mt-6 text-lg">
        Créations artisanales au crochet. Ce site est en construction : les
        créations et leurs disponibilités ne sont pas encore publiées.
      </p>

      <p className="measure mt-4">
        Vous pouvez dès maintenant préparer une demande de personnalisation :
        elle vous permet d’indiquer une couleur, un type de personnalisation et
        les précisions utiles, puis de copier le message ou de l’ouvrir dans
        votre application de messagerie.
      </p>

      <p className="mt-8">
        <Link
          to="/personnalisation"
          className="inline-block rounded-[var(--creart-radius)] bg-[var(--creart-ink)] px-6 py-3 text-[var(--creart-paper)]"
        >
          Préparer une demande de personnalisation
        </Link>
      </p>
    </div>
  )
}
