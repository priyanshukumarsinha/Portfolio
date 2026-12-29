// Collects what the project pages show: the files and README of each repository,
// and which of my dev.to articles and LinkedIn posts name each project.
//
//   npm run content
//
import { execFileSync } from 'node:child_process'
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { Marked } from 'marked'
import { matches, projects } from '../src/data/projects.ts'

const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 })

// Settings files are left out, because people sometimes put real keys in them.
// A folder with this many files was copied in from somewhere else, so only its size is shown
const hidden = /(^|\/)\.env|(^|\/)(package-lock\.json|pnpm-lock\.yaml)$/
const tooMany = 300

const buildTree = (files) => {
  const root = { folders: new Map(), files: [], count: 0 }
  for (const file of files) {
    const parts = file.split('/')
    const name = parts.pop()
    let folder = root
    folder.count++
    for (const part of parts) {
      if (!folder.folders.has(part)) folder.folders.set(part, { folders: new Map(), files: [], count: 0 })
      folder = folder.folders.get(part)
      folder.count++
    }
    folder.files.push(name)
  }
  const simple = ({ folders, files, count }) =>
    count > tooMany && folders !== root.folders && folders.size > 20
      ? { count }
      : { count, folders: Object.fromEntries([...folders].map(([name, folder]) => [name, simple(folder)])), files }
  return simple(root)
}

const languages = { ts: 'TypeScript', tsx: 'TypeScript', js: 'JavaScript', jsx: 'JavaScript', mjs: 'JavaScript', cpp: 'C++', h: 'C++', c: 'C', py: 'Python', css: 'CSS', html: 'HTML', sh: 'Shell' }
const countLanguages = (sizes, inC) => {
  const totals = {}
  for (const [file, size] of sizes) {
    let name = languages[file.split('.').pop()]
    if (name === 'C++' && inC) name = 'C'
    if (name) totals[name] = (totals[name] ?? 0) + size
  }
  const all = Object.values(totals).reduce((sum, size) => sum + size, 0)
  return Object.entries(totals)
    .map(([name, size]) => [name, Math.round((size / all) * 100)])
    .filter(([, share]) => share > 0)
    .sort((a, b) => b[1] - a[1])
}

// A README that is only a starter template, one line, or an unfinished merge says nothing useful
const worthShowing = (text) => text.length > 200 && !/^<{7} |This template provides a minimal setup/m.test(text)

