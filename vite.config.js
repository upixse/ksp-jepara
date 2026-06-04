import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/ksp-jepara/', 
  plugins: [react()],
})