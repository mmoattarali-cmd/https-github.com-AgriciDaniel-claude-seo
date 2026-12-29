import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './styles/index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    {/* Address changes apply at once, so two quick filter taps both count. */}
    <BrowserRouter useTransitions={false}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages arrive with their HTML already in place; the dev server's do not.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
