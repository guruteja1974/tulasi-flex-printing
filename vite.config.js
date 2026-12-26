import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const PICTURE = /\.(webp|jpe?g|png|svg)$/i;

export default defineConfig({
  // GitHub Pages serves the project from a sub-path.
  base: process.env.GITHUB_PAGES === 'true' ? '/tulasi-flex-printing/' : '/',
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        // Pictures keep the same address in every version. A page that was open before an update
        // would otherwise ask for pictures that are no longer there, and show empty cards.
        assetFileNames: ({ names }) =>
          PICTURE.test(names[0] ?? '') ? 'assets/[name][extname]' : 'assets/[name]-[hash][extname]',
      },
    },
  },
});
