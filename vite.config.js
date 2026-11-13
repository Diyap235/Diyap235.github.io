import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Use '/' for username.github.io repositories (root deployment)
export default defineConfig({
  plugins: [react()],
  base: '/',
  build: {
    outDir: 'dist',
    sourcemap: false,
    minify: 'esbuild',
  },
})
