import { copyFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages has no server-side routing. Serving index.html as 404.html lets
// old deep links (/instructions, /eula, /shutdown, ...) still open in the app.
const spaFallback = () => ({
  name: 'spa-404-fallback',
  apply: 'build',
  async closeBundle() {
    const out = resolve(__dirname, 'dist');
    await copyFile(resolve(out, 'index.html'), resolve(out, '404.html'));
  },
});

export default defineConfig({
  // '/' for a custom domain; set BASE_PATH=/nightscout-fi/ for <user>.github.io/nightscout-fi/
  base: process.env.BASE_PATH || '/',
  plugins: [react(), spaFallback()],
  css: {
    preprocessorOptions: {
      scss: { api: 'modern-compiler', silenceDeprecations: ['import'] },
    },
  },
});
