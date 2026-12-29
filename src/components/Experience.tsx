import { motion } from 'motion/react'
import { BookOpenText, Calculator, LayoutGrid, MessageSquareText, Package, Radio, Waypoints, type LucideIcon } from 'lucide-react'
import HeadingDiv from './HeadingDiv'
import SectionContainer from './SectionContainer'

interface Job {
  role: string
  period: string
  isCurrent?: boolean
  // a few words each. The full story is in the resume
  work: { icon: LucideIcon; text: string }[]
}

const company = 'EdgeVerve Systems'

const jobs: Job[] = [
  {
    role: 'Product Engineer',
    period: 'Aug 2026 – Present',
    isCurrent: true,
    work: [
      { icon: LayoutGrid, text: 'Many apps, one page' },
      { icon: Waypoints, text: 'An agent that routes requests' },
      { icon: BookOpenText, text: 'Answers from our own docs, for teams of 100+' },
      { icon: Radio, text: 'Agents that show real UI' },
    ],
  },
  {
    role: 'Product Engineer Intern',
    period: 'Feb – Jul 2026',
    work: [
      { icon: MessageSquareText, text: 'A deposit agent, demoed to banks' },
      { icon: Calculator, text: 'The service behind its numbers' },
      { icon: Package, text: 'Web chat as its own package' },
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
          className="absolute left-[5px] top-2 bottom-0 w-0.5 origin-top bg-white/20"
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
              className={`absolute left-0 top-2 size-3 rounded-full ring-4 ring-[#0a0a0a] ${isCurrent ? 'bg-green-400' : 'bg-white/60'}`}
              variants={{ hidden: { scale: 0 }, shown: { scale: 1, transition: { type: 'spring', bounce: 0.5, duration: 0.6 } } }}
            />
            <h3 className="text-lg md:text-xl font-semibold text-white">{role}</h3>
            <p className="mt-1 text-sm text-white/60">
              {company}, {period}
            </p>
            <ul className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {work.map(({ icon: Icon, text }) => (
                <motion.li
                  key={text}
                  className="group flex items-center gap-3 rounded-lg border border-white/10 bg-gradient-to-br from-white/4 to-transparent p-3 text-sm md:text-base text-white/80 transition-colors hover:border-white/20"
                  variants={{ hidden: { opacity: 0, x: -12 }, shown: { opacity: 1, x: 0, transition: { duration: 0.4 } } }}
                >
                  <motion.span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-md bg-white/8 text-white"
                    variants={{
                      hidden: { scale: 0.4, rotate: -30 },
                      shown: { scale: 1, rotate: 0, transition: { type: 'spring', bounce: 0.5, duration: 0.7, delay: 0.1 } },
                    }}
                  >
                    <Icon className="size-4.5 transition-transform group-hover:scale-115" />
                  </motion.span>
                  {text}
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
