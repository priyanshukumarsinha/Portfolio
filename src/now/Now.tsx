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
import DockElement from '../DockElement'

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
      <div className="min-h-screen bg-background">
        <main className="mx-auto max-w-3xl px-6 md:px-8 pt-12 md:pt-20 pb-40">
          <BackLink href="/">Priyanshu Kumar Sinha</BackLink>

          <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
            <Title text="Now">
              <span aria-hidden="true" className="relative mt-1 flex size-2.5 md:size-3">
                <span className="absolute inline-flex size-full rounded-full bg-highlight opacity-60 motion-safe:animate-[ping_1.6s_ease-out_2]" />
                <span className="relative inline-flex size-full rounded-full bg-highlight" />
              </span>
            </Title>
            <p className="mt-4 text-base md:text-lg text-foreground-soft">
              Updated <time dateTime={updated}>{updatedText}</time>
            </p>
          </motion.div>

          <div className="mt-12 md:mt-16">
            {now.map(({ label, title, text, tasks, link, progress, training, chapter, drawing }) => (
              <section key={label}>
                <motion.div
                  className="h-px origin-left bg-surface-strong"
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
                  <motion.p variants={rise} className="text-sm md:text-base md:leading-7 text-foreground-muted">
                    {label}
                  </motion.p>
                  <motion.div variants={rise}>
                    <div className="flex items-center justify-between gap-6">
                      <h2 className="text-lg md:text-xl font-semibold text-foreground">{title}</h2>
                      {drawing && <Drawing name={drawing} />}
                    </div>
                    {text && <p className="mt-2 text-base leading-relaxed text-foreground-soft">{text}</p>}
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
        <DockElement />
      </div>
    </MotionConfig>
  )
}

export default Now
