import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import { ProgressProvider } from './context/ProgressContext.jsx'

// Point d'entrée de l'application.
// On enveloppe <App /> dans deux « fournisseurs de contexte » :
//  - BrowserRouter   : active la navigation entre pages (les URL /skill/...)
//  - ProgressProvider : rend la progression de l'utilisateur accessible partout
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ProgressProvider>
        <App />
      </ProgressProvider>
    </BrowserRouter>
  </StrictMode>,
)
