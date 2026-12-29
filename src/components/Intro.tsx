import { motion } from 'motion/react'
import SectionContainer from './SectionContainer'

const line = 'I design and build Agentic AI systems and interfaces for banks.'
const highlight = ['Agentic', 'AI']

const focus = [
  { name: 'Agentic AI', tools: 'LangChain, Langflow, RAG' },
  { name: 'Agent interfaces', tools: 'AG-UI, A2UI, React' },
  { name: 'Micro frontends', tools: 'TypeScript, BFF, shared SDK' },
  { name: 'Compilers', tools: 'C++, parsing, scheduling' },
]

const Intro = () => {
  return (
    <SectionContainer>
      {/* The sentence lights up word by word */}
      <motion.p
        className="max-w-2xl text-balance text-xl md:text-3xl font-medium leading-snug md:leading-snug tracking-tight text-white"
        initial="hidden"
        whileInView="shown"
        variants={{ shown: { transition: { staggerChildren: 0.05, delayChildren: 0.4 } } }}
        viewport={{ once: true, amount: 0.5 }}
      >
        {line.split(' ').map((word, index) => (
          <motion.span
            key={index}
            className={highlight.includes(word) ? 'font-semibold text-green-400' : undefined}
            variants={{ hidden: { opacity: 0.2 }, shown: { opacity: 1 } }}
          >
            {word}{' '}
          </motion.span>
        ))}
      </motion.p>

      <motion.dl
        className="mt-8 md:mt-10"
        initial="hidden"
        whileInView="shown"
        variants={{ shown: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } } }}
        viewport={{ once: true, amount: 0.3 }}
      >
        {focus.map(({ name, tools }) => (
          <div key={name} className="relative flex items-baseline justify-between gap-6 py-3.5 md:py-4">
            {/* Each line draws itself from the left */}
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px origin-left bg-white/12"
              variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1, transition: { duration: 0.7, ease: 'easeOut' } } }}
            />
            <motion.dt
              className="shrink-0 text-base md:text-lg font-medium text-white"
              variants={{ hidden: { opacity: 0, y: 8 }, shown: { opacity: 1, y: 0, transition: { duration: 0.4 } } }}
            >
              {name}
            </motion.dt>
            <motion.dd
              className="text-right text-sm md:text-base text-white/60"
              variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: 0.5, delay: 0.15 } } }}
            >
              {tools}
            </motion.dd>
          </div>
        ))}
      </motion.dl>
    </SectionContainer>
  )
}

export default Intro
