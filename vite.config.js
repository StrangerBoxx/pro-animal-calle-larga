import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// PÁGINA PÚBLICA (src/public-site) → GitHub Pages: https://strangerboxx.github.io/pro-animal-calle-larga/
// La app de administración tiene su propia configuración: vite.admin.config.js
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/pro-animal-calle-larga/',
})
