import { motion } from 'motion/react'
import type { NowItem } from '../data/now'

const row = {
  hidden: { opacity: 0, x: -8 },
  shown: { opacity: 1, x: 0, transition: { duration: 0.35, ease: 'easeOut' } },
} as const

// The days come in one after another when the list scrolls into view
const WeekPlan = ({ week }: { week: NonNullable<NowItem['week']> }) => (
  <motion.dl
    className="mt-5 text-sm md:text-base"
    initial="hidden"
    whileInView="shown"
    variants={{ shown: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } } }}
    viewport={{ once: true, amount: 0.2 }}
  >
    {week.map(({ day, plan, rest }) => (
      <motion.div key={day} variants={row} className="grid grid-cols-[7rem_1fr] py-1.5">
        <dt className="text-white/60">{day}</dt>
        <dd className={rest ? 'text-white/60' : 'text-white/90'}>{plan}</dd>
      </motion.div>
    ))}
  </motion.dl>
)

export default WeekPlan
