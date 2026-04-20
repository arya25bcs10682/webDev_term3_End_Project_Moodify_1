import { useEffect } from "react"
import { useNavigate } from "react-router-dom"

export default function Callback() {
  const navigate = useNavigate()

  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const code = params.get("code")

    if (!code) {
      console.error("No code found ❌")
      return
    }

    fetch("http://localhost:5000/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ code })
    })
      .then(res => res.json())
      .then(data => {
        if (!data.access_token) {
          console.error("No access token returned ❌", data)
          return
        }

        localStorage.setItem("spotify_token", data.access_token)
        console.log("TOKEN:", data.access_token)

        navigate("/")
      })
      .catch(err => {
        console.error("Token exchange failed ❌", err)
      })

  }, [navigate])

  return (
    <div className="text-white text-center mt-20">
      Logging in...
    </div>
  )
}