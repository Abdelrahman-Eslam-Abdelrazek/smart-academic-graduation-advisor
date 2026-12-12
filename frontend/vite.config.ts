import path from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, 'src'),
    },
  },
  server: {
    port: 5173,
    // During development, calls to /api go to the ASP.NET Core backend.
    proxy: {
      '/api': {
        target: process.env.VITE_API_PROXY_TARGET ?? 'http://localhost:5141',
        changeOrigin: true,
      },
      '/hubs': {
        target: process.env.VITE_API_PROXY_TARGET ?? 'http://localhost:5141',
        changeOrigin: true,
        ws: true,
      },
    },
  },
});
