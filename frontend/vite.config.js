import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Ensure only one instance of React/ReactDOM is bundled to avoid
// "Invalid hook call" when a duplicate copy is pulled in by deps.
export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom']
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-router-dom']
  },
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
      '/uploads': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      }
    }
  }
})
