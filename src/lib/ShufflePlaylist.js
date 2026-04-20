export function shuffleByMood(tracks, mood, intensity) {
  const shuffled = [...tracks].sort(() => Math.random() - 0.5)

  switch (mood) {
    case "Happy":
      return shuffled.slice(0, 8 + intensity)

    case "Sad":
      return shuffled.reverse().slice(0, 6 + intensity)

    case "Focused":
      return shuffled.filter((_, i) => i % 2 === 0).slice(0, 5 + intensity)

    case "Anxious":
      return shuffled.filter((_, i) => i % 3 !== 0).slice(0, 6 + intensity)

    default:
      return shuffled
  }

    console.log("SELECTED:", selectedPlaylist)
    console.log("MOOD:", mood)

    const tracks = await getPlaylistTracks(selectedPlaylist)
    console.log("TRACKS:", tracks)

    const result = shuffleByMood(tracks, mood, intensity)
    console.log("RESULT:", result)
}
