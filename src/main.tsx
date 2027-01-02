import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';
import { storeAdapter } from './services/storageAdapter';
import { DataAccessError } from './data/supabase/errors';

/**
 * Séquence de démarrage.
 *
 * L'hydratation **précède toujours le premier rendu** : `loadState()` est
 * synchrone et exige un état déjà chargé. En mode démo, `hydrate()` est une
 * no-op résolue et le coût est nul.
 *
 * ## Pourquoi un écran d'erreur plutôt qu'un repli silencieux
 *
 * Si l'hydratation échoue en mode connecté, afficher les données de
 * démonstration serait **trompeur** : un visiteur lirait des créations
 * fictives comme si elles étaient réelles. Le critère d'acceptation 6
 * (« aucun comportement ambigu ») l'interdit.
 *
 * L'application s'arrête donc sur un message explicite.
 */
async function bootstrap(): Promise<void> {
  const root = createRoot(document.getElementById('root')!);

  try {
    await storeAdapter.hydrate();
  } catch (error) {
    root.render(<BootErrorScreen error={error} />);
    return;
  }

  root.render(<App />);
}

const BootErrorScreen: React.FC<{ error: unknown }> = ({ error }) => {
  const message =
    error instanceof DataAccessError
      ? error.userMessage
      : 'Le site n’a pas pu charger ses données.';

  return (
    <main className="min-h-screen flex items-center justify-center bg-linen px-6">
      <div className="max-w-md text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-earth">
          ANBS’ Créart
        </p>
        <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-ink leading-[1.1]">
          Le site est momentanément indisponible
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-earth">{message}</p>
        <p className="mt-6 text-xs text-earth/70">
          Vina peut être jointe directement sur WhatsApp pour toute demande
          urgente.
        </p>
      </div>
    </main>
  );
};

void bootstrap();
