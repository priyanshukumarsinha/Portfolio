import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import ReadingPage from './ReadingPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ReadingPage />
  </StrictMode>,
)
