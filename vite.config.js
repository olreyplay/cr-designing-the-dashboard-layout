import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base: "/cr-designing-the-dashboard-layout/",
  plugins: [react()],
});
