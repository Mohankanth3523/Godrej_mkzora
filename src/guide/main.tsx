import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/albert-sans/index.css'
import '../styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionRoot } from '../ds'
import { StyleGuide } from './StyleGuide'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionRoot><StyleGuide /></MotionRoot>
  </StrictMode>,
)
