import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Content-Security-Policy injected into the production HTML only
// (the dev server relies on inline scripts for hot reload).
// 'unsafe-inline' for styles is required by Framer Motion's inline style attributes.
const CSP = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  "img-src 'self' data:",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ')

const cspPlugin = () => ({
  name: 'inject-csp',
  apply: 'build',
  transformIndexHtml: html =>
    html.replace(
      /<!-- %CSP%[^>]*-->/,
      `<meta http-equiv="Content-Security-Policy" content="${CSP}">`
    ),
})

export default defineConfig({
  plugins: [react(), cspPlugin()],
  base: './',
  build: {
    target: 'es2020',
    sourcemap: false,
    rollupOptions: {
      output: {
        // separate vendor chunks: better long-term caching
        manualChunks: {
          react: ['react', 'react-dom'],
          motion: ['framer-motion', 'lenis'],
        },
      },
    },
  },
})
