import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base is '/' for Vercel/Netlify/Render, '/UNIWORK/' for GitHub Pages
const isGhPages = process.env.DEPLOY_TARGET === 'gh-pages'

export default defineConfig({
  plugins: [react()],
  base: isGhPages ? '/UNIWORK/' : '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
  },
})
