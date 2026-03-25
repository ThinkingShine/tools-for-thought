import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // base: '/' is default - works for both Vercel and GitHub Pages
  base: '/',
  build: { outDir: 'dist' }
})
