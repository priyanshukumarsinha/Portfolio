import { motion } from 'motion/react'
import { FiGithub, FiLinkedin, FiMail, FiDownload } from 'react-icons/fi'
import SectionContainer from './SectionContainer'
import type { JSX } from 'react'

interface CTAButton {
  label: string
  icon: JSX.Element
  href: string
  isPrimary?: boolean
  color?: string
}

const ctas: CTAButton[] = [
  {
    label: "Resume",
    icon: <FiDownload className="text-lg" />,
    href: "https://priyanshukumarsinha.github.io/priyanshukumarsinha/PriyanshuKumarSinha.pdf",
    isPrimary: true,
  },
  {
    label: "GitHub",
    icon: <FiGithub className="text-lg" />,
    href: "https://github.com/priyanshukumarsinha",
  },
  {
    label: "LinkedIn",
    icon: <FiLinkedin className="text-lg" />,
    href: "https://linkedin.com/in/priyanshukumarsinha",
  },
  {
    label: "Email",
    icon: <FiMail className="text-lg" />,
    href: "mailto:sinhapriyanshukumar05@gmail.com",
  },
]

const CTA = () => {
  return (
    <SectionContainer>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="relative overflow-hidden rounded-xl border border-border bg-gradient-to-br from-surface via-transparent to-surface p-8 md:p-12"
      >
        
        <div className="relative z-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6 leading-tight">
            Let's Build Something Great
          </h2>
          
          <motion.div
            className="flex flex-wrap gap-3"
            initial="hidden"
            whileInView="shown"
            variants={{ shown: { transition: { staggerChildren: 0.08, delayChildren: 0.3 } } }}
            viewport={{ once: true }}
          >
            {ctas.map((cta, idx) => (
              <motion.a
                key={idx}
                href={cta.href}
                target="_blank"
                rel="noopener noreferrer"
                variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0 } }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  inline-flex items-center gap-2 px-5 md:px-6 py-2.5 md:py-3 rounded-lg font-medium text-sm md:text-base
                  transition-colors duration-300 cursor-pointer
                  ${cta.isPrimary
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20'
                    : 'border border-border-strong text-foreground hover:border-border-hover hover:bg-surface'
                  }
                `}
              >
                {cta.icon}
                <span>{cta.label}</span>
              </motion.a>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </SectionContainer>
  )
}

export default CTA