const renderReadme = (text, link) => {
  if (!worthShowing(text)) return ''
  const absolute = (href, base) => (/^https?:\/\//.test(href) ? href : `${base}/${href.replace(/^\.?\//, '')}`)
  const marked = new Marked({
    renderer: {
      // no raw HTML from a README, and no pictures: the page already has the video
      html: () => '',
      image: () => '',
      link({ href, tokens }) {
        const words = this.parser.parseInline(tokens)
        if (!words || href.startsWith('#') || /^(?!https?:)[a-z]+:/i.test(href)) return words
        return `<a href="${encodeURI(decodeURI(absolute(href, `${link}/blob/main`)))}">${words}</a>`
      },
      // the page has its own title, so README headings start one level lower
      heading({ tokens, depth }) {
        const level = Math.min(depth + 1, 6)
        return `<h${level}>${this.parser.parseInline(tokens)}</h${level}>\n`
      },
    },
  })
  // the first heading repeats the name of the project
  return marked.parse(text.replace(/^\s*#\s.*\n/, '')).replace(/<p>\s*<\/p>\n?/g, '')
}

// Commits in each month, by the day in India. Merges are left out, because they add no work of their own
const countCommits = (link) => {
  const folder = mkdtempSync(path.join(tmpdir(), 'log-'))
  try {
    git(folder, 'clone', '-q', '--bare', '--single-branch', '--filter=tree:0', `${link}.git`, '.')
    const months = {}
    const log = execFileSync('git', ['log', '--no-merges', '--format=%ad', '--date=format-local:%Y-%m'], {
      cwd: folder,
      encoding: 'utf8',
      env: { ...process.env, TZ: 'Asia/Kolkata' },
    })
    for (const month of log.trim().split('\n')) months[month] = (months[month] ?? 0) + 1
    return Object.entries(months).sort(([a], [b]) => a.localeCompare(b))
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
}

mkdirSync('public/repos', { recursive: true })
for (const { slug, link } of projects) {
  const folder = mkdtempSync(path.join(tmpdir(), 'repo-'))
  try {
    git(folder, 'clone', '-q', '--depth', '1', `${link}.git`, '.')
    const listed = git(folder, 'ls-tree', '-r', '-l', 'HEAD')
      .trim()
      .split('\n')
      .map((line) => line.match(/^\S+ \S+ \S+\s+(\S+)\t(.*)$/).slice(1))
      .map(([size, file]) => [file.replace(/^"|"$/g, ''), Number(size) || 0])
      .filter(([file]) => !hidden.test(file))
    const tree = buildTree(listed.map(([file]) => file))
    const own = listed.filter(([file]) => !/glibc|node_modules/.test(file))
    const readme = listed.map(([file]) => file).find((file) => /^readme\.md$/i.test(file))
    const data = {
      updated: git(folder, 'log', '-1', '--format=%cs').trim(),
      commits: countCommits(link),
      languages: countLanguages(own, !own.some(([file]) => file.endsWith('.cpp'))),
      tree,
      readme: readme ? renderReadme(readFileSync(path.join(folder, readme), 'utf8'), link) : '',
    }
    writeFileSync(`public/repos/${slug}.json`, `${JSON.stringify(data)}\n`)
    console.log(slug, tree.count, 'files', data.languages.map((l) => l.join(' ')).join(', '))
  } finally {
    rmSync(folder, { recursive: true, force: true })
  }
}

const get = async (url) => {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status} ${url}`)
  return response.json()
}
const articles = []
for (const { id } of await get('https://dev.to/api/articles?username=priyanshukumarsinha&per_page=100')) {
  const { title, tags, body_markdown, published_at } = await get(`https://dev.to/api/articles/${id}`)
  articles.push({
    title,
    date: published_at.slice(0, 10),
    href: `https://repeat-seven.vercel.app/${id}`,
    projects: projects.filter((project) => matches(project, `${title} ${tags} ${body_markdown}`)).map(({ slug }) => slug),
  })
}
writeFileSync('src/data/articles.json', `${JSON.stringify(articles, null, 2)}\n`)
console.log(articles.map(({ title, projects }) => `${title.slice(0, 40)}: ${projects}`).join('\n'))

// LinkedIn has no feed of its own for a personal profile, so this one is made by SociableKIT
const feed = 'https://data.accentapi.com/feed/25738120.json'

// Posts use bold and italic letters from the maths part of Unicode. NFKC turns them into normal ones,
// so that they can be searched, and read out loud
const plain = (html) =>
  html
    .replace(/<br\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .normalize('NFKC')
    .replace(/[ \t]+/g, ' ')
    .replace(/ (?=[.,!?\n])/g, '')
    .trim()

const shorten = (text, length) => (text.length <= length ? text : `${text.slice(0, text.lastIndexOf(' ', length)).replace(/[.,;:]$/, '')}…`)

try {
  const { posts } = await get(feed)
  const own = posts.filter(({ id, reposted }) => /^\d+$/.test(id) && reposted !== '1')
  if (own.length === 0) throw new Error('the feed has no posts')
  const saved = own
    .map(({ id, description, post_date, likes_count }) => {
      const text = plain(description)
      const [title, ...rest] = text.split('\n').filter((line) => line.trim())
      return {
        title: shorten(title, 110),
        // a quote at the start says nothing about the post
        text: shorten(rest.filter((line) => !/^["“]/.test(line)).join(' '), 180),
        // the day in India
        date: new Date(new Date(post_date).getTime() + 5.5 * 3600 * 1000).toISOString().slice(0, 10),
        href: `https://www.linkedin.com/feed/update/urn:li:activity:${id}/`,
        likes: Number(likes_count) || 0,
        projects: projects.filter((project) => matches(project, text)).map(({ slug }) => slug),
      }
    })
    .sort((a, b) => b.date.localeCompare(a.date))
  writeFileSync('src/data/posts.json', `${JSON.stringify(saved, null, 2)}\n`)
  console.log(saved.map(({ title, projects }) => `LinkedIn: ${title.slice(0, 40)}: ${projects}`).join('\n'))
} catch (error) {
  // Someone else runs the feed, so when it is down the posts from last time stay
  console.error(`LinkedIn posts not updated: ${error.message}`)
}
