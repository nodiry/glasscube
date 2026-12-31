import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { StatusGate } from './StatusPage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <StatusGate>
      <App />
    </StatusGate>
  </StrictMode>,
)
