import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3001,  // ← Frontend on 3001 (not 3000!)
    host: "0.0.0.0",
    allowedHosts: true,
    proxy: {
      '/api': {
        target: 'http://localhost:3000',  // ← Backend on 3000
        changeOrigin: true,
        secure: false,
        ws: true,
      }
    }
  }
})