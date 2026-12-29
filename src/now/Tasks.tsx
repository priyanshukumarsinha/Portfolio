import { motion } from 'motion/react'
import type { NowItem } from '../data/now'

const row = {
  hidden: { opacity: 0, x: -8 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
} as const

const ring = {
  hidden: { pathLength: 0 },
  shown: { pathLength: 1, transition: { duration: 0.5, delay: 0.15 } },
}

// The fixes in progress. An open one has an empty ring, a finished one gets a tick
const Tasks = ({ tasks }: { tasks: NonNullable<NowItem['tasks']> }) => (
  <>
    <p id="fixing-now" className="mt-6 text-sm text-foreground-muted">
      Fixing now
    </p>
    <motion.ul
      aria-labelledby="fixing-now"
      className="mt-3 space-y-3 text-sm md:text-base"
      initial="hidden"
      whileInView="shown"
      variants={{ shown: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } } }}
      viewport={{ once: true, amount: 0.2 }}
    >
      {tasks.map(({ text, done }) => (
        <motion.li key={text} variants={row} className={`flex gap-3 ${done ? 'text-foreground-muted' : 'text-foreground-strong'}`}>
          <svg viewBox="0 0 16 16" aria-hidden="true" className="mt-0.5 md:mt-1 size-4 shrink-0">
            <motion.circle cx="8" cy="8" r="6.5" fill="none" className="stroke-foreground-faint" strokeWidth="1.5" strokeLinecap="round" variants={ring} />
            {done && <motion.path d="M5 8.2 L7.2 10.4 L11 6" fill="none" className="stroke-highlight" strokeWidth="1.5" variants={ring} />}
          </svg>
          <span>
            {text}
            {done && <span className="sr-only"> (done)</span>}
          </span>
        </motion.li>
      ))}
    </motion.ul>
  </>
)

export default Tasks
