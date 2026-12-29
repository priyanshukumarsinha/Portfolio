import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from "path"
import tailwindcss from "@tailwindcss/vite"

import { projects } from './src/data/projects.ts'

// Every project page is the same page, so projects/index.html is copied for each one
// with its own title, description and picture, for search and for shared links
const projectPages = (): Plugin => ({
  name: 'project-pages',
  configureServer(server) {
    server.middlewares.use((request, _response, next) => {
      if (/^\/projects\/[\w-]+\/?$/.test(request.url ?? '')) request.url = '/projects/index.html'
      next()
    })
  },
  writeBundle({ dir }) {
    const page = readFileSync(`${dir}/projects/index.html`, 'utf8')
    for (const { slug, title, description, imageUrl } of projects) {
      const picture = imageUrl.startsWith('/') ? `https://priyanshukumarsinha.vercel.app${imageUrl}` : imageUrl
      mkdirSync(`${dir}/projects/${slug}`, { recursive: true })
      writeFileSync(
        `${dir}/projects/${slug}/index.html`,
        page
          .replace('<title>Projects |', `<title>${title} |`)
          .replace('content="Projects"', `content="${title}"`)
          .replaceAll('A project by Priyanshu Kumar Sinha.', description)
          .replace('vercel.app/projects/"', `vercel.app/projects/${slug}/"`)
          .replace('</head>', `  <meta property="og:image" content="${picture}" />\n  </head>`),
      )
    }
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), projectPages()],
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, "index.html"),
        playground: path.resolve(__dirname, "playground/index.html"),
        projects: path.resolve(__dirname, "projects/index.html"),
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
