// Loaded by every page before it is drawn, so the theme never flashes.
// Dark, unless the visitor chose light with the button in the dock
{
  const apply = () => {
    let light = false
    try {
      light = localStorage.getItem('theme') === 'light'
    } catch {
      // Storage can be blocked, and then the site stays dark
    }
    document.documentElement.classList.toggle('light', light)
    document.documentElement.classList.toggle('dark', !light)
  }
  apply()
  addEventListener('storage', apply) // changed in another tab
  addEventListener('pageshow', (event) => event.persisted && apply()) // back button
}
