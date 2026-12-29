import { useId, useState, type PointerEvent } from 'react'
import { motion } from 'motion/react'

interface Props {
  // [month as YYYY-MM, commits], only the months that have any, oldest first
  commits: [string, number][]
}

const names = (month: string, style: 'long' | 'short') =>
  new Date(`${month}-01T00:00:00Z`).toLocaleDateString('en-GB', { month: style, year: 'numeric', timeZone: 'UTC' })

// Months as whole numbers, so that they can be counted
const toNumber = (month: string) => Number(month.slice(0, 4)) * 12 + Number(month.slice(5)) - 1
const toMonth = (number: number) => `${Math.floor(number / 12)}-${String((number % 12) + 1).padStart(2, '0')}`

const plural = (count: number) => `${count} ${count === 1 ? 'commit' : 'commits'}`

// The commits of each month, from just before the first one until now, and a year at least.
// Point at the line, or drag a finger along it, to read a month
const Commits = ({ commits }: Props) => {
  const fill = useId()
  const [picked, setPicked] = useState<number | null>(null)
  const thisMonth = toNumber(new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' }).slice(0, 7))
  // One empty month first, so that the line rises from zero
  const start = Math.min(toNumber(commits[0][0]) - 1, thisMonth - 11)
  const counts = new Map(commits)
  const months = Array.from({ length: thisMonth - start + 1 }, (_, index) => {
    const month = toMonth(start + index)
    return { month, count: counts.get(month) ?? 0 }
  })
  const total = commits.reduce((sum, [, count]) => sum + count, 0)
  const most = Math.max(...commits.map(([, count]) => count))
  const shown = picked ?? months.map(({ count }) => count).lastIndexOf(most)

  const spots = months.map(({ count }, index) => ({
    x: (index / (months.length - 1)) * 100,
    // a little room above, so that the dot is not cut off
    y: 100 - (count / most) * 92,
  }))
  // Each curve is flat where it meets a month, so it never goes above or below the real numbers
  const line = spots
    .map(({ x, y }, index) => {
      if (!index) return `M${x} ${y}`
      const before = spots[index - 1]
      const middle = (before.x + x) / 2
      return `C${middle} ${before.y} ${middle} ${y} ${x} ${y}`
    })
    .join(' ')

  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const index = Math.round(((event.clientX - box.left) / box.width) * (months.length - 1))
    setPicked(Math.max(0, Math.min(months.length - 1, index)))
  }

  return (
    <figure>
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-4 text-sm text-foreground-muted tabular-nums">
        <span>
          {plural(total)} since {names(commits[0][0], 'long')}
        </span>
        <span>
          {picked === null && 'Busiest: '}
          {names(months[shown].month, 'short')}, <span className="text-foreground-strong">{plural(months[shown].count)}</span>
        </span>
      </figcaption>
      <div
        aria-hidden="true"
        className="relative mt-4 h-28 touch-pan-y border-b border-border-strong"
        onPointerMove={pick}
        onPointerDown={pick}
        onPointerLeave={() => setPicked(null)}
      >
        {/* The svg is watched, not the line: a line that is fully clipped never counts as in view */}
        <motion.svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute inset-0 size-full overflow-visible"
          initial="hidden"
          whileInView="shown"
          viewport={{ once: true, amount: 0.5 }}
        >
          <defs>
            <linearGradient id={fill} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" className="[stop-color:var(--highlight)]" stopOpacity="0.28" />
              <stop offset="1" className="[stop-color:var(--highlight)]" stopOpacity="0" />
            </linearGradient>
          </defs>
          <motion.path
            d={`${line} L100 100 L0 100 Z`}
            fill={`url(#${fill})`}
            variants={{ hidden: { opacity: 0 }, shown: { opacity: 1, transition: { duration: 0.6, delay: 0.8 } } }}
          />
          <motion.path
            d={line}
            fill="none"
            className="stroke-highlight"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
            variants={{
              hidden: { clipPath: 'inset(-10% 100% -10% 0%)' },
              shown: { clipPath: 'inset(-10% -5% -10% 0%)', transition: { duration: 1.2, ease: 'easeOut' } },
            }}
          />
        </motion.svg>
        {picked !== null && <span className="absolute inset-y-0 w-px bg-mark-off" style={{ left: `${spots[shown].x}%` }} />}
        <span
          className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary ring-2 ring-background transition-[left,top] duration-150"
          style={{ left: `${spots[shown].x}%`, top: `${spots[shown].y}%` }}
        />
      </div>
      <p aria-hidden="true" className="mt-2 flex justify-between text-sm text-foreground-muted">
        <span>{names(months[0].month, 'short')}</span>
        <span>{names(months[months.length - 1].month, 'short')}</span>
      </p>
      <div className="sr-only">
        <table>
          <caption>Commits in each month</caption>
          <tbody>
            {commits.map(([month, count]) => (
              <tr key={month}>
                <th scope="row">{names(month, 'long')}</th>
                <td>{count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  )
}

export default Commits
