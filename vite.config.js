import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src/'),
    },
  },
  server: {
    cors: false,
    port: process.env.PORT,
    proxy: {
      '/api/v1/mobile/': {
        target: process.env.API_URL,
        changeOrigin: true,
      },
    },
  },
  define: {
    'process.env.API_URL': JSON.stringify(process.env.API_URL),
  },
});
