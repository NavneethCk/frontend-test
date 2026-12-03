import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import './App.css'

// Vite only exposes env vars prefixed with VITE_ to browser code.
// Set VITE_APP_ENV_MESSAGE in Vercel → Project Settings → Environment Variables.
const envMessage = import.meta.env.VITE_APP_ENV_MESSAGE
const buildMode = import.meta.env.MODE

function Home() {
  return (
    <section>
      <h1>Hello from Devlift 👋</h1>
      <p>This is a basic React + Vite app used to learn Vercel deployment.</p>

      <div className="card">
        <h2>Environment variable check</h2>
        <p>
          <code>VITE_APP_ENV_MESSAGE</code>:{' '}
          {envMessage ? (
            <strong className="ok">{envMessage}</strong>
          ) : (
            <strong className="missing">not set</strong>
          )}
        </p>
        <p>
          Build mode: <code>{buildMode}</code>
        </p>
      </div>
    </section>
  )
}

function About() {
  return (
    <section>
      <h1>About page</h1>
      <p>
        Refresh this page in the browser on your Vercel URL. If it loads (no 404),
        the SPA rewrite in <code>vercel.json</code> is working.
      </p>
    </section>
  )
}

function NotFound() {
  return (
    <section>
      <h1>404</h1>
      <p>This route does not exist in the React app.</p>
    </section>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SpeedInsights />
    </BrowserRouter>
  )
}
