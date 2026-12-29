import articles from './articles.json' with { type: 'json' }
import { posts } from './linkedin.ts'
import { matches, type Project } from './projects.ts'

export interface Writing {
  title: string
  date: string
  href: string
  from: 'Article' | 'LinkedIn'
}

const newestFirst = (a: Writing, b: Writing) => b.date.localeCompare(a.date)
const firstLine = (text: string) => text.trim().split('\n')[0]

// What I wrote that names this project
export const writingAbout = (project: Project): Writing[] =>
  [
    ...articles
      .filter(({ projects }) => (projects as string[]).includes(project.slug))
      .map(({ title, date, href }) => ({ title, date, href, from: 'Article' as const })),
    ...posts
      .filter(({ text }) => matches(project, text))
      .map(({ text, date, href }) => ({ title: firstLine(text), date, href, from: 'LinkedIn' as const })),
  ].sort(newestFirst)

// A few other articles, for the end of a project page
export const otherArticles = (project: Project, count: number): Writing[] =>
  articles
    .filter(({ projects }) => !(projects as string[]).includes(project.slug))
    .map(({ title, date, href }) => ({ title, date, href, from: 'Article' as const }))
    .sort(newestFirst)
    .slice(0, count)
