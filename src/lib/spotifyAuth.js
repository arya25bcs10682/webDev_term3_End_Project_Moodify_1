const CLIENT_ID = import.meta.env.VITE_SPOTIFY_CLIENT_ID
const REDIRECT_URI = import.meta.env.VITE_REDIRECT_URI
console.log("LOGIN CLICKED 🚀")   // 👈 ADD THIS

const AUTH_ENDPOINT = "https://accounts.spotify.com/authorize"

const SCOPES = [
  "user-read-private",
  "user-read-email",
  "user-top-read",
  "playlist-read-private",
  "playlist-read-collaborative"
]

export function loginWithSpotify() {

  const url = `${AUTH_ENDPOINT}?client_id=${CLIENT_ID}&response_type=code&redirect_uri=${encodeURIComponent(REDIRECT_URI)}&scope=${SCOPES.join("%20")}`

  console.log("AUTH URL:", url)

  window.location.href = url
}

export function logoutSpotify() {
  localStorage.removeItem("spotify_token")

  // optional: force refresh so state resets cleanly
  window.location.href = "/"
}