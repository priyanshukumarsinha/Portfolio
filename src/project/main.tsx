import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../index.css'
import ProjectPage from './ProjectPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProjectPage />
  </StrictMode>,
)
