import { Link } from 'react-router-dom'

/** Page d’erreur : aucun lien ne reste sans suite. */
export function NotFoundPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl">Page introuvable</h1>
      <p className="mt-4">
        Cette adresse ne correspond à aucune page du site.
      </p>
      <p className="mt-6">
        <Link to="/" className="underline">
          Revenir à l’accueil
        </Link>
      </p>
    </div>
  )
}
