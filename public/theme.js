// Loaded by every page before it is drawn, so the theme never flashes.
// Dark, unless the visitor chose light with the button in the dock
{
  const root = document.documentElement
  const show = (light) => {
    root.classList.toggle('light', light)
    root.classList.toggle('dark', !light)
  }
  const apply = () => {
    try {
      show(localStorage.getItem('theme') === 'light')
    } catch {
      // Storage can be blocked, and then the site stays dark
      show(false)
    }
  }
  apply()
  addEventListener('storage', apply) // changed in another tab
  addEventListener('pageshow', (event) => event.persisted && apply()) // back button

  // For the button in the dock. The other theme opens as a circle from the button
  window.switchTheme = (button) => {
    const change = () => {
      const light = !root.classList.contains('light')
      show(light)
      try {
        localStorage.setItem('theme', light ? 'light' : 'dark')
      } catch {
        // Then the choice lasts until the page is closed
      }
    }
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return change()

    const box = button.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))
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
}
