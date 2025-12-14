import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

// Render the Register component (converted from register.html)
import Register from './Register'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Register />
  </StrictMode>,
)
