import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/swiggy': {
        target: 'https://www.swiggy.com',
        changeOrigin: true,
        secure: false,
        // Swiggy rejects requests without a browser User-Agent.
        headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' },
        rewrite: (path) => path.replace(/^\/swiggy/, ''),
      },
    },
  },
  preview: {
    proxy: {
      '/swiggy': {
        target: 'https://www.swiggy.com',
        changeOrigin: true,
        secure: false,
        headers: { 'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36' },
        rewrite: (path) => path.replace(/^\/swiggy/, ''),
      },
    },
  },
})
