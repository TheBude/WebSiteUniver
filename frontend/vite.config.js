import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    cssCodeSplit: true,
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom') || id.includes('scheduler')) {
              return 'vendor-react';
            }
            return 'vendor';
          }
          if (id.includes('samduPagesData')) {
            return 'data-pages';
          }
          if (id.includes('samduStructureData')) {
            return 'data-structure';
          }
          if (id.includes('samduNewsData')) {
            return 'data-news';
          }
          if (id.includes('samduChatEngine')) {
            return 'chat-engine';
          }
        },
      },
    },
  },
})
