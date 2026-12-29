import { motion, useReducedMotion } from 'motion/react'

const paper = '#d4d4d4'
const ink = '#0a0a0a'

// Where each letter ends up: across, up, tilt and size
const letters = [
  { x: 46, y: 44, tilt: -16, size: 0.8 },
  { x: 98, y: 20, tilt: 10, size: 0.95 },
  { x: 154, y: 40, tilt: -6, size: 0.7 },
  { x: 204, y: 16, tilt: 14, size: 1 },
  { x: 262, y: 38, tilt: -12, size: 0.85 },
  { x: 314, y: 22, tilt: 8, size: 0.75 },
]
const start = { x: 180, y: 112 }

// Letters fly out of an open book and keep floating above it
const ReadingScene = () => {
  const reduced = useReducedMotion()

  return (
    <motion.svg
      viewBox="0 0 360 150"
      aria-hidden="true"
      className="mt-6 w-full max-w-md overflow-visible"
      initial={reduced ? 'shown' : 'hidden'}
      whileInView="shown"
      viewport={{ once: reduced ?? false, amount: 0.5 }}
    >
      {letters.map(({ x, y, tilt, size }, index) => (
        <motion.g
          key={x}
          variants={{
            hidden: { x: start.x, y: start.y, rotate: tilt * 6, scale: 0.1, opacity: 0 },
            shown: {
              x,
              y,
              rotate: tilt,
              scale: size,
              opacity: 1,
              transition: { duration: 1.1, delay: 0.6 + index * 0.13, ease: [0.2, 0.7, 0.3, 1] },
            },
          }}
        >
          {/* A slow drift, each letter at its own pace */}
          <motion.g
            animate={reduced ? undefined : { y: [0, -4, 0, 3, 0], rotate: [0, 2, 0, -2, 0] }}
            transition={{ duration: 5 + index * 0.7, repeat: 5, ease: 'easeInOut' }}
          >
            <rect x="-17" y="-11" width="34" height="22" rx="2" fill={paper} />
            <path d="M-16 -10 L0 3 L16 -10" fill="none" stroke={ink} strokeWidth="1.5" strokeLinejoin="round" />
          </motion.g>
        </motion.g>
      ))}

      {['M180 104 C158 92 118 92 92 98 V140 C118 134 158 134 180 146 Z', 'M180 104 C202 92 242 92 268 98 V140 C242 134 202 134 180 146 Z'].map(
        (page) => (
          <motion.path
            key={page}
            d={page}
            fill={ink}
            stroke={paper}
            strokeWidth="2"
            strokeLinejoin="round"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              shown: { pathLength: 1, opacity: 1, transition: { duration: 0.7, delay: 0.1 } },
            }}
          />
        ),
      )}
      {[108, 116, 124].map((y, index) => (
        <motion.g
          key={y}
          stroke="#5a5a5a"
          strokeWidth="2"
          strokeLinecap="round"
          variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { delay: 0.6 + index * 0.12 } } }}
        >
          <path d={`M106 ${y} C128 ${y - 4} 150 ${y - 3} 168 ${y + 4}`} fill="none" />
          <path d={`M254 ${y} C232 ${y - 4} 210 ${y - 3} 192 ${y + 4}`} fill="none" />
        </motion.g>
      ))}
    </motion.svg>
  )
}

export default ReadingScene
