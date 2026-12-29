import SectionContainer from './SectionContainer'
import HeadingDiv from './HeadingDiv'
import { motion } from 'motion/react'

interface ExperienceItem {
  company: string
  role: string
  period: string
  location: string
  highlights: string[]
  isCurrent: boolean
  logo?: string
}

const experiences: ExperienceItem[] = [
  {
    company: "EdgeVerve Systems Limited (An Infosys Company)",
    role: "Product Engineer",
    period: "Aug 2026 – Present",
    location: "Bengaluru, India",
    isCurrent: true,
    logo: "https://www.edgeverve.com/favicon.ico",
    highlights: [
      "Developed and deployed a micro frontend proof of concept integrating multiple front-end applications on a shared BFF server and SDK, preserving user context and eliminating the page reloads of an earlier plugin-based design",
      "Developed an intent classification agent for the Finacle Universal Banker chatbot that routes requests to specialized AI agents based on prompt, user role and customer context, replacing hard-coded routing logic",
      "Built a retrieval-augmented generation (RAG) assistant on a Langflow-based platform using documentation, source code and resolved Jira tickets, giving front-end teams of 100+ members self-service support",
      "Migrated the chatbot to the AG-UI event-streaming protocol and integrated A2UI, enabling AI agents to present interactive interfaces using existing front-end components"
    ]
  },
  {
    company: "EdgeVerve Systems Limited (An Infosys Company)",
    role: "Product Engineer Intern",
    period: "Feb 2026 – Jul 2026",
    location: "Bengaluru, India",
    isCurrent: false,
    logo: "https://www.edgeverve.com/favicon.ico",
    highlights: [
      "Developed a conversational AI agent for Ladder CDs and integrated it with the React.js chat interface, replacing a scripted workflow; showcased in product demonstrations to banks",
      "Engineered the supporting backend service to calculate APYs and allocate deposits across products, with configurable products and APIs for each bank",
      "Extracted the web chat from the Universal Banker codebase into a standalone package, enabling independent builds, testing and releases without rebuilding the host application"
    ]
  },
]

const Experience = () => {
  return (
    <SectionContainer id="experience">
      <HeadingDiv heading="Experience" />
      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            viewport={{ once: true }}
            className="group border border-white/10 rounded-lg p-5 md:p-6 hover:border-white/20 transition-all duration-300 bg-gradient-to-br from-white/4 to-transparent"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
              <div>
                <h3 className="text-lg md:text-xl font-semibold text-white">
                  {exp.role}
                </h3>
                {/* need to add transition here when the logo is hovered */}
                <div className="flex items-center gap-2 group/company cursor-pointer mt-0.5">
                  {exp.logo && (
                    <img 
                      src={exp.logo} 
                      alt={exp.company}
                      className="w-4 h-4 opacity-0 hidden group-hover/company:flex group-hover/company:opacity-100 transition-opacity duration-300 rounded"
                    />
                  )}
                  <p className="text-sm md:text-base text-white/60 group-hover/company:text-white/80 transition-colors duration-300">{exp.company}</p>
                </div>
              </div>
              <div className="text-xs md:text-sm text-white/50 flex items-center gap-2">
                {exp.isCurrent && (
                  <span className="relative flex h-2 w-2">
                    <span className="animate-pulse absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
                  </span>
                )}
                <span>{exp.period}</span>
              </div>
            </div>

            <p className="text-xs text-white/40 mb-3">{exp.location}</p>

            {/* The line draws itself downwards and the points follow it */}
            <motion.div
              className="relative"
              initial="hidden"
              whileInView="shown"
              variants={{ shown: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } } }}
              viewport={{ once: true, amount: 0.2 }}
            >
              <motion.div
                className="absolute left-1 top-0 bottom-0 w-0.5 origin-top bg-white/20"
                variants={{ hidden: { scaleY: 0 }, shown: { scaleY: 1, transition: { duration: 0.8, ease: 'easeOut' } } }}
              />
              
              <ul className="space-y-2">
                {exp.highlights.map((highlight, hIdx) => (
                  <motion.li
                    key={hIdx}
                    variants={{ hidden: { opacity: 0, x: -8 }, shown: { opacity: 1, x: 0, transition: { duration: 0.4 } } }}
                    className="relative flex gap-0 text-xs md:text-sm text-white/70 leading-relaxed transition-colors duration-200 pl-4 group/item cursor-pointer"
                  >
                    {/* Horizontal connector line */}
                    <span className="absolute left-1.5 top-2 w-1.5 h-0.5 bg-white/20 group-hover/item:bg-white/60 transition-all duration-300" />
                    <span className="group-hover/item:text-white group-hover/item:translate-x-1 transition-all duration-300">
                      {highlight}
                    </span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}

export default Experience
