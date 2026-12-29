import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import LearningPage from './LearningPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LearningPage />
  </StrictMode>,
)
