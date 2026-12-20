import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PublicLayout from './layout/publicLayout'
import Home from './pages/home'
import './index.css'
import './i18n'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PublicLayout>
      <Home />
    </PublicLayout>
  </StrictMode>,
)
