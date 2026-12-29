import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../index.css'
import TrainingPage from './TrainingPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TrainingPage />
  </StrictMode>,
)
