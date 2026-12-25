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
    //  'localhost',
      'simba.fdi.ucm.es', // Añade tu host explícitamente
    ],
    //proxy: {
    //  '/api': {
    //     target: 'http://localhost:8080', // Puerto/URL de tu backend
    //     changeOrigin: true,
    //     rewrite: (path) => path.replace(/^\/api/, ''), // Descomenta si tu backend no usa el prefijo /api
    //   },
    //},
  //},
  //preview: {
    // Si estás ejecutando 'npm run preview' en el servidor
    //allowedHosts: [
    //  'simba.fdi.ucm.es',
    //],
  },
})
