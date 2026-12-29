import { useState, type PointerEvent } from 'react'
import { motion } from 'motion/react'
import type { Lift } from '../../data/training'

const day = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

// One exercise over time. Point at the line, or drag a finger along it, to read a session
const LiftChart = ({ lift: { name, unit, points }, from, to }: { lift: Lift; from: string; to: string }) => {
  const [picked, setPicked] = useState<number | null>(null)
  const first = points[0][1]
  const best = Math.max(...points.map(([, value]) => value))
  const span = Date.parse(to) - Date.parse(from)
  const top = best * 1.1
  const spots = points.map(([date, value]) => ({
    x: ((Date.parse(date) - Date.parse(from)) / span) * 100,
    y: 100 - (value / top) * 100,
  }))
  const line = spots.map(({ x, y }, index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ')
  const shown = picked ?? points.findIndex(([, value]) => value === best)
  const withUnit = (value: number) => (unit ? `${value} ${unit}` : `${value}`)

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - box.left) / box.width) * 100
    setPicked(spots.reduce((near, spot, index) => (Math.abs(spot.x - x) < Math.abs(spots[near].x - x) ? index : near), 0))
  }

  return (
    <figure>
      <figcaption className="flex items-baseline justify-between gap-4">
        <span className="text-base font-semibold text-foreground">{name}</span>
        <span className="text-sm text-foreground-muted">
          {withUnit(first)} to {withUnit(best)}
        </span>
      </figcaption>
      <div
        className="relative mt-3 h-24 touch-pan-y border-b border-border-strong"
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={() => setPicked(null)}
      >
        {/* The svg is watched, not the line: a line that is fully clipped never counts as in view */}
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute inset-0 size-full overflow-visible"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.path
            d={line}
            fill="none"
            className="stroke-mark"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            variants={{
              hidden: { clipPath: 'inset(-10% 100% -10% 0%)' },
              shown: { clipPath: 'inset(-10% -5% -10% 0%)', transition: { duration: 1, ease: 'easeOut' } },
            }}
          />
        </motion.svg>
        <span
          aria-hidden="true"
          className="absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-highlight ring-2 ring-background transition-[left,top] duration-150"
          style={{ left: `${spots[shown].x}%`, top: `${spots[shown].y}%` }}
        />
      </div>
      <p className="mt-2 text-sm text-foreground-muted tabular-nums">
        {picked === null ? 'Best' : day(points[shown][0])}:{' '}
        <span className="text-foreground-strong">{withUnit(points[shown][1])}</span>
        {picked === null && ` on ${day(points[shown][0])}`}
      </p>
      <div className="sr-only">
        <table>
          <caption>{name}, best set of each session</caption>
          <tbody>
            {points.map(([date, value], index) => (
              <tr key={index}>
                <th scope="row">{day(date)}</th>
                <td>{withUnit(value)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export default LiftChart
