import { motion } from 'motion/react'
import { books } from '../../data/reading'
import Chapters from '../Chapters'
import ReadingScene from '../ReadingScene'
import { Reveal } from '../ui'
import Page from './Page'

const ReadingPage = () => (
  <Page title="Reading" intro="My bookshelf: what I am reading, and what I have read.">
    <Reveal className="mt-10">
      <ReadingScene />
    </Reveal>

    <ul className="mt-12">
      {books.map(({ title, author, language, note, chapter }) => (
        <li key={`${title}-${language}`}>
          <Reveal className="grid grid-cols-[3.5rem_1fr] gap-5 md:gap-8 border-t border-white/10 py-8">
            {/* A plain cover, with a green bookmark in the one I am reading */}
            <motion.div
              aria-hidden="true"
              className="relative h-20 w-14 origin-bottom-left rounded-r-md rounded-l-sm bg-white/80"
              initial={{ rotate: -14, opacity: 0 }}
              whileInView={{ rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', duration: 0.9, bounce: 0.35, delay: 0.15 }}
              viewport={{ once: true }}
            >
              <span className="absolute inset-y-0 left-2 w-px bg-black/40" />
              <span className="absolute top-5 right-2 left-4 h-0.5 bg-black/40" />
              <span className="absolute top-7 right-5 left-4 h-0.5 bg-black/40" />
              {chapter && (
                <motion.span
                  className="absolute top-full right-3 h-3.5 w-2 origin-top bg-green-400 [clip-path:polygon(0_0,100%_0,100%_100%,50%_70%,0_100%)]"
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ duration: 0.4, delay: 1 }}
                />
              )}
            </motion.div>
            <div>
              <h2 className="text-lg md:text-xl font-semibold text-white">{title}</h2>
              <p className="mt-1 text-sm text-white/60">
                {author}, in {language}
              </p>
              <p className="mt-3 text-base leading-relaxed text-white/70">{note}</p>
              {chapter && <Chapters {...chapter} />}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  </Page>
)

export default ReadingPage
