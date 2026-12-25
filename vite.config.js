import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // GitHub Pages serves the project from a sub-path.
  base: process.env.GITHUB_PAGES === 'true' ? '/tulasi-flex-printing/' : '/',
  plugins: [react()],
});
