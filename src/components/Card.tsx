import { useState } from 'react'
import { motion } from 'motion/react'
import type { Project } from '@/data/projects'
import ProjectPhoto from './ProjectPhoto'

const Card = ({ project }: { project: Project }) => {
  const [active, setActive] = useState(false)
  const isOutside = project.action?.href.startsWith('http')

  return (
    <motion.article
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={() => setActive(true)}
      onBlur={() => setActive(false)}
      className="group relative w-full h-full flex flex-col border border-border rounded-lg overflow-hidden bg-gradient-to-br from-surface to-transparent hover:border-border-hover has-focus-visible:border-ring transition-colors duration-300"
    >
      <div className="relative overflow-hidden aspect-[16/8] bg-gradient-to-br from-surface-strong to-transparent">
        {/* The photo settles into place as the card arrives */}
        <motion.div
          className="h-full"
          initial={{ scale: 1.12 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 0.9, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          <ProjectPhoto project={project} active={active} />
        </motion.div>
      </div>

      <div className="p-4 md:p-5 flex flex-col gap-2 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0">
            <h3 className="text-base md:text-lg font-semibold text-foreground">
              {/* The link covers the whole card */}
              <a href={`/projects/${project.slug}/`} className="outline-none after:absolute after:inset-0">
                {project.title}
              </a>
            </h3>
            {project.status && (
              <span className="px-2 py-0.5 rounded-full border border-border text-xs text-foreground-muted">{project.status}</span>
            )}
          </div>
          {project.action && (
            <a
              href={project.action.href}
              target={isOutside ? '_blank' : undefined}
              rel={isOutside ? 'noreferrer' : undefined}
              aria-label={`${project.action.label}: ${project.title}`}
              className="relative z-10 shrink-0 px-3 py-1 rounded-md border border-border text-sm text-foreground-soft hover:text-foreground hover:border-border-hover transition-colors"
            >
              {project.action.label}
            </a>
          )}
        </div>
        <p className="text-sm text-foreground-muted">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 pt-2 mt-auto">
          {project.tags.map((tag) => (
            <span key={tag} className="inline-flex px-2 py-1 rounded-sm bg-surface border border-border text-xs text-foreground-muted">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  )
}

export default Card
