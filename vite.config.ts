import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: '/titan/',
  plugins: [react()],
  server: {
    // Si estás ejecutando 'npm run dev' en el servidor
    host: true, // Permite escuchar en todas las interfaces de red locales
    allowedHosts: [
      'simba.fdi.ucm.es', // Añade tu host explícitamente
    ],
  },
})
