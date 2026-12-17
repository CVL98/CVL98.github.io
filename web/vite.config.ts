import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Repo is named <username>.github.io, so the site is served from the root: base '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
