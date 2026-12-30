import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative base keeps the site portable across GitHub Pages project sites,
// custom domains, and local previews.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    target: 'es2022',
    chunkSizeWarningLimit: 1800,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          katex: ['katex'],
        },
      },
    },
  },
});
