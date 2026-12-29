import { motion } from 'motion/react'
import { BookOpenText, Calculator, LayoutGrid, MessageSquareText, Package, Radio, Waypoints, type LucideIcon } from 'lucide-react'
import HeadingDiv from './HeadingDiv'
import SectionContainer from './SectionContainer'

interface Job {
  role: string
  period: string
  isCurrent?: boolean
  // one line each, in the words of the resume, which has the full story
  work: { icon: LucideIcon; text: string }[]
}

const company = 'EdgeVerve Systems'

const jobs: Job[] = [
  {
    role: 'Product Engineer',
    period: 'Aug 2026 – Present',
    isCurrent: true,
    work: [
      { icon: Waypoints, text: 'Developed an intent classification agent for a banking chatbot' },
      { icon: BookOpenText, text: 'Built a RAG assistant for front-end teams of 100+ members' },
      { icon: Radio, text: 'Migrated the chatbot to AG-UI and integrated A2UI' },
      { icon: LayoutGrid, text: 'Developed a micro frontend proof of concept' },
    ],
  },
  {
    role: 'Product Engineer Intern',
    period: 'Feb – Jul 2026',
    work: [
      { icon: MessageSquareText, text: 'Developed a conversational AI agent for Ladder CDs, demonstrated to banks' },
      { icon: Calculator, text: 'Engineered the APY and deposit allocation service' },
      { icon: Package, text: 'Extracted the web chat into a standalone package' },
    ],
  },
]

const Experience = () => {
  return (
    <SectionContainer id="experience">
      <HeadingDiv
        heading="Experience"
        moreTitle="Resume"
        moreLink="https://priyanshukumarsinha.github.io/priyanshukumarsinha/PriyanshuKumarSinha.pdf"
      />
      <ol className="relative">
        {/* The line draws itself downwards, through both jobs */}
        <motion.span
          aria-hidden="true"
          className="absolute left-[5px] top-2 bottom-0 w-0.5 origin-top bg-border-strong"
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.1 }}
        />
        {jobs.map(({ role, period, isCurrent, work }) => (
          <motion.li
            key={role}
            className="relative pb-10 pl-8 last:pb-0"
            initial="hidden"
            whileInView="shown"
            variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
            viewport={{ once: true, amount: 0.2 }}
          >
            <motion.span
              aria-hidden="true"
              className={`absolute left-0 top-2 size-3 rounded-full ring-4 ring-background ${isCurrent ? 'bg-highlight' : 'bg-foreground-muted'}`}
              variants={{ hidden: { scale: 0 }, shown: { scale: 1, transition: { type: 'spring', bounce: 0.5, duration: 0.6 } } }}
            />
            <h3 className="text-lg md:text-xl font-semibold text-foreground">{role}</h3>
            <p className="mt-1 text-sm text-foreground-muted">
              {company}, {period}
            </p>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {work.map(({ icon: Icon, text }) => (
                <motion.li
                  key={text}
                  className="group flex items-center gap-3 rounded-lg border border-border bg-gradient-to-br from-surface to-transparent p-3 text-sm md:text-base text-foreground-soft transition-colors hover:border-border-hover"
                  variants={{ hidden: { opacity: 0, x: -12 }, shown: { opacity: 1, x: 0, transition: { duration: 0.4 } } }}
                >
                  <motion.span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-md bg-surface text-foreground"
                    variants={{
                      hidden: { scale: 0.4, rotate: -30 },
                      shown: { scale: 1, rotate: 0, transition: { type: 'spring', bounce: 0.5, duration: 0.7, delay: 0.1 } },
                    }}
                  >
                    <Icon className="size-4.5 transition-transform group-hover:scale-115" />
                  </motion.span>
                  <span className="text-pretty">{text}</span>
                </motion.li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </SectionContainer>
  )
}

export default Experience
