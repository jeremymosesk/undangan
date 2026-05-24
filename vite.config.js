import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// GitHub Pages serves project sites from /<repository-name>/.
// Keep this value aligned with your repository name, e.g. /undangan/.
const githubPagesBase = '/undangan/'

export default defineConfig({
  plugins: [vue()],
  base: process.env.NODE_ENV === 'production' ? githubPagesBase : '/',
})
