import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PublicLayout from './layout/publicLayout'
import './index.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PublicLayout>
      <h1>Hello world</h1>
    </PublicLayout>
  </StrictMode>,
)
