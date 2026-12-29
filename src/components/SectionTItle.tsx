import { type ReactNode } from 'react'
import { motion } from 'motion/react'

// The words rise from behind an edge. The outer span is the one watched,
// because words that are fully hidden never count as in view
const SectionTItle = ({ children }: { children: ReactNode }) => {
  return (
    <motion.span
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, amount: 0.8 }}
      className="mb-5 md:mb-7 block overflow-hidden pb-1 text-xl md:text-2xl font-bold tracking-tight text-foreground opacity-90"
    >
      <motion.span
        className="block"
        variants={{
          hidden: { y: '110%' },
          shown: { y: 0, transition: { duration: 0.55, ease: [0.2, 0.7, 0.2, 1] } },
        }}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}

export default SectionTItle
