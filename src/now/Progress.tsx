import { useEffect, useRef, useState } from 'react'
import { animate, motion, useInView, useReducedMotion } from 'motion/react'

const duration = 0.9

// The bar fills and the number counts up, once, when they scroll into view
const Progress = ({ done, total }: { done: number; total: number }) => {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.8 })
  const reduced = useReducedMotion()
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView || reduced) return
    const controls = animate(0, done, {
      duration,
      ease: 'easeOut',
      onUpdate: (value) => setCount(Math.round(value)),
    })
    return () => controls.stop()
  }, [inView, reduced, done])

  const part = done / total

  return (
    <div ref={ref} className="mt-5">
      <div aria-hidden="true" className="h-1 overflow-hidden rounded-full bg-surface-strong">
        <motion.div
          className="h-1 origin-left rounded-full bg-mark"
          initial={false}
          animate={{ scaleX: inView || reduced ? part : 0 }}
          transition={{ duration: reduced ? 0 : duration, ease: 'easeOut' }}
        />
      </div>
      <p className="mt-2 text-sm text-foreground-muted tabular-nums">
        <span aria-hidden="true">
          {reduced ? done : count} of {total} done
        </span>
        <span className="sr-only">
          {done} of {total} done
        </span>
      </p>
    </div>
  )
}

export default Progress
