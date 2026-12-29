import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
import tailwindcss from "@tailwindcss/vite"

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        playground: path.resolve(__dirname, "playground/index.html"),
        now: path.resolve(__dirname, "now/index.html"),
        training: path.resolve(__dirname, "now/training/index.html"),
        learning: path.resolve(__dirname, "now/learning/index.html"),
        reading: path.resolve(__dirname, "now/reading/index.html"),
      },
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})
