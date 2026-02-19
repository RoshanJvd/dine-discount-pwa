import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
  // Ensure the service worker and manifest are copied if they are in the root
  // Ideally, move 'manifest.json' and 'service-worker.js' to a /public folder
  publicDir: 'public'
});