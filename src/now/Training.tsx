import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import type { NowItem } from '../data/now'
import Count from './Count'

type TrainingData = NonNullable<NowItem['training']>

// The day it is in India, where the training happens
const todayInIndia = () =>
  new Intl.DateTimeFormat('en-GB', { weekday: 'long', timeZone: 'Asia/Kolkata' }).format(new Date())

const Training = ({ wins, winsTitle, week }: TrainingData) => {
  const [today] = useState(todayInIndia)
  const [picked, setPicked] = useState(today)
  const shown = week.find(({ day }) => day === picked) ?? week[0]

  return (
    <>
      <p className="mt-6 text-sm text-foreground-muted">{winsTitle}</p>
      <dl className="mt-3 grid grid-cols-3 gap-4">
        {wins.map(({ value, unit, label, before }) => (
          <div key={label} className="flex flex-col-reverse justify-end">
            <dt className="text-sm leading-snug text-foreground-soft">
              {label}
              <span className="block text-foreground-muted">{before}</span>
            </dt>
            <dd className="mb-1 text-3xl md:text-4xl font-semibold tracking-tight text-foreground tabular-nums">
              <Count to={value} />
              {unit && <span className="ml-1 text-base font-normal text-foreground-muted">{unit}</span>}
            </dd>
          </div>
        ))}
      </dl>

      <p id="training-week" className="mt-8 text-sm text-foreground-muted">
        My week
      </p>
      <div role="group" aria-labelledby="training-week" className="mt-3 grid grid-cols-7 gap-1.5 md:gap-2">
        {week.map(({ day, rest }) => {
          const active = day === shown.day
          return (
            <button
              key={day}
              type="button"
              aria-pressed={active}
              aria-label={day === today ? `${day}, today` : day}
              onClick={() => setPicked(day)}
              className={`relative h-11 cursor-pointer rounded-lg text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                active ? 'text-primary-foreground' : rest ? 'text-foreground-muted hover:bg-surface' : 'bg-surface text-foreground-strong hover:bg-surface-strong'
              }`}
            >
              {active && (
                <motion.span
                  layoutId="training-day"
                  className="absolute inset-0 rounded-lg bg-primary"
                  transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
                />
              )}
              <span className="relative">{day.slice(0, 1)}</span>
              {day === today && (
                <span
                  aria-hidden="true"
                  className={`absolute bottom-1.5 left-1/2 size-1 -translate-x-1/2 rounded-full ${active ? 'bg-highlight-inverse' : 'bg-highlight'}`}
                />
              )}
            </button>
          )
        })}
      </div>
      <div aria-live="polite" className="mt-4 min-h-24 md:min-h-16">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={shown.day}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.15 }}
          >
            <p className="font-medium text-foreground">
              {shown.plan}
              <span className="ml-2 text-sm font-normal text-foreground-muted">{shown.day === today ? 'Today' : shown.day}</span>
            </p>
            <p className="mt-1 text-base leading-relaxed text-foreground-soft">{shown.moves}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}

export default Training
