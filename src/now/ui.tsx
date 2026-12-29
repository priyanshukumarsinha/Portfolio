import type { ReactNode } from 'react'
import { motion } from 'motion/react'
import Letters from '../components/Letters'
import { linkClass, rise } from './styles'

const arrowClass = 'inline-block text-foreground-muted transition-transform duration-200'

export const BackLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="group text-sm">
    <span aria-hidden="true" className={`${arrowClass} mr-2 group-hover:-translate-x-1`}>
      ←
    </span>
    <span className={linkClass}>{children}</span>
  </a>
)

export const MoreLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a href={href} className="group mt-5 inline-block text-sm">
    <span className={linkClass}>{children}</span>
    <span aria-hidden="true" className={`${arrowClass} ml-2 group-hover:translate-x-1`}>
      →
    </span>
  </a>
)

// A page title that comes in letter by letter
export const Title = ({ text, children }: { text: string; children?: ReactNode }) => (
  <h1 className="mt-12 md:mt-16 flex items-center gap-4 text-3xl md:text-5xl font-bold text-foreground tracking-tight">
    <span>
      <Letters text={text} />
    </span>
    {children}
  </h1>
)

// Fades its content in when it scrolls into view
export const Reveal = ({ children, className }: { children: ReactNode; className?: string }) => (
  <motion.div
    className={className}
    variants={rise}
    initial="hidden"
    whileInView="shown"
    viewport={{ once: true, amount: 0.15 }}
  >
    {children}
  </motion.div>
)
