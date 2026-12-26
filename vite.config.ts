import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// D-29 : React + TypeScript. D-43 : Tailwind CSS pour les utilitaires,
// CSS pour les tokens globaux, l'accessibilité et les adaptations.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    // Le serveur de développement doit accepter l'hôte de prévisualisation.
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
})
