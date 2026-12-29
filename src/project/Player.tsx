import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import type { Project } from '../data/projects'

// The video of a project, with its photo until it starts. Press anywhere to pause
const Player = ({ project: { slug, title, imageUrl, videoNote } }: { project: Project }) => {
  const video = useRef<HTMLVideoElement>(null)
  const line = useRef<HTMLSpanElement>(null)
  const reduced = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (!reduced) video.current?.play().catch(() => {})
  }, [reduced])

  const toggle = () => {
    const player = video.current
    if (!player) return
    if (player.paused) player.play().catch(() => {})
    else player.pause()
  }

  return (
    <figure>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${playing ? 'Pause' : 'Play'} the video of ${title}`}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-white/10 bg-[#111] outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <video
          ref={video}
          src={`/videos/${slug}.mp4`}
          poster={imageUrl}
          muted
          loop
          playsInline
          preload="metadata"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={({ currentTarget: { currentTime, duration } }) => {
            if (line.current && duration) line.current.style.transform = `scaleX(${currentTime / duration})`
          }}
          className="aspect-[2/1] w-full object-cover object-top"
        />
        <AnimatePresence initial={false}>
          {!playing && (
            <motion.span
              aria-hidden="true"
              className="absolute inset-0 grid place-items-center bg-black/35"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.span
                className="grid size-16 place-items-center rounded-full bg-white text-black"
                initial={{ scale: 0.7 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.4, bounce: 0.5 }}
              >
                <Play className="ml-1 size-7" fill="currentColor" />
              </motion.span>
            </motion.span>
          )}
        </AnimatePresence>
        {playing && (
          <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/65 text-white opacity-80 transition-opacity group-hover:opacity-100">
            <Pause className="size-4" fill="currentColor" />
          </span>
        )}
        <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-white/15">
          <span ref={line} className="block h-full origin-left scale-x-0 bg-green-400 transition-transform duration-300 ease-linear" />
        </span>
      </button>
      {videoNote && <figcaption className="mt-2 text-sm text-white/60">{videoNote}</figcaption>}
    </figure>
  )
}

export default Player
