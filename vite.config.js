import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Dos apps en un solo proyecto:
//   index.html        → página pública            (src/public-site)
//   admin/index.html  → app de administración PWA (src/admin-app)
// Ambas comparten src/shared (modelos, servicios, configuración).
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/pro-animal-calle-larga/',
  build: {
    rollupOptions: {
      input: {
        publica: resolve(import.meta.dirname, 'index.html'),
        admin: resolve(import.meta.dirname, 'admin/index.html'),
      },
      // Código que usan las dos apps (React, Firebase, src/shared)
      output: { chunkFileNames: 'assets/compartido-[hash].js' },
    },
  },
})
