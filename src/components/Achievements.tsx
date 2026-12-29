import SectionContainer from './SectionContainer'
import HeadingDiv from './HeadingDiv'
import { motion } from 'motion/react'
import { FaTrophy, FaAward, FaBookmark } from 'react-icons/fa'
import type { JSX } from 'react'

interface Achievement {
  title: string
  description: string
  icon: JSX.Element
}

const achievements: Achievement[] = [
  { icon: <FaAward className="text-lg" />, title: 'GEM Award', description: 'EdgeVerve Systems, 2026' },
  { icon: <FaTrophy className="text-lg" />, title: 'Top 5 of 35 teams', description: 'Hack-o-Rama 2024' },
  { icon: <FaTrophy className="text-lg" />, title: 'Top 100 projects', description: 'SMVIET Hackathon' },
  { icon: <FaBookmark className="text-lg" />, title: 'Conference talk', description: 'RainCheck, DSI-DMMES 2026' },
  { icon: <FaAward className="text-lg" />, title: 'Published paper', description: 'JavaScript frameworks, 2024' },
]

const Achievements = () => {
  return (
    <SectionContainer>
      <HeadingDiv heading="Achievements" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
        {achievements.map((achievement, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.08 }}
            viewport={{ once: true }}
            className="group border border-border rounded-lg p-4 md:p-5 hover:border-border-hover transition-all duration-300 bg-gradient-to-br from-surface to-transparent"
          >
            <div className="flex gap-3 items-start mb-2">
              <motion.div
                className="text-award mt-0.5 text-sm md:text-base flex-shrink-0"
                whileInView={{ rotate: [0, -14, 10, -5, 0] }}
                transition={{ duration: 0.7, delay: 0.35 + (idx % 2) * 0.1 }}
                viewport={{ once: true, amount: 1 }}
              >
                {achievement.icon}
              </motion.div>
              <h3 className="text-base md:text-lg font-semibold text-foreground line-clamp-2">
                {achievement.title}
              </h3>
            </div>
            <p className="text-sm text-foreground-muted">
              {achievement.description}
            </p>
          </motion.div>
        ))}
      </div>
    </SectionContainer>
  )
}

export default Achievements
