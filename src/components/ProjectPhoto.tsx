import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import type { Project } from '@/data/projects'

interface Props {
  project: Project
  // the card has the mouse over it, or the keyboard on it
  active: boolean
}

// The photo of a project. Its video plays over it while the card is active.
// Phones have no hover, so there it plays while the photo is in the middle of the screen
const ProjectPhoto = ({ project, active }: Props) => {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion()
  const [centred, setCentred] = useState(false)
  const [showing, setShowing] = useState(false)
  const play = !reduced && (active || centred)

  useEffect(() => {
    if (!box.current || window.matchMedia('(hover: hover)').matches) return
    const watcher = new IntersectionObserver(([entry]) => setCentred(entry.isIntersecting), { rootMargin: '-35% 0px -35% 0px', threshold: 0.6 })
    watcher.observe(box.current)
    return () => watcher.disconnect()
  }, [])

  useEffect(() => {
    const player = video.current
    if (!player) return
    if (play) {
      // Browsers may refuse to play, and then the photo simply stays
      player.play().catch(() => setShowing(false))
      return
    }
    player.pause()
    player.currentTime = 0
    setShowing(false)
  }, [play])

  return (
    <div ref={box} className="relative h-full">
      <img
        src={project.imageUrl}
        alt=""
        loading="lazy"
        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
      {/* Nothing is downloaded until it plays */}
      <video
        ref={video}
        src={`/videos/${project.slug}.mp4`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlaying={() => setShowing(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${showing ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}

export default ProjectPhoto
