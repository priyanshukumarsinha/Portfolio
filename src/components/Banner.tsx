import { motion } from 'motion/react'
import Letters from './Letters'
import SectionContainer from './SectionContainer'

const Banner = () => {
  return (
    <SectionContainer>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative flex justify-between items-start md:items-center gap-5 md:gap-10 w-full mt-12 md:mt-16"
      >
        <div className="flex min-w-0 flex-col gap-3 md:gap-4 justify-center items-start">
          <h1 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">
            <Letters text="Priyanshu Kumar Sinha" />
          </h1>
          
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col gap-2"
          >
            <h2 className="text-lg md:text-xl font-semibold text-foreground-strong">
              Product Engineer
            </h2>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground-muted mt-1 md:mt-3"
          >
            <span>📍 Bangalore, India</span>
            <span aria-hidden="true" className="hidden md:inline">•</span>
            <span>EdgeVerve Systems</span>
          </motion.div>

          <motion.a
            href="/now/"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="group whitespace-nowrap text-sm"
          >
            {/* A green dot that sends out a few rings, then rests */}
            <span aria-hidden="true" className="relative mr-2.5 inline-block size-2 rounded-full bg-highlight">
              <motion.span
                className="absolute inset-0 rounded-full bg-highlight"
                initial={{ opacity: 0 }}
                animate={{ scale: [1, 3.2], opacity: [0.6, 0] }}
                transition={{ duration: 1.6, delay: 1, repeat: 4, repeatDelay: 0.6, ease: 'easeOut' }}
              />
            </span>
            <span className="text-foreground-soft underline decoration-border-hover underline-offset-4 group-hover:text-foreground group-hover:decoration-foreground transition-colors">
              What I'm doing now
            </span>
            <span
              aria-hidden="true"
              className="ml-2 inline-block text-foreground-muted transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </motion.a>
        </div>
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex-shrink-0"
        >
          <div className="relative w-24 h-24 md:w-40 md:h-40 rounded-2xl overflow-hidden border border-border group">
            <div className="dark absolute inset-0 bg-gradient-to-br from-surface-strong to-transparent z-10 group-hover:from-border-strong transition-all duration-300" />
            
            {/* A copy of the GitHub picture. Some office networks block GitHub itself */}
            <img src="/me.jpg" alt="Priyanshu Kumar Sinha" width={460} height={460} className="h-full w-full object-cover" />
          </div>
        </motion.div>
      </motion.div>
    </SectionContainer>
  )
}

export default Banner