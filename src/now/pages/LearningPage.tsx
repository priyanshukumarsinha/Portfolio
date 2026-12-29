import { motion } from 'motion/react'
import { current, solved, topics } from '../../data/learning'
import Count from '../Count'
import { Reveal } from '../ui'
import Page from './Page'
import SolvedTree from './SolvedTree'

const done = topics.reduce((sum, [, count]) => sum + count, 0)
const total = topics.reduce((sum, [, , count]) => sum + count, 0)
const [, currentDone, currentTotal] = topics.find(([name]) => name === current)!

const LearningPage = () => (
  <Page title="Learning" intro="Striver's A2Z sheet, one topic at a time.">
    <Reveal className="mt-10">
      <p className="text-sm text-foreground-soft">
        <span className="mb-1 block text-5xl md:text-7xl font-semibold tracking-tight text-foreground">
          <Count to={done} />
        </span>
        of {total} solved
      </p>
    </Reveal>

    <section className="mt-14">
      <h2 className="flex items-baseline justify-between text-lg md:text-xl font-semibold text-foreground">
        {current}
        <span className="text-sm font-normal text-foreground-muted">
          {currentDone} of {currentTotal}
        </span>
      </h2>
      <div className="mt-4">
        <SolvedTree total={currentTotal} solved={solved} />
      </div>
    </section>

    <section className="mt-14">
      <h2 className="text-lg md:text-xl font-semibold text-foreground">All topics</h2>
      {/* Each tile fills up from the bottom */}
      <motion.ul
        className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3"
        initial="hidden"
        whileInView="shown"
        variants={{ shown: { transition: { staggerChildren: 0.04 } } }}
        viewport={{ once: true, amount: 0.1 }}
      >
        {topics.map(([name, count, all]) => (
          <li key={name} className="relative flex h-24 flex-col justify-between overflow-hidden rounded-lg border border-border p-3">
            <motion.span
              aria-hidden="true"
              className={`absolute inset-0 origin-bottom ${name === current ? 'bg-highlight/25' : 'bg-surface-strong'}`}
              variants={{ hidden: { scaleY: 0 }, shown: { scaleY: count / all, transition: { duration: 0.8, ease: 'easeOut' } } }}
            />
            <span className="relative text-sm font-medium leading-tight text-foreground">{name}</span>
            <span className="relative text-sm text-foreground-soft tabular-nums">
              {count}
              <span className="sr-only"> of </span>
              <span aria-hidden="true">/</span>
              {all}
            </span>
          </li>
        ))}
      </motion.ul>
    </section>
  </Page>
)

export default LearningPage
