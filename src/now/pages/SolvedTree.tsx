import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'motion/react'
import { linkClass } from '../styles'

interface Props {
  total: number
  solved: { name: string; href?: string }[]
}

const level = (index: number) => Math.floor(Math.log2(index + 1))
// Where a node sits, in percent, when the problems are laid out as a binary tree
const spot = (index: number, levels: number) => ({
  x: ((index + 2 - 2 ** level(index) - 0.5) / 2 ** level(index)) * 100,
  y: ((level(index) + 0.5) / levels) * 100,
})

// One node for each problem in the topic. The solved ones light up in level order,
// and pressing one says which problem it was
const SolvedTree = ({ total, solved }: Props) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.5 })
  const reduced = useReducedMotion()
  const last = solved.length - 1
  const [picked, setPicked] = useState<number | null>(null)
  const [walk, setWalk] = useState(-1)
  const levels = level(total - 1) + 1
  const reached = reduced ? last : walk
  const current = picked ?? Math.max(reached, 0)

  // Walk through the solved problems once
  useEffect(() => {
    if (!inView || reduced || walk >= last) return
    const timer = setTimeout(() => setWalk(walk + 1), walk < 0 ? 500 : 260)
    return () => clearTimeout(timer)
  }, [inView, reduced, walk, last])

  const { name, href } = solved[current]

  return (
    <div ref={ref}>
      <div className="relative h-72">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 size-full">
          {Array.from({ length: total - 1 }, (_, child) => {
            const from = spot(Math.floor(child / 2), levels)
            const to = spot(child + 1, levels)
            return (
              <path
                key={child}
                d={`M${from.x} ${from.y} L${to.x} ${to.y}`}
                stroke="#fff"
                strokeOpacity={child + 1 <= reached ? 0.5 : 0.15}
                strokeWidth="1.5"
                vectorEffect="non-scaling-stroke"
                className="transition-[stroke-opacity] duration-300"
              />
            )
          })}
        </svg>
        {Array.from({ length: total }, (_, index) => {
          const { x, y } = spot(index, levels)
          const place = { left: `${x}%`, top: `${y}%` }
          if (index > last)
            return (
              <span
                key={index}
                aria-hidden="true"
                className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/30 bg-[#0a0a0a]"
                style={place}
              />
            )
          return (
            <button
              key={index}
              type="button"
              aria-label={solved[index].name}
              aria-pressed={index === current}
              onClick={() => setPicked(index)}
              onPointerEnter={(event) => event.pointerType === 'mouse' && setPicked(index)}
              className="absolute grid size-9 -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white"
              style={place}
            >
              <motion.span
                className={`size-5 rounded-full ring-4 ring-[#0a0a0a] transition-colors duration-200 ${
                  index > reached ? 'bg-[#333]' : index === current ? 'bg-green-400' : 'bg-[#d4d4d4]'
                }`}
                initial={false}
                animate={{ scale: index === current && index <= reached ? 1.3 : 1 }}
                transition={{ type: 'spring', duration: 0.4, bounce: 0.5 }}
              />
            </button>
          )
        })}
      </div>
      <p className="mt-3 flex h-7 items-center justify-center text-base font-medium text-white">
        {href ? (
          <a href={href} className="group">
            <span className={linkClass}>{name}</span>
          </a>
        ) : (
          name
        )}
      </p>
    </div>
  )
}

export default SolvedTree
