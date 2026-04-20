import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SpotifyProvider } from "./context/SpotifyContext"
import { AuthProvider } from "./context/AuthContext"
import { MoodProvider } from "./context/MoodContext"

createRoot(document.getElementById('root')).render(
  <AuthProvider>
    <SpotifyProvider>
      <MoodProvider>
        <App />
      </MoodProvider>
    </SpotifyProvider>
  </AuthProvider>
)
