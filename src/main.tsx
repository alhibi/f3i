import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/fonts.css'
import './styles/base.css'
import './styles/home.css'
import './styles/detail.css'
import './styles/sheet.css'
import './styles/adjectives.css'
import './styles/nouns.css'
import './styles/prepositions.css'
import './styles/adverbs.css'
import './styles/conjunctions.css'
import './styles/pronouns.css'
import './styles/guide.css'
import './styles/startup.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
