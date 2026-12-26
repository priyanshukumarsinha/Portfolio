# Portfolio

The personal site of Priyanshu Kumar Sinha, Product Engineer.

[priyanshukumarsinha.vercel.app](https://priyanshukumarsinha.vercel.app)

## What it shows

Experience, featured projects, latest articles from dev.to, tech stack, achievements and contact links.

The [playground](https://priyanshukumarsinha.vercel.app/playground/) runs SchedLang, AutoLang, SignalLang and SensorLang in the visitor's browser. No server is involved.

[SchedLang](https://priyanshukumarsinha.vercel.app/schedlang/index.html) has its own page, with an editor, animations and documentation.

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
| Mini apps | `public/mini-apps/` |
| SchedLang's page | `public/schedlang/index.html` |
| Introduction | `src/components/Intro.tsx` |
| Achievements | `src/components/Achievements.tsx` |
| Colours and theme | `src/index.css` |
| Playground examples and texts | `src/playground/languages.ts` |

## Update a language in the playground

The files in `public/playground` are made from the four language repositories with [Emscripten](https://emscripten.org). After changing a language, run:

```bash
playground/build-languages.sh <folder that holds the four repositories>
```

Anything named `VITE_...` ends up in the public JavaScript, so never put a private key there.
