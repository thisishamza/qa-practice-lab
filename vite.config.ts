import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      // Match only the API namespace. A bare '/api' prefix also captures the
      // client routes '/api-lab' and '/api-reference', which must stay in the
      // SPA instead of being forwarded to Wrangler's static fallback.
      '^/api/': {
        target: 'http://127.0.0.1:8788',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
  },
})
