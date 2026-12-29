import { motion } from 'motion/react'
import { FaLinkedin, FaRegThumbsUp } from 'react-icons/fa6'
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
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.slice(0, 4).map(({ title, text, date, href, likes }, index) => (
          <motion.li
            key={href}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: (index % 2) * 0.08 }}
            viewport={{ once: true }}
          >
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col gap-3 rounded-lg border border-border bg-gradient-to-br from-surface to-transparent p-4 md:p-5 transition-colors hover:border-border-hover"
            >
              <span className="flex items-center gap-2 text-sm text-foreground-muted">
                <FaLinkedin aria-hidden="true" className="transition-transform group-hover:scale-115" />
                <time dateTime={date}>{day(date)}</time>
                {likes > 0 && (
                  <span className="ml-auto flex items-center gap-1.5 tabular-nums">
                    <FaRegThumbsUp aria-hidden="true" />
                    {likes.toLocaleString('en-IN')}
                    <span className="sr-only">likes</span>
                  </span>
                )}
              </span>
              <span className="text-base md:text-lg font-semibold leading-snug text-foreground">{title}</span>
              <span className="line-clamp-2 text-sm md:text-base text-foreground-muted">{text}</span>
            </a>
          </motion.li>
        ))}
      </ul>
      <p className="mt-4 text-sm text-foreground-faint">
        Feed by{' '}
        <a href="https://www.sociablekit.com/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
          SociableKIT
        </a>
      </p>
    </SectionContainer>
  )
}

export default Posts
