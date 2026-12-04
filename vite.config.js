import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/weather-app/',
  plugins: [react()],
  server: {
    open: 'http://localhost:5173',
  },
})