import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'motion/react'

const light = '#d4d4d4'
const dim = '#4a4a4a'
const green = '#4ade80'

// Each drawing plays when it scrolls into view, and runs a few times
const Frame = ({ children }: { children: ReactNode }) => {
  const reduced = useReducedMotion()
  return (
    <motion.svg
      viewBox="0 0 200 100"
      aria-hidden="true"
      className="w-full"
      initial={reduced ? 'shown' : 'hidden'}
      whileInView="shown"
      viewport={{ once: reduced ?? false, amount: 0.6 }}
    >
      {children}
    </motion.svg>
  )
}

// Three separate pieces slide together into one page
const panels = [
  { x: 44, y: 24, width: 112, height: 14, from: { x: 0, y: -30 }, fill: dim },
  { x: 44, y: 42, width: 34, height: 44, from: { x: -50, y: 0 }, fill: light },
  { x: 82, y: 42, width: 74, height: 44, from: { x: 50, y: 0 }, fill: green },
]
export const Pieces = () => (
  <Frame>
    <rect x="38" y="10" width="124" height="82" rx="6" fill="none" stroke={dim} strokeWidth="2" />
    {[45, 51, 57].map((x) => (
      <circle key={x} cx={x} cy="17" r="1.8" fill={dim} />
    ))}
    {panels.map(({ x, y, width, height, from, fill }, index) => (
      <motion.rect
        key={x + y}
        x={x}
        y={y}
        width={width}
        height={height}
        rx="3"
        fill={fill}
        variants={{
          hidden: { opacity: 0, ...from },
          shown: {
            opacity: [0, 1, 1, 1],
            x: [from.x, 0, 0, 0],
            y: [from.y, 0, 0, 0],
            transition: { duration: 3.4, times: [0, 0.2, 0.9, 1], delay: 0.2 + index * 0.22, repeat: 3, ease: 'easeOut' },
          },
        }}
      />
    ))}
  </Frame>
)

// A message reaches the middle and is sent on to the right agent, a different one each time
const agents = [18, 50, 82]
const trip = 1.5
export const Router = () => (
  <Frame>
    {agents.map((y) => (
      <path key={y} d={`M92 50 C120 50 128 ${y} 156 ${y}`} fill="none" stroke={dim} strokeWidth="2" />
    ))}
    <path d="M36 50 H80" stroke={dim} strokeWidth="2" />
    <rect x="12" y="39" width="26" height="18" rx="5" fill={light} />
    <path d="M18 56 L18 63 L25 56 Z" fill={light} />
    <circle cx="86" cy="50" r="9" fill="#0a0a0a" stroke={light} strokeWidth="2" />
    {agents.map((y, index) => {
      const wait = { delay: 0.3 + index * trip, repeat: 2, repeatDelay: trip * 2 }
      return (
        <g key={y}>
          <circle cx="166" cy={y} r="10" fill="#0a0a0a" stroke={light} strokeWidth="2" />
          <motion.circle
            cx="166"
            cy={y}
            r="5"
            fill={green}
            variants={{
              hidden: { opacity: index === 1 ? 1 : 0.15 },
              shown: { opacity: [0.15, 0.15, 1, 0.15], transition: { duration: trip, times: [0, 0.6, 0.7, 1], ...wait } },
            }}
          />
          <motion.circle
            r="4"
            fill={green}
            variants={{
              hidden: { cx: 40, cy: 50, opacity: 0 },
              shown: {
                cx: [40, 86, 100, 128, 156],
                cy: [50, 50, 50, (50 + y) / 2, y],
                opacity: [0, 1, 1, 1, 0],
                transition: { duration: trip * 0.65, ...wait, repeatDelay: trip * 2.35, ease: 'linear' },
              },
            }}
          />
        </g>
      )
    })}
  </Frame>
)

// Lines of code become blocks on a timeline
const lines = [
  { y: 26, width: 42 },
  { y: 46, width: 30 },
  { y: 66, width: 48 },
]
const blocks = [
  { x: 104, y: 20, width: 26 },
  { x: 132, y: 40, width: 18 },
  { x: 152, y: 60, width: 32 },
  { x: 152, y: 20, width: 14 },
]
export const Compiler = () => (
  <Frame>
    {lines.map(({ y, width }, index) => (
      <motion.rect
        key={y}
        x="16"
        y={y}
        width={width}
        height="6"
        rx="3"
        fill={light}
        style={{ originX: 0 }}
        variants={{
          hidden: { scaleX: 0 },
          shown: {
            scaleX: [0, 1, 1, 1],
            transition: { duration: 3.6, times: [0, 0.12, 0.95, 1], delay: 0.2 + index * 0.2, repeat: 3 },
          },
        }}
      />
    ))}
    <path d="M76 49 H88 M84 45 L88 49 L84 53" fill="none" stroke={dim} strokeWidth="2" strokeLinecap="round" />
    <path d="M100 14 V84 H188" fill="none" stroke={dim} strokeWidth="2" strokeLinecap="round" />
    {blocks.map(({ x, y, width }, index) => (
      <motion.rect
        key={`${x}-${y}`}
        x={x}
        y={y}
        width={width}
        height="15"
        rx="3"
        fill={index === 2 ? green : light}
        style={{ originX: 0 }}
        variants={{
          hidden: { scaleX: 0 },
          shown: {
            scaleX: [0, 1, 1, 1],
            transition: { duration: 3.6, times: [0, 0.12, 0.95, 1], delay: 1 + index * 0.25, repeat: 3 },
          },
        }}
      />
    ))}
  </Frame>
)
