import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/**
 * The site is a client-routed SPA, so the asset base and the router basename
 * must agree. Both are driven by VITE_BASE:
 *
 *   Netlify / Vercel / any root host   →  "/"  (default)
 *   GitHub Pages project sub-path      →  "/<repo-name>/"  (see npm run build:gh)
 */
const base = process.env.VITE_BASE ?? '/';

export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
  server: {
    host: '0.0.0.0',
    // Accept the sandbox preview host and any *.e2b.app / *.arena.ai origin.
    allowedHosts: ['.e2b.app', '.arena.ai', 'localhost', '127.0.0.1'],
  },
  preview: {
    host: '0.0.0.0',
    allowedHosts: ['.e2b.app', '.arena.ai', 'localhost', '127.0.0.1'],
  },
  build: {
    target: 'es2022',
    cssCodeSplit: false,
    assetsInlineLimit: 2048,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        // Split the framework and the motion library so a content-only change
        // never invalidates the vendor cache.
        manualChunks(id: string) {
          if (id.includes('node_modules')) {
              if (id.includes('react-router') || id.includes('/react/') || id.includes('react-dom') || id.includes('/scheduler/')) {
              return 'vendor';
            }
          }
          return undefined;
        },
      },
    },
  },
});
