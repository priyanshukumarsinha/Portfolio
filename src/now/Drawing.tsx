import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { NowDrawing } from '../data/now'

const light = '#d4d4d4'
const dim = '#5a5a5a'

// All drawings share one 136 by 76 canvas, so they line up beside the headings

// Pieces going into place one at a time, with the last one still open
const pieces = [
  [30, 42],
  [68, 42],
  [106, 42],
  [30, 4],
  [68, 4],
]
const Blocks = () => (
  <>
    {pieces.map(([x, y], index) => (
      <motion.rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width="30"
        height="30"
        rx="5"
        fill={light}
        variants={{
          hidden: { opacity: 0, y: -14 },
          shown: { opacity: 1, y: 0, transition: { duration: 0.3, delay: 0.25 + index * 0.16, ease: 'easeOut' } },
        }}
      />
    ))}
    <motion.rect
      x="107.5"
      y="5.5"
      width="27"
      height="27"
      rx="4"
      fill="none"
      stroke={light}
      strokeWidth="3"
      strokeDasharray="6 5"
      variants={{
        hidden: { opacity: 0 },
        shown: { opacity: [0, 0.9, 0.35, 0.9, 0.5], transition: { duration: 2.2, delay: 1.1 } },
      }}
    />
  </>
)

// A binary tree that appears node by node, in level order
const nodes = [
  [68, 10],
  [32, 38],
  [104, 38],
  [10, 66],
  [50, 66],
  [86, 66],
  [126, 66],
]
const Tree = () => (
  <>
    {nodes.slice(1).map(([x, y], index) => {
      const [parentX, parentY] = nodes[Math.floor(index / 2)]
      return (
        <motion.path
          key={`${x}-${y}`}
          d={`M${parentX} ${parentY} L${x} ${y}`}
          stroke={dim}
          strokeWidth="3"
          fill="none"
          variants={{
            hidden: { pathLength: 0, opacity: 0 },
            shown: { pathLength: 1, opacity: 1, transition: { duration: 0.2, delay: 0.3 + index * 0.14 } },
          }}
        />
      )
    })}
    {nodes.map(([x, y], index) => (
      <motion.circle
        key={`${x}-${y}`}
        cx={x}
        cy={y}
        r="8"
        fill={light}
        variants={{
          hidden: { opacity: 0, scale: 0 },
          shown: { opacity: 1, scale: 1, transition: { duration: 0.25, delay: 0.25 + index * 0.14 } },
        }}
      />
    ))}
  </>
)

// An open book that turns two pages
const rightPage = 'M72 18 C84 8 112 8 132 13 V63 C112 58 84 58 72 68 Z'
const leftPage = 'M72 18 C60 8 32 8 12 13 V63 C32 58 60 58 72 68 Z'
const cover: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  shown: { pathLength: 1, opacity: 1, transition: { duration: 0.6, delay: 0.2 } },
}
const Book = () => (
  <>
    <motion.path d={leftPage} fill="none" stroke={light} strokeWidth="3" strokeLinejoin="round" variants={cover} />
    <motion.path d={rightPage} fill="none" stroke={light} strokeWidth="3" strokeLinejoin="round" variants={cover} />
    {[0, 1].map((page) => (
      <motion.path
        key={page}
        d={rightPage}
        fill="#0a0a0a"
        stroke={light}
        strokeWidth="3"
        strokeLinejoin="round"
        style={{ originX: 0 }}
        variants={{
          hidden: { scaleX: 1, opacity: 0 },
          shown: {
            scaleX: [1, -1],
            opacity: [0, 1, 1, 0],
            transition: { duration: 0.8, delay: 0.9 + page * 0.7, ease: 'easeInOut' },
          },
        }}
      />
    ))}
  </>
)

// Monday to Sunday: five days of training, two of rest
const days = [true, true, true, false, true, true, false]
const Week = () => (
  <>
    {days.map((trains, index) => (
      <motion.rect
        key={index}
        x={index * 20.5}
        y={trains ? 8 : 58}
        width="13"
        height={trains ? 62 : 12}
        rx="4"
        fill={trains ? light : dim}
        style={{ originY: 1 }}
        variants={{
          hidden: { scaleY: 0, opacity: 0 },
          shown: {
            scaleY: trains ? [0, 1.08, 1] : 1,
            opacity: 1,
            transition: { duration: 0.4, delay: 0.25 + index * 0.1, ease: 'easeOut' },
          },
        }}
      />
    ))}
  </>
)

const drawings: Record<NowDrawing, () => React.JSX.Element> = { blocks: Blocks, tree: Tree, book: Book, week: Week }

// Plays each time it scrolls into view
const Drawing = ({ name }: { name: NowDrawing }) => {
  const reduced = useReducedMotion()
  const Picture = drawings[name]

  return (
    <motion.svg
      viewBox="0 0 136 76"
      aria-hidden="true"
      className="h-8 w-auto shrink-0 overflow-visible"
      initial={reduced ? 'shown' : 'hidden'}
      whileInView="shown"
      viewport={{ once: reduced ?? false, amount: 0.8 }}
    >
      <Picture />
    </motion.svg>
  )
}

export default Drawing
