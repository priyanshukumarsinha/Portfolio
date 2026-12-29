// Shared by the Now page and the pages behind it
export const linkClass =
  'text-white/80 underline decoration-white/30 underline-offset-4 group-hover:text-white group-hover:decoration-white transition-colors'

export const rise = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
} as const
