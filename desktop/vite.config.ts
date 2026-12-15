import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  clearScreen: false,
  server: {
    port: 1420,
    strictPort: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/node_modules/katex/')) return 'katex';
          if (id.includes('/node_modules/react-dom/') || id.includes('/node_modules/react/')) return 'react';
          if (id.includes('/node_modules/react-markdown/') ||
              id.includes('/node_modules/remark') ||
              id.includes('/node_modules/rehype') ||
              id.includes('/node_modules/micromark')) return 'markdown';
        },
      },
    },
  },
  test: {
    include: ['src/**/*.test.ts', 'scripts/*.test.mjs'],
  },
});
