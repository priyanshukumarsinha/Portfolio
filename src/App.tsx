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
          <DockElement />
        </Container>
      </div>
    </MotionConfig>
  )
}

export default App