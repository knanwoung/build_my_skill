import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Configuration de Vite (l'outil qui lance le serveur de dev et construit l'app).
// On branche deux plugins :
//  - react()      : pour comprendre le JSX et activer le rechargement à chaud (HMR)
//  - tailwindcss() : pour générer les classes utilitaires Tailwind v4
// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
