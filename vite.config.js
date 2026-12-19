import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Relative assets work on GitHub Pages or any static hosting subdirectory.
export default defineConfig({
  plugins: [react()],
  base: './',
  server: { host: 'localhost' },
});
