import { createContext, useContext, useState } from "react"

const SpotifyContext = createContext()

export const SpotifyProvider = ({ children }) => {
  const [token, setToken] = useState(null)

  return (
    <SpotifyContext.Provider value={{ token, setToken }}>
      {children}
    </SpotifyContext.Provider>
  )
}

export const useSpotify = () => useContext(SpotifyContext)