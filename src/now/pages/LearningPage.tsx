import { motion } from 'motion/react'
import { current, goal, solved, topics } from '../../data/learning'
import Count from '../Count'
import { linkClass } from '../styles'
import { Reveal } from '../ui'
import Page from './Page'

const done = topics.reduce((sum, [, count]) => sum + count, 0)
const total = topics.reduce((sum, [, , count]) => sum + count, 0)

const LearningPage = () => (
  <Page title="Learning" intro={`Data structures and algorithms, one topic at a time, from ${goal}.`}>
    <Reveal className="mt-12">
      <p className="text-sm text-white/70">
        <span className="mb-1 block text-4xl md:text-5xl font-semibold tracking-tight text-white">
          <Count to={done} />
        </span>
        of {total} done
      </p>
    </Reveal>

    <section className="mt-16">
      <h2 className="text-lg md:text-xl font-semibold text-white">Topic by topic</h2>
      <ul className="mt-6 space-y-4">
        {topics.map(([name, count, all]) => (
          <li key={name}>
            <p className="flex justify-between gap-4 text-sm md:text-base">
              <span className={count ? 'text-white/90' : 'text-white/60'}>
                {name}
                {name === current && <span className="ml-3 text-sm text-green-400">Now</span>}
              </span>
              <span className="text-white/60 tabular-nums">
                {count} of {all}
              </span>
            </p>
            <div aria-hidden="true" className="mt-2 h-1 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={`h-1 origin-left rounded-full ${name === current ? 'bg-green-400' : 'bg-white/80'}`}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: count / all }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                viewport={{ once: true }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>

    <section className="mt-16">
      <h2 className="text-lg md:text-xl font-semibold text-white">{current} so far</h2>
      <p className="mt-2 text-base leading-relaxed text-white/70">
        What I have solved, and the one idea I want to remember from each.
      </p>
      <ol className="mt-6">
        {solved.map(({ name, idea, href }) => (
          <li key={name}>
            <Reveal className="grid gap-1 border-t border-white/10 py-4 md:grid-cols-[14rem_1fr] md:gap-6">
              <p className="text-base font-medium text-white">
                {href ? (
                  <a href={href} className="group">
                    <span className={linkClass}>{name}</span>
                  </a>
                ) : (
                  name
                )}
              </p>
              <p className="text-base leading-relaxed text-white/70">{idea}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  </Page>
)

export default LearningPage
