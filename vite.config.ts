import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

/* Dev server: send /portal/* to the portal app and every other route to the site app,
   as the route folders written by scripts/postbuild.mjs do in production. */
function appFallback(): Plugin {
  return {
    name: 'app-fallback',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url ?? '/';
        const path = url.split('?')[0];
        if (req.method === 'GET' && !path.includes('.') && !path.startsWith('/@') && !path.startsWith('/src/') && !path.startsWith('/node_modules/')) {
          req.url = (path.startsWith(base + 'portal') ? base + 'portal/index.html' : base + 'index.html') + url.slice(path.length);
        }
        next();
      });
    },
  };
}

/* The demo lives under /demo/ on GitHub Pages (the landing page is at the root).
   DEMO_BASE overrides it, e.g. DEMO_BASE=/ to serve the demo at a domain root. */
const base = process.env.DEMO_BASE ?? '/demo/';

export default defineConfig({
  base,
  plugins: [react(), appFallback()],
  build: {
    rollupOptions: {
      input: { site: fileURLToPath(new URL('index.html', import.meta.url)), portal: fileURLToPath(new URL('portal/index.html', import.meta.url)) },
    },
  },
});
