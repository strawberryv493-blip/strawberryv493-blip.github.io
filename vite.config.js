import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // The repository is named after the account (strawberryv493-blip.github.io),
  // so GitHub Pages serves it as a user site from the domain root.
  // A project site (e.g. /portfolio/) would need base: '/portfolio/'.
  base: '/',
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
