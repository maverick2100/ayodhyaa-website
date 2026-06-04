import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

const container = document.getElementById('root');

// Store the React root on the window object to prevent duplicate initialization during Vite HMR reloads
if (!window.reactRoot) {
  window.reactRoot = createRoot(container);
}

window.reactRoot.render(
  <StrictMode>
    <App />
  </StrictMode>,
)
