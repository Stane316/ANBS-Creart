import { PersonalizationForm } from '../components/personalization/PersonalizationForm'

/**
 * Page de personnalisation.
 *
 * Porte d'entrée unique vers la demande — jamais une page morte, jamais
 * un bouton « Demander » sans suite.
 */
export function PersonalizationPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl sm:text-4xl">Personnalisation</h1>

      <p className="measure mt-4">
        Indiquez les éléments de votre demande. Les champs obligatoires sont la
        couleur et le type de personnalisation. Aucune inscription n’est
        enregistrée sur ce site : vous préparez un message que vous copiez ou
        ouvrez dans votre application de messagerie.
      </p>

      <div className="mt-10">
        <PersonalizationForm />
      </div>
    </div>
  )
}
