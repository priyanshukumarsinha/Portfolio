import type { ReactNode } from 'react'
import { MotionConfig, motion } from 'motion/react'
import DockElement from '../../DockElement'
import { BackLink, Title } from '../ui'

// The frame that the pages behind the Now page share
const Page = ({ title, intro, children }: { title: string; intro: string; children: ReactNode }) => (
  <MotionConfig reducedMotion="user">
    <div className="min-h-screen bg-background">
      <main className="mx-auto max-w-3xl px-6 md:px-8 pt-12 md:pt-20 pb-40">
        <BackLink href="/now/">Now</BackLink>
        <Title text={title} />
        <motion.p
          className="mt-4 max-w-xl text-base md:text-lg text-foreground-soft"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {intro}
        </motion.p>
        {children}
      </main>
      <DockElement />
    </div>
  </MotionConfig>
)

export default Page
