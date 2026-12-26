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
| SchedLang's page | `public/schedlang/` |
| Introduction | `src/components/Intro.tsx` |
| Achievements | `src/components/Achievements.tsx` |
| Colours and theme | `src/index.css` |
| Playground examples and texts | `src/playground/languages.ts` |

## How SchedLang's editor runs a program

The page sends the program to `api/schedlang.js`, a Vercel function. It runs `server/schedlang-linux`, the C++ program from the [SchedLang repository](https://github.com/priyanshukumarsinha/SchedLang), and sends back what it printed. A program can have 20,000 letters and run for 3 seconds. Nothing is saved.

After changing SchedLang, take the new program out of its Docker image:

```bash
server/get-schedlang.sh <folder of the SchedLang repository>
```

`npm run dev` does not run the function. Use `npx vercel dev` for that.

## Update a language in the playground

The files in `public/playground` are made from the four language repositories with [Emscripten](https://emscripten.org). After changing a language, run:

```bash
playground/build-languages.sh <folder that holds the four repositories>
```

Anything named `VITE_...` ends up in the public JavaScript, so never put a private key there.
