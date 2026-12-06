import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // blur3d.github.io is a GitHub Pages user site, so it is served from '/'.
  // If this were a project site (e.g. /portfolio/), this value would need to match.
  base: '/blur3d.github.io/',
 plugins: [react()],
  server: {
    host: '127.0.0.1',
    port: 5173,
    watch: {
      ignored: [
        '**/screenshots/**',
        '**/.chrome-check/**',
        '**/.*.tmpdir/**',
        '**/*.tmp',
        '**/contact-sheet.jpg',
        '**/refine-sheet.jpg',
      ],
    },
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
