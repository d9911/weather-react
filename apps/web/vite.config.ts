/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: {
    port: 5173,
    proxy: { '/api': process.env.API_PROXY_TARGET ?? 'http://localhost:3003' },
  },
  // three.js (~250 kB gzip) arrives in the lazy SkyScene chunk, after the first paint.
  build: { chunkSizeWarningLimit: 1000 },
  test: { environment: 'node' },
});
