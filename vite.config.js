import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths, so the built site also works when served from a
  // subfolder rather than a domain root.
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
});
