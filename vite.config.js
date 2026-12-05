import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Relative asset paths so the built site works at https://<user>.github.io/<repo>/
  // regardless of what the repository is named.
  base: './',
})
