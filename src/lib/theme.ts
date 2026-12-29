// Changes between light and dark, and remembers it. public/theme.js reads the choice
// on every page before it is drawn. The new theme opens as a circle from the button
export const switchTheme = (button: HTMLElement) => {
  const root = document.documentElement
  const change = () => {
    const dark = root.classList.toggle('dark')
    root.classList.toggle('light', !dark)
    try {
      localStorage.setItem('theme', dark ? 'dark' : 'light')
    } catch {
      // Storage can be blocked. Then the choice lasts until the page is closed
    }
  }

  if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return change()

  const box = button.getBoundingClientRect()
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y))
  document
    .startViewTransition(change)
    .ready.then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
        { duration: 550, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
      ),
    )
    // A second press before it is ready skips the circle, but the theme still changes
    .catch(() => {})
}
