import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative URLs in the build ('./assets/...'), so it works in any folder: at the root of a
  // domain, or under a repository's name on GitHub Pages. Fine because the app is a single page.
  base: './',
  plugins: [react()],
})
