import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Deployed at https://bigcreater65-studio.github.io/learning-platform/
export default defineConfig({
  base: '/learning-platform/',
  plugins: [react(), tailwindcss()],
})
