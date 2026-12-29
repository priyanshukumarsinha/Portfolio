import { useEffect } from 'react'
import { MotionConfig } from 'motion/react'
import Projects from './components/Projects'
// import FindMeHere from './components/FindMeHere'
import Container from './components/Container'
import TechStack from './components/TechStack'
import Intro from './components/Intro'
import Banner from './components/Banner'
import DockElement from './DockElement'
import Experience from './components/Experience'
import Achievements from './components/Achievements'
import CTA from './components/CTA'
import LatestBlogs from './components/LatestBlogs'
import Posts from './components/Posts'

const App = () => {
  // The browser looks for the part named in the address, such as #projects,
  // before React has drawn it. So go there once it exists
  useEffect(() => {
    const { hash } = window.location
    if (hash.length > 1) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className='relative flex justify-center items-center bg-background min-h-screen pb-30'>
        <Container>
          {/* Main Content */}
          <Banner />
          <Intro />
          <Experience />
          <Projects />
          <LatestBlogs />
          <Posts />
          <TechStack />
          <Achievements />
          <CTA />
          {/* <FindMeHere /> */}
          
          {/* Dock Navigation */}
          <div className="flex fixed left-1/2 -translate-x-1/2 bottom-0 justify-center pb-6 z-50">
            <DockElement />
          </div>

          {/* Bottom Gradient Fade */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              fixed bottom-0 left-0 right-0
              w-full
              h-48
              z-30
              bg-gradient-to-t
              from-background
              via-background/30
              to-transparent
            "
          />
        </Container>
      </div>
    </MotionConfig>
  )
}

export default App