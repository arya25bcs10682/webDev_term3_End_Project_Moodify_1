import { createContext, useContext, useState } from "react"

const MoodContext = createContext()

export const MoodProvider = ({ children }) => {
  const [mood, setMood] = useState(null)
  const [intensity, setIntensity] = useState(5)
  const [note, setNote] = useState("")

  return (
    <MoodContext.Provider
      value={{
        mood,
        setMood,
        intensity,
        setIntensity,
        note,
        setNote,
      }}
    >
      {children}
    </MoodContext.Provider>
  )
}

export const useMood = () => useContext(MoodContext)