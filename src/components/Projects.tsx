import { motion } from 'motion/react'
import HeadingDiv from './HeadingDiv'
import Card from './Card'
import SectionContainer from './SectionContainer'
import { projects } from '@/data/projects'

const Projects = () => {
  return (
    <SectionContainer id="projects">
      <HeadingDiv
        heading="Featured Projects"
        moreTitle="View all"
        moreLink="https://github.com/priyanshukumarsinha"
      />

      <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
        {projects.map((project, idx) => (
          <motion.div
            key={project.title}
            className="h-full"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: (idx % 2) * 0.08 }}
            viewport={{ once: true }}
          >
            <Card project={project} />
          </motion.div>
        ))}
      </div>

      {/* A plain page in public/mini-apps, so it is an ordinary link */}
      <a
        href="/mini-apps/index.html"
        className="mt-6 inline-block text-foreground-soft underline underline-offset-4 decoration-border-hover hover:decoration-foreground hover:text-foreground-strong transition-all"
      >
        Try my mini apps
      </a>
    </SectionContainer>
  )
}

export default Projects
