import { motion } from 'motion/react'
import SectionContainer from './SectionContainer'
import { Compiler, Pieces, Router } from './WorkDrawings'

const line = 'I build banking apps and the AI agents behind them.'

const work = [
  { name: 'Micro frontends', Drawing: Pieces },
  { name: 'AI agents', Drawing: Router },
  { name: 'Small languages', Drawing: Compiler },
]

const Intro = () => {
  return (
    <SectionContainer>
      {/* The sentence lights up word by word */}
      <motion.p
        className="max-w-xl text-2xl md:text-4xl font-semibold leading-snug tracking-tight text-white"
        initial="hidden"
        whileInView="shown"
        variants={{ shown: { transition: { staggerChildren: 0.07, delayChildren: 0.4 } } }}
        viewport={{ once: true, amount: 0.5 }}
      >
        {line.split(' ').map((word, index) => (
          <motion.span key={index} variants={{ hidden: { opacity: 0.2 }, shown: { opacity: 1 } }}>
            {word}{' '}
          </motion.span>
        ))}
      </motion.p>

      <ul className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {work.map(({ name, Drawing }, index) => (
          <motion.li
            key={name}
            className="rounded-lg border border-white/10 bg-gradient-to-br from-white/4 to-transparent p-4 flex items-center gap-5 sm:block"
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: index * 0.08 }}
            viewport={{ once: true }}
          >
            <div className="w-32 shrink-0 sm:w-full">
              <Drawing />
            </div>
            <p className="text-base font-medium text-white/80 sm:mt-3 sm:text-center">{name}</p>
          </motion.li>
        ))}
      </ul>
    </SectionContainer>
  )
}

export default Intro
