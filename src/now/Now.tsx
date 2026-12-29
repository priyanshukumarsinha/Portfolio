import { MotionConfig, motion } from 'motion/react'
import { now, updated } from '../data/now'
import Chapters from './Chapters'
import Drawing from './Drawing'
import Progress from './Progress'
import ReadingScene from './ReadingScene'
import Tasks from './Tasks'
import Training from './Training'
import { rise } from './styles'
import { BackLink, MoreLink, Title } from './ui'

const updatedText = new Date(`${updated}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
})

const Now = () => {
  return (
    // People who ask their device for less motion get the page without movement
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0a0a0a]">
        <main className="mx-auto max-w-3xl px-6 md:px-8 pt-12 md:pt-20 pb-20">
          <BackLink href="/">Priyanshu Kumar Sinha</BackLink>

          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Title text="Now">
              <span aria-hidden="true" className="relative mt-1 flex size-2.5 md:size-3">
                <span className="absolute inline-flex size-full rounded-full bg-green-400 opacity-60 motion-safe:animate-[ping_1.6s_ease-out_2]" />
                <span className="relative inline-flex size-full rounded-full bg-green-400" />
              </span>
            </Title>
            <p className="mt-4 text-base md:text-lg text-white/70">
              What I am doing these days. Last updated on <time dateTime={updated}>{updatedText}</time>.
            </p>
          </motion.div>

          <div className="mt-12 md:mt-16">
            {now.map(({ label, title, text, tasks, link, progress, training, chapter, drawing }) => (
              <section key={label}>
                <motion.div
                  className="h-px origin-left bg-white/10"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                  viewport={{ once: true }}
                />
                <motion.div
                  className="grid gap-2 md:grid-cols-[8rem_1fr] md:gap-8 py-8 md:py-10"
                  initial="hidden"
                  whileInView="shown"
                  variants={{ shown: { transition: { staggerChildren: 0.12 } } }}
                  viewport={{ once: true, amount: 0.25 }}
                >
                  <motion.p variants={rise} className="text-sm md:text-base md:leading-7 text-white/60">
                    {label}
                  </motion.p>
                  <motion.div variants={rise}>
                    <div className="flex items-center justify-between gap-6">
                      <h2 className="text-lg md:text-xl font-semibold text-white">{title}</h2>
                      {drawing && <Drawing name={drawing} />}
                    </div>
                    <p className="mt-2 text-base leading-relaxed text-white/70">{text}</p>
                    {tasks && <Tasks tasks={tasks} />}
                    {progress && <Progress {...progress} />}
                    {chapter && (
                      <>
                        <ReadingScene />
                        <Chapters {...chapter} />
                      </>
                    )}
                    {training && <Training {...training} />}
                    {link && (
                      <MoreLink href={link.href}>{link.label}</MoreLink>
                    )}
                  </motion.div>
                </motion.div>
              </section>
            ))}
          </div>
        </main>
      </div>
    </MotionConfig>
  )
}

export default Now
