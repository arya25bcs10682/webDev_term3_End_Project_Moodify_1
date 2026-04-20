import { useState, useEffect } from "react"
import { useMood } from "../context/MoodContext"
import { loginWithSpotify } from "../lib/spotifyAuth"
import { logoutSpotify } from "../lib/spotifyAuth"

import {
  getUserPlaylists,
  getPlaylistTracks
} from "../lib/spotifyApi"

import { shuffleByMood } from "../lib/shufflePlaylist"

export default function PanelLayout() {
  const {
    mood,
    setMood,
    intensity,
    setIntensity,
    note,
    setNote
  } = useMood()

  const [playlist, setPlaylist] = useState([])
  const [loading, setLoading] = useState(false)
  const [playlists, setPlaylists] = useState([])
  const [selectedPlaylist, setSelectedPlaylist] = useState("")

  const token = localStorage.getItem("spotify_token")

  // 🔥 Load playlists
  useEffect(() => {
    if (!token) return

    async function load() {
      const data = await getUserPlaylists()
      setPlaylists(data)
    }

    load()
  }, [token])

  // 🔥 Shuffle handler
  const handleShuffle = async () => {
    if (!selectedPlaylist || !mood) {
      alert("Select playlist and mood")
      return
    }

    setLoading(true)

    try {
      const tracks = await getPlaylistTracks(selectedPlaylist)
      const result = shuffleByMood(tracks, mood, intensity)
      setPlaylist(result)
    } catch (err) {
      console.error(err)
    }

    setLoading(false)
  }

  return (
    <div className="h-screen w-screen bg-[#0A0510] overflow-hidden flex items-center">

      <div className="flex gap-8 px-10 w-full overflow-x-auto overflow-y-hidden snap-x snap-mandatory scroll-hidden">

        {/* PANEL 1 */}
        <div className="min-w-[500px] h-[70vh] snap-center flex-shrink-0">
          <div className="h-full bg-[#130E1A] rounded-3xl p-8 flex flex-col justify-between">

            <div>
              <h1 className="text-4xl text-white mb-4">Moodify</h1>
              <p className="text-gray-400">
                Understand yourself through music.
              </p>
            </div>

            {token ? (
              <div className="flex flex-col gap-3">
                <p className="text-green-400">✅ Spotify Connected</p>

                <button
                  onClick={logoutSpotify}
                  className="bg-red-500 px-4 py-2 rounded-xl text-white"
                >
                  Logout
                </button>
              </div>
            ) : (
              <button
                onClick={loginWithSpotify}
                className="bg-green-500 px-4 py-2 rounded-xl text-black"
              >
                Connect Spotify
              </button>
            )}

          </div>
        </div>

        {/* PANEL 2 */}
        <div className="min-w-[500px] h-[70vh] snap-center flex-shrink-0">
          <div className="h-full bg-[#130E1A] rounded-3xl p-8 flex flex-col overflow-y-auto">

            <h2 className="text-2xl text-white mb-6">
              How are you feeling?
            </h2>

            <div className="grid grid-cols-2 gap-4">
              {["Happy", "Sad", "Anxious", "Focused"].map((m) => (
                <button
                  key={m}
                  onClick={() => setMood(m)}
                  className={`p-4 rounded-xl ${
                    mood === m
                      ? "bg-purple-600 text-white"
                      : "bg-[#1E162A] text-gray-300"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>

            <div className="mt-6">
              <p className="text-gray-400">Intensity: {intensity}</p>
              <input
                type="range"
                min="1"
                max="10"
                value={intensity}
                onChange={(e) => setIntensity(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Say more..."
              className="mt-4 p-3 rounded-xl bg-[#1E162A] text-white"
            />

            {/* 🔥 PLAYLIST SELECT */}
            <select
              onChange={(e) => setSelectedPlaylist(e.target.value)}
              className="mt-4 p-2 rounded bg-[#1E162A] text-white"
            >
              <option value="">Select Playlist</option>
              {playlists.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            {/* 🔥 BUTTON */}
            <button
              onClick={handleShuffle}
              className="mt-6 bg-purple-600 py-3 rounded-xl text-white"
            >
              {loading ? "Shuffling..." : "Shuffle Playlist"}
            </button>

          </div>
        </div>

        {/* PANEL 3 */}
        <div className="min-w-[500px] h-[70vh] snap-center flex-shrink-0">
          <div className="h-full bg-[#130E1A] rounded-3xl p-8 overflow-y-auto">

            <h2 className="text-2xl text-white mb-6">
              Your Playlist
            </h2>

            {playlist.length === 0 ? (
              <p className="text-gray-500">
                No playlist yet — generate one.
              </p>
            ) : (
              <div className="flex flex-col gap-4">
                {playlist.map((track) => (
                  <div
                    key={track.id}
                    className="p-4 bg-[#1E162A] rounded-xl text-white"
                  >
                    <p>{track.name}</p>
                    <p className="text-sm text-gray-400">
                      {track.artists?.map(a => a.name).join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>

      </div>
    </div>
  )
}