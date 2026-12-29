import { useEffect, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import { FiGithub } from 'react-icons/fi'
import { FaLinkedin, FaRegNewspaper } from 'react-icons/fa6'
import { projects } from '../data/projects'
import { otherArticles, writingAbout, type Writing } from '../data/writing'
import { BackLink, MoreLink, Reveal, Title } from '../now/ui'
import Commits from './Commits'
import Player from './Player'
import Tree, { type Folder } from './Tree'
import DockElement from '../DockElement'

interface Repository {
  updated: string
  // [month, commits], only the months that have any
  commits: [string, number][]
  languages: [string, number][]
  tree: Folder
  // made from the README by scripts/content.mjs, which drops any HTML in it
  readme: string
}

const day = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

const heading = 'text-lg md:text-xl font-semibold text-foreground'
const shades = ['bg-highlight', 'bg-mark', 'bg-mark-dim', 'bg-mark-off']

const WritingList = ({ items }: { items: Writing[] }) => (
  <ul className="mt-4 grid gap-3">
    {items.map(({ title, date, href, from }) => (
      <li key={href}>
        <a
          href={href}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-4 rounded-lg border border-border bg-gradient-to-br from-surface to-transparent p-4 transition-colors hover:border-border-hover"
        >
          <span aria-hidden="true" className="text-lg text-foreground-muted transition-transform group-hover:scale-115">
            {from === 'LinkedIn' ? <FaLinkedin /> : <FaRegNewspaper />}
          </span>
          <span className="min-w-0">
            <span className="line-clamp-2 text-base font-medium text-foreground">{title}</span>
            <span className="mt-0.5 block text-sm text-foreground-muted">
              {from}, {day(date)}
            </span>
          </span>
        </a>
      </li>
    ))}
  </ul>
)

const ProjectPage = () => {
  const slug = window.location.pathname.split('/').filter(Boolean)[1]
  const index = projects.findIndex((project) => project.slug === slug)
  const project = projects[index]
  const [repository, setRepository] = useState<Repository | null>(null)

  useEffect(() => {
    if (!project) {
      // /projects/ by itself has nothing to show, so go to the list on the home page
      window.location.replace('/#projects')
      return
    }
    fetch(`/repos/${project.slug}.json`)
      .then((response) => (response.ok ? response.json() : null))
      .then(setRepository)
      .catch(() => {})
  }, [project])

  if (!project) return null

  const { title, description, status, action, link, tags, details } = project
  const isOutside = action?.href.startsWith('http')
  const about = writingAbout(project)
  const others = otherArticles(project, 3)
  const next = projects[(index + 1) % projects.length]

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-3xl px-6 md:px-8 pt-12 md:pt-20 pb-40">
          <BackLink href="/#projects">Projects</BackLink>
          <Title text={title}>
            {status && <span className="rounded-full border border-border-strong px-3 py-1 text-xs md:text-sm font-normal tracking-normal text-foreground-soft">{status}</span>}
          </Title>
          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.25 }}>
            <p className="mt-4 text-base md:text-lg text-foreground-soft">{description}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {action && (
                <a
                  href={action.href}
                  target={isOutside ? '_blank' : undefined}
                  rel={isOutside ? 'noreferrer' : undefined}
                  className="rounded-lg bg-primary px-5 py-2.5 text-sm md:text-base font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  {action.label}
                </a>
              )}
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border-strong px-5 py-2.5 text-sm md:text-base font-medium text-foreground transition-colors hover:border-border-hover hover:bg-surface"
              >
                <FiGithub aria-hidden="true" />
                GitHub
              </a>
            </div>
            <div className="mt-10">
              <Player project={project} />
            </div>
          </motion.div>

          <section className="mt-14">
            <h2 className={heading}>How it works</h2>
            <ul className="mt-4 space-y-3">
              {details.map((detail) => (
                <li key={detail}>
                  <Reveal className="flex gap-4 text-base leading-relaxed text-foreground-soft">
                    <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-highlight" />
                    {detail}
                  </Reveal>
                </li>
              ))}
            </ul>
            <p className="mt-6 flex flex-wrap gap-2">
              {tags.map((tag) => (
                <span key={tag} className="rounded-md border border-border bg-surface px-2.5 py-1 text-sm text-foreground-soft">
                  {tag}
                </span>
              ))}
            </p>
          </section>

          {repository && (
            <section className="mt-14">
              <h2 className={heading}>GitHub activity</h2>
              <Reveal className="mt-4">
                <Commits commits={repository.commits} />
              </Reveal>
            </section>
          )}

          {repository && (
            <section className="mt-14">
              <h2 className={heading}>What is inside</h2>
              <p className="mt-1 text-sm text-foreground-muted">
                {repository.tree.count.toLocaleString('en-IN')} files, last changed on {day(repository.updated)}
              </p>
              {/* The share of each language, by the size of its files */}
              <motion.div
                aria-hidden="true"
                className="mt-5 flex h-2 origin-left gap-0.5 overflow-hidden rounded-full"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                viewport={{ once: true }}
              >
                {repository.languages.slice(0, 4).map(([name, share], shade) => (
                  <span key={name} className={shades[shade]} style={{ flexGrow: share }} />
                ))}
              </motion.div>
              <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-foreground-soft">
                {repository.languages.slice(0, 4).map(([name, share], shade) => (
                  <li key={name} className="flex items-center gap-2">
                    <span aria-hidden="true" className={`size-2 rounded-full ${shades[shade]}`} />
                    {name} {share}%
                  </li>
                ))}
              </ul>
              <Reveal className="mt-6 rounded-lg border border-border p-2 md:p-3">
                <Tree folder={repository.tree} link={link} />
              </Reveal>
              {repository.readme && (
                <details className="group mt-4 rounded-lg border border-border">
                  <summary className="cursor-pointer px-4 py-3 text-base font-medium text-foreground-strong hover:text-foreground">Read the README</summary>
                  <div className="readme border-t border-border px-4 md:px-6 py-5" dangerouslySetInnerHTML={{ __html: repository.readme }} />
                </details>
              )}
            </section>
          )}

          {about.length > 0 && (
            <section className="mt-14">
              <h2 className={heading}>I wrote about it</h2>
              <WritingList items={about} />
            </section>
          )}
          <section className="mt-14">
            <h2 className={heading}>{about.length > 0 ? 'More to read' : 'From my blog'}</h2>
            <WritingList items={others} />
          </section>

          <div className="mt-14 border-t border-border pt-4">
            <MoreLink href={`/projects/${next.slug}/`}>Next: {next.title}</MoreLink>
          </div>
        </main>
        <DockElement />
      </div>
    </MotionConfig>
  )
}

export default ProjectPage
