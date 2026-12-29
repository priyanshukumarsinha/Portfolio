import { motion } from 'motion/react'
import { FaLinkedin } from 'react-icons/fa6'
import { posts } from '@/data/linkedin'
import HeadingDiv from './HeadingDiv'
import SectionContainer from './SectionContainer'

const day = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

// My latest LinkedIn posts. The section stays away until there is one
const Posts = () => {
  if (posts.length === 0) return null

  return (
    <SectionContainer id="posts">
      <HeadingDiv heading="On LinkedIn" moreTitle="View all" moreLink="https://www.linkedin.com/in/priyanshukumarsinha/recent-activity/all/" />
      <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {posts.slice(0, 6).map(({ text, date, href }, index) => (
          <motion.li
            key={href}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: (index % 3) * 0.08 }}
            viewport={{ once: true }}
          >
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-3 rounded-lg border border-white/10 bg-gradient-to-br from-white/4 to-transparent p-4 md:p-5 transition-colors hover:border-white/25"
            >
              <span className="flex items-center gap-2 text-sm text-white/60">
                <FaLinkedin aria-hidden="true" className="transition-transform group-hover:scale-115" />
                <time dateTime={date}>{day(date)}</time>
              </span>
              <span className="line-clamp-4 text-sm md:text-base text-white/85">{text}</span>
            </a>
          </motion.li>
        ))}
      </ul>
    </SectionContainer>
  )
}

export default Posts
