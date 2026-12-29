# Portfolio

The personal site of Priyanshu Kumar Sinha, Product Engineer.

[priyanshukumarsinha.vercel.app](https://priyanshukumarsinha.vercel.app)

## What it shows

Experience, featured projects, latest articles from dev.to, tech stack, achievements and contact links.

The [playground](https://priyanshukumarsinha.vercel.app/playground/) runs AutoLang, SignalLang and SensorLang in the visitor's browser. No server is involved.

SchedLang has [its own site](https://schedlang.vercel.app), built from [its own repository](https://github.com/priyanshukumarsinha/SchedLang). `vercel.json` sends its old address on this site there.

## Built with

React, TypeScript, Vite, Tailwind CSS and Motion. Deployed on Vercel.

## Run it

You need Node.js 22.18 or later.

```bash
npm install
npm run dev
```

## Where to change things

| To change | Edit |
| --- | --- |
| Work experience | `src/components/Experience.tsx` |
| Projects | `src/data/projects.ts`, with pictures in `public/projects` |
| Project pages: files, READMEs, matching articles and posts | run `npm run content` |
| Project videos | `public/videos/<slug>.mp4` |
| LinkedIn posts, from a SociableKIT feed | run `npm run content` |
| Mini apps | `public/mini-apps/` |
| Dock, on every page | `src/DockElement.tsx`, and `public/mini-apps/dock.js` for the mini apps |
| Introduction | `src/components/Intro.tsx` |
| Achievements | `src/components/Achievements.tsx` |
| Colours, light and dark | the tokens at the top of `src/index.css`. For the mini apps, `public/mini-apps/theme.css` |
| My picture | `public/me.jpg` |
| Playground examples and texts | `src/playground/languages.ts` |
| Now page: what I am doing these days | `src/data/now.ts` |
| Bookshelf | `src/data/reading.ts` |
| Training progress | `src/data/training.ts` |
| Problems solved, by topic | `src/data/learning.ts` |

## Update a language in the playground

The files in `public/playground` are made from the three language repositories with [Emscripten](https://emscripten.org). After changing a language, run:

```bash
playground/build-languages.sh <folder that holds the three repositories>
```

Anything named `VITE_...` ends up in the public JavaScript, so never put a private key there.
