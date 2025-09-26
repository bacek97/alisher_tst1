import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './app/index.css'
import './app/custom_colors.css'
import LayoutHeader from './widgets/LayoutHeader'
import LayoutLC from './widgets/LayoutLC'
// import App from './App.tsx'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    {/* <App /> */}
    <LayoutHeader />
    <LayoutLC />
  </StrictMode>,
)
