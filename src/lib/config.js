export const redirectUri =
  import.meta.env.MODE === "development"
    ? "http://127.0.0.1:5173/callback"
    : "https://your-app.vercel.app/callback";