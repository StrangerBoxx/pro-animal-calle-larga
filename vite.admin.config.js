import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// APP DE ADMINISTRACIÓN (src/admin-app) → Firebase Hosting: https://proanimal-callelarga.web.app
// Dominio separado de la página pública: en GitHub Pages no existe ninguna ruta de administración.
const raiz = import.meta.dirname

export default defineConfig({
  plugins: [react(), tailwindcss()],
  root: resolve(raiz, 'admin'),          // admin/index.html
  publicDir: resolve(raiz, 'admin/public'), // manifiesto, service worker, íconos
  base: '/',
  server: { port: 5174, strictPort: true, fs: { allow: [raiz] } },
  preview: { port: 4174 },
  build: {
    outDir: resolve(raiz, 'dist-admin'),
    emptyOutDir: true,
  },
})
