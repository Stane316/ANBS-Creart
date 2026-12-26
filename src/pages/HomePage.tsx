import { Link } from 'react-router-dom'

import { Heading, Stack, Text, buttonStyles } from '../components/ui'

/**
 * Page d’accueil minimale.
 *
 * Seule la porte d’entrée réellement fonctionnelle est proposée.
 * Aucune section de catalogue, aucun produit fictif, aucun prix.
 *
 * La page est assemblée à partir des composants du Design System :
 * elle ne porte aucune valeur visuelle propre.
 */
export function HomePage() {
  return (
    <Stack gap="lg" className="max-w-2xl">
      <Heading level={1} size="display">
        ANBS’ Créart
      </Heading>

      <Text size="body-l" className="measure">
        Créations artisanales au crochet. Ce site est en construction : les
        créations et leurs disponibilités ne sont pas encore publiées.
      </Text>

      <Text className="measure">
        Vous pouvez dès maintenant préparer une demande de personnalisation : elle
        vous permet d’indiquer une couleur, un type de personnalisation et les
        précisions utiles, puis de copier le message ou de l’ouvrir dans votre
        application de messagerie.
      </Text>

      <p className="m-0">
        <Link
          to="/personnalisation"
          className={buttonStyles({ size: 'lg' })}
        >
          Préparer une demande de personnalisation
        </Link>
      </p>
    </Stack>
  )
}
