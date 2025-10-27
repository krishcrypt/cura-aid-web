import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // This proxies any request starting with /api
      // to your Spring Boot server
      '/api': {
        target: 'http://localhost:8080', // 👈 This is your Spring Boot URL
        changeOrigin: true,
        secure: false,
      }
    }
  }
})