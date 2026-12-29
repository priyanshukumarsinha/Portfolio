import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'motion/react'

// A number that counts up once, when it scrolls into view
const Count = ({ to }: { to: number }) => {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduced = useReducedMotion()
  const [value, setValue] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, to, { duration: 0.9, ease: 'easeOut', onUpdate: (now) => setValue(Math.round(now)) })
    return () => controls.stop()
  }, [inView, reduced, to])

  return (
    <span ref={ref} className="tabular-nums">
      <span aria-hidden="true">{(reduced ? to : value).toLocaleString('en-IN')}</span>
      <span className="sr-only">{to.toLocaleString('en-IN')}</span>
    </span>
  )
}

export default Count
