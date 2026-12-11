import { copyFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

// Routes the app renders besides "/" (src/App.tsx). GitHub Pages has no rewrite, so each
// route needs its own index.html, and an unknown path is served 404.html, which renders the
// not-found page.
const ROUTES = ['contact'];

const staticRoutes = (): Plugin => ({
  name: 'static-routes',
  apply: 'build',
  closeBundle() {
    const index = resolve('dist/index.html');

    for (const route of ROUTES) {
      mkdirSync(resolve('dist', route), { recursive: true });
      copyFileSync(index, resolve('dist', route, 'index.html'));
    }

    copyFileSync(index, resolve('dist/404.html'));
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), staticRoutes()],
});
