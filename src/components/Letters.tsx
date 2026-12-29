import { motion } from 'motion/react'

// Text that comes in letter by letter. Words stay whole when the line wraps
const Letters = ({ text }: { text: string }) => {
  const words = text.split(' ')
  const starts = words.map((_, index) => words.slice(0, index).join('').length)

  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="flex flex-wrap gap-x-[0.25em]">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="flex">
            {[...word].map((letter, index) => (
              <motion.span
                key={index}
                className="inline-block"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + ((starts[wordIndex] + index) * 0.4) / text.length,
                  ease: 'easeOut',
                }}
              >
                {letter}
              </motion.span>
            ))}
          </span>
        ))}
      </span>
    </>
  )
}

export default Letters
