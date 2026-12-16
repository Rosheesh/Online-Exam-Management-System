import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { OEMSProvider } from './context/OEMSContext'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <OEMSProvider>
        <App />
      </OEMSProvider>
    </BrowserRouter>
  </React.StrictMode>,
)