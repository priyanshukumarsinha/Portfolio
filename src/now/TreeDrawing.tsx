import { motion, useReducedMotion } from 'motion/react'

// Seven nodes, numbered in the order that level order visits them
const nodes = [
  { x: 80, y: 12 },
  { x: 44, y: 40 },
  { x: 116, y: 40 },
  { x: 22, y: 68 },
  { x: 62, y: 68 },
  { x: 98, y: 68 },
  { x: 138, y: 68 },
]

const step = 0.12

// A small binary tree beside the heading. It appears node by node, in level order
const TreeDrawing = () => {
  const reduced = useReducedMotion()

  return (
    <motion.svg
      viewBox="12 2 136 76"
      aria-hidden="true"
      className="h-8 w-auto shrink-0"
      initial={reduced ? 'shown' : 'hidden'}
      whileInView="shown"
      viewport={{ once: true, amount: 0.8 }}
    >
      {nodes.slice(1).map((node, index) => {
        const parent = nodes[Math.floor(index / 2)]
        return (
          <motion.path
            key={`${node.x}-${node.y}`}
            d={`M${parent.x} ${parent.y} L${node.x} ${node.y}`}
            stroke="#5a5a5a"
            strokeWidth="3"
            fill="none"
            variants={{
              hidden: { pathLength: 0, opacity: 0 },
              shown: { pathLength: 1, opacity: 1, transition: { duration: 0.2, delay: 0.3 + index * step } },
            }}
          />
        )
      })}
      {nodes.map((node, index) => (
        <motion.circle
          key={`${node.x}-${node.y}`}
          cx={node.x}
          cy={node.y}
          r="8"
          fill="#d4d4d4"
          variants={{
            hidden: { opacity: 0, scale: 0 },
            shown: { opacity: 1, scale: 1, transition: { duration: 0.25, delay: 0.25 + index * step } },
          }}
        />
      ))}
    </motion.svg>
  )
}

export default TreeDrawing
