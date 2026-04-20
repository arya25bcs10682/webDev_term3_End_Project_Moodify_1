const BASE_URL = "https://api.spotify.com/v1"

// ✅ Helper to get token
function getToken() {
  return localStorage.getItem("spotify_token")
}

function getHeaders() {
  const token = getToken()

  return {
    Authorization: `Bearer ${token}`
  }
}

//
// 🎧 1. Get user's top tracks (used earlier)
//
export async function getTopTracks(timeRange = "medium_term") {
  try {
    const res = await fetch(
      `${BASE_URL}/me/top/tracks?limit=20&time_range=${timeRange}`,
      {
        headers: getHeaders()
      }
    )

    if (!res.ok) {
      console.error("Top tracks error:", res.status)
      return []
    }

    const data = await res.json()
    return data.items || []

  } catch (err) {
    console.error("Top tracks fetch failed:", err)
    return []
  }
}

//
// 📁 2. Get user playlists
//
export async function getUserPlaylists() {
  try {
    const res = await fetch(
      `${BASE_URL}/me/playlists?limit=50`,
      {
        headers: getHeaders()
      }
    )

    if (!res.ok) {
      console.error("Playlists error:", res.status)
      return []
    }

    const data = await res.json()
    return data.items || []

  } catch (err) {
    console.error("Playlists fetch failed:", err)
    return []
  }
}

//
// 🎵 3. Get ALL tracks from a playlist (handles pagination)
//
export async function getPlaylistTracks(playlistId) {
  let tracks = []
  let url = `${BASE_URL}/playlists/${playlistId}/tracks?limit=100`

  try {
    while (url) {
      const res = await fetch(url, {
        headers: getHeaders()
      })

      if (!res.ok) {
        console.error("Playlist tracks error:", res.status)
        return []
      }

      const data = await res.json()

      const batch = data.items
        .map(item => item.track)
        .filter(Boolean)

      tracks = [...tracks, ...batch]

      url = data.next // pagination
    }

    return tracks

  } catch (err) {
    console.error("Playlist tracks fetch failed:", err)
    return []
  }
}