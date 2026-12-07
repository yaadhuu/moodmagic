import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const proxy = {
  '/api/song': {
    target: 'https://moodmagic.onrender.com',
    changeOrigin: true,
    proxyTimeout: 16000,
  },
}

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
})
