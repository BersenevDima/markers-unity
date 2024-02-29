import path from 'path';
import { defineConfig } from 'vite';
import mockDevServerPlugin from 'vite-plugin-mock-dev-server';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), mockDevServerPlugin()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/'),
    },
  },
  server: {
    port: process.env.PORT,
    proxy: {
      '^/api': {
        target: `localhost:${process.env.PORT}`,
      },
    },
  },
  define: {
    'process.env.PORT': process.env.PORT,
  },
});
