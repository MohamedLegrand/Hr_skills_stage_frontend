import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Permet d'importer avec @ au lieu de chemins relatifs
      // Ex : import Button from '@/components/common/Button'
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    proxy: {
      // Proxy vers le backend FastAPI en développement
      '/api': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
})