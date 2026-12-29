import { motion } from 'motion/react'

// One mark for each chapter. The one I am on is green
const Chapters = ({ number, total, name }: { number: number; total: number; name: string }) => (
  <div className="mt-6">
    <motion.div
      aria-hidden="true"
      className="flex gap-1"
      initial="hidden"
      whileInView="shown"
      variants={{ shown: { transition: { staggerChildren: 0.04, delayChildren: 0.2 } } }}
      viewport={{ once: true, amount: 0.8 }}
    >
      {Array.from({ length: total }, (_, index) => (
        <motion.span
          key={index}
          className={`h-1.5 flex-1 origin-bottom rounded-full ${
            index + 1 < number ? 'bg-white/80' : index + 1 === number ? 'bg-green-400' : 'bg-white/15'
          }`}
          variants={{ hidden: { opacity: 0, scaleY: 0 }, shown: { opacity: 1, scaleY: 1 } }}
        />
      ))}
    </motion.div>
    <p className="mt-3 text-sm text-white/60">
      Chapter {number} of {total}: <span className="text-white/90">{name}</span>
    </p>
  </div>
)

export default Chapters
