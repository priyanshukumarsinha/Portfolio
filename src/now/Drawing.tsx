import { motion, useReducedMotion } from 'motion/react'
import type { NowDrawing } from '../data/now'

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
        className="fill-mark"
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
      className="stroke-mark"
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
          className="stroke-mark-dim"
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
        className="fill-mark"
        variants={{
          hidden: { opacity: 0, scale: 0 },
          shown: { opacity: 1, scale: 1, transition: { duration: 0.25, delay: 0.25 + index * 0.14 } },
        }}
      />
    ))}
  </>
)

// A dumbbell that is lifted twice
const plates = [
  { x: 14, y: 20, height: 44 },
  { x: 28, y: 12, height: 60 },
  { x: 96, y: 12, height: 60 },
  { x: 110, y: 20, height: 44 },
]
const Dumbbell = () => (
  <motion.g
    variants={{
      hidden: { opacity: 0, y: 6, rotate: 0 },
      shown: {
        opacity: 1,
        y: [6, 6, -8, 4, -8, 0],
        rotate: [0, 0, -5, 0, 5, 0],
        transition: { duration: 2, delay: 0.2, ease: 'easeInOut', opacity: { duration: 0.3, delay: 0.2 } },
      },
    }}
  >
    <rect x="4" y="38" width="128" height="8" rx="4" className="fill-mark-dim" />
    {plates.map(({ x, y, height }) => (
      <rect key={x} x={x} y={y} width="12" height={height} rx="4" className="fill-mark" />
    ))}
  </motion.g>
)

const drawings: Record<NowDrawing, () => React.JSX.Element> = { blocks: Blocks, tree: Tree, dumbbell: Dumbbell }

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
