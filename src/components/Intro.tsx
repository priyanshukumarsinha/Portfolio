import { motion } from 'motion/react'
import SectionContainer from './SectionContainer'

const Intro = () => {
  return (
    <SectionContainer>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-base md:text-lg text-white/70 flex flex-col gap-5 md:gap-6 leading-relaxed"
      >
        <p>
          I'm a Product Engineer at EdgeVerve Systems, building banking workflows and conversational AI systems. I specialize in <span className="text-white font-semibold">React.js, TypeScript, and Agentic AI</span>, crafting intelligent, user-centric interfaces for complex financial workflows.
        </p>
        
        <p>
          My current focus is <span className="text-white font-semibold">micro frontends and the AI agents behind a banking chatbot</span>. Recent work includes an intent classification agent that routes requests to specialized AI agents, and a RAG assistant that gives front-end teams self-service support.
        </p>
        
        <p>
          When I'm not shipping features, I'm exploring distributed systems through compilers, leading technical documentation efforts, or diving deep into modern AI frameworks. I believe in clean code, thoughtful design, and building products that matter.
        </p>
      </motion.div>
    </SectionContainer>
  )
}

export default Intro