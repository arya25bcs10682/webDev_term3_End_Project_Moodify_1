import { getTopTracks } from "./spotifyApi"
import { getPlaylistTracks } from "../lib/spotifyApi"
import { shuffleByMood } from "../lib/shufflePlaylist"

export async function generateSmartPlaylist(mood, intensity) {
  const tracks = await getTopTracks()
  console.log("TRACKS:", tracks)

  if (!tracks.length) return []

  // 🔀 shuffle tracks (important)
  const shuffled = [...tracks].sort(() => Math.random() - 0.5)

  let result = []

  switch (mood) {
    case "Happy":
      result = shuffled.slice(0, 8 + intensity)
      break

    case "Sad":
      result = shuffled.reverse().slice(0, 6 + intensity)
      break

    case "Focused":
      result = shuffled.filter((_, i) => i % 2 === 0).slice(0, 5 + intensity)
      break

    case "Anxious":
      result = shuffled.filter((_, i) => i % 3 !== 0).slice(0, 6 + intensity)
      break

    default:
      result = shuffled.slice(0, 10)
  }

  return result
}