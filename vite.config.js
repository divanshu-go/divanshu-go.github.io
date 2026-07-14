import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // '/' for divanshu-go.github.io repo, '/repo-name/' for project pages
  base: process.env.VITE_BASE_PATH || '/',
})
