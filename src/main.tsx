import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import App from './App'
import {
  markOfflineReady,
  markOfflineRegistrationError,
} from './lib/offline'
import { ErrorBoundary } from './components/ErrorBoundary'
import './styles/fonts.css'
import './styles/base.css'
import './styles/arcDial.css'
import './styles/home.css'
import './styles/idCard.css'
import './styles/today.css'
import './styles/detail.css'
import './styles/sheet.css'
import './styles/adjectives.css'
import './styles/nouns.css'
import './styles/articles.css'
import './styles/prepositions.css'
import './styles/adverbs.css'
import './styles/conjunctions.css'
import './styles/encyclopedia.css'
import './styles/world.css'
import './styles/polyglot.css'
import './styles/polyglot-studio.css'
import './styles/pronouns.css'
import './styles/guide.css'
import './styles/sources.css'
import './styles/startup.css'

registerSW({
  immediate: true,
  onOfflineReady() {
    markOfflineReady()
  },
  onRegisterError() {
    markOfflineRegistrationError()
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ErrorBoundary>
      <App />
    </ErrorBoundary>
  </StrictMode>,
)
