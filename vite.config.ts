import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base so the app (and its service worker) works from any path, e.g. a sub-folder host.
  base: './',
  plugins: [
    react(),
    tailwindcss(),
  ],
})
