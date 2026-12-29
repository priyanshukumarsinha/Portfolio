import { motion } from 'motion/react'
import { lifts, since, totals, until, weeks } from '../../data/training'
import Count from '../Count'
import { Reveal } from '../ui'
import LiftChart from './LiftChart'
import Page from './Page'

const short = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' })

const most = Math.max(...weeks.map(([, count]) => count))

const TrainingPage = () => (
  <Page title="Training" intro="Every session since I started writing them down, on 21 September 2026.">
    <Reveal className="mt-12 grid grid-cols-3 gap-4">
      {[
        [totals.workouts, 'workouts'],
        [totals.hours, 'hours'],
        [totals.sets, 'sets'],
      ].map(([value, label]) => (
        <p key={label} className="text-sm text-white/70">
          <span className="mb-1 block text-3xl md:text-5xl font-semibold tracking-tight text-white">
            <Count to={Number(value)} />
          </span>
          {label}
        </p>
      ))}
    </Reveal>

    <section className="mt-16">
      <h2 className="text-lg md:text-xl font-semibold text-white">Workouts each week</h2>
      <motion.ol
        className="mt-6 flex h-32 items-end gap-1.5 border-b border-white/15"
        initial="hidden"
        whileInView="shown"
        variants={{ shown: { transition: { staggerChildren: 0.04 } } }}
        viewport={{ once: true, amount: 0.5 }}
      >
        {weeks.map(([week, count], index) => (
          <li key={week} className="flex h-full flex-1 flex-col justify-end text-center">
            <span className="mb-1 text-xs text-white/60">{count}</span>
            <motion.span
              aria-hidden="true"
              className={`origin-bottom rounded-t ${index === weeks.length - 1 ? 'bg-green-400' : 'bg-white/80'}`}
              style={{ height: `${(count / most) * 80}%` }}
              variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1, transition: { duration: 0.4, ease: 'easeOut' } } }}
            />
            <span className="sr-only">
              workouts in the week of {short(week)}
              {index === weeks.length - 1 && ', so far'}
            </span>
          </li>
        ))}
      </motion.ol>
      <p className="mt-2 flex justify-between text-sm text-white/60">
        <span>{short(weeks[0][0])}</span>
        <span>This week, so far</span>
      </p>
    </section>

    <section className="mt-16">
      <h2 className="text-lg md:text-xl font-semibold text-white">What got stronger</h2>
      <p className="mt-2 text-base leading-relaxed text-white/70">
        The best set of each session. The dip in the middle of December was a planned easy week.
      </p>
      <div className="mt-8 grid gap-x-12 gap-y-12 md:grid-cols-2">
        {lifts.map((lift) => (
          <Reveal key={lift.name}>
            <LiftChart lift={lift} from={since} to={until} />
          </Reveal>
        ))}
      </div>
    </section>
  </Page>
)

export default TrainingPage
