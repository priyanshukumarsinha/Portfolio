// Shared by the Now page and the pages behind it
export const linkClass =
  'text-foreground-soft underline decoration-border-hover underline-offset-4 group-hover:text-foreground group-hover:decoration-foreground transition-colors'

export const rise = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
} as const
