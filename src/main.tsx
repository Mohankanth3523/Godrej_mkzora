import '@fontsource/marcellus/latin-400.css'
import '@fontsource-variable/albert-sans/index.css'
import './styles.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
import { startAnalytics } from './tracking/analytics'
import { attribution } from './tracking/attribution'

attribution() // record the source before anything changes the address
startAnalytics()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
