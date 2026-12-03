import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes('/node_modules/')) return;
          if (id.includes('/node_modules/react-router') || id.includes('/node_modules/@remix-run/')) return 'vendor-router';
          if (id.includes('/node_modules/framer-motion') || id.includes('/node_modules/motion-dom') || id.includes('/node_modules/motion-utils')) return 'vendor-motion';
          if (id.includes('/node_modules/swiper/')) return 'vendor-swiper';
          if (id.includes('/node_modules/lucide-react/')) return 'vendor-icons';
          if (id.includes('/node_modules/react/') || id.includes('/node_modules/react-dom/') || id.includes('/node_modules/scheduler/')) return 'vendor-react';
        },
      },
    },
  },
})
