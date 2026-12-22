import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App, { PHONE_QUERY } from './App.jsx'

// Prerendered pages arrive as HTML for this screen's layout inside a [data-layout] box
// (see scripts/prerender.mjs); hydrate it. Anything else (the 404 page) renders from scratch.
const root = document.getElementById('root')
const phone = matchMedia(PHONE_QUERY).matches
const pre = root.querySelector('[data-layout]')
const app = (
  <StrictMode>
    <App phone={phone} />
  </StrictMode>
)

if (pre) {
  hydrateRoot(pre, app, { identifierPrefix: phone ? 'p' : 's' })
} else {
  createRoot(root).render(app)
}
