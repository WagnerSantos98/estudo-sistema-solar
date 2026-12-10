import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // three.js sozinho tem ~650 kB minificado (~170 kB gzip)
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        // Separa as bibliotecas 3D do código da aplicação (melhor cache entre deploys)
        manualChunks: {
          three: ['three'],
          r3f: ['@react-three/fiber', '@react-three/drei'],
        },
      },
    },
  },
})
