import { useEffect, useRef, useState } from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../assets/quikstudy-logo.svg'
import { useAuth } from '../context/AuthContext'
import { usePoints } from '../context/PointsContext'
import { useStreak } from '../context/StreakContext'
import './Navbar.css'

export function Navbar() {
  const { isLoggedIn, name } = useAuth()
  const { points } = usePoints()
  const { streak } = useStreak()
  const [displayPoints, setDisplayPoints] = useState(points)
  const [gain, setGain] = useState<number | null>(null)
  const [bumping, setBumping] = useState(false)
  const previousPoints = useRef(points)
  const skipInitial = useRef(true)
  const initial = (name.trim()[0] || 'L').toUpperCase()

  useEffect(() => {
    if (!isLoggedIn) return

    if (skipInitial.current) {
      skipInitial.current = false
      setDisplayPoints(points)
      previousPoints.current = points
      return
    }

    const from = previousPoints.current
    const to = points

    if (to <= from) {
      setDisplayPoints(to)
      previousPoints.current = to
      return
    }

    const delta = to - from
    const duration = Math.min(1400, 500 + delta * 0.35)
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches

    setGain(delta)
    setBumping(true)

    if (reduceMotion) {
      setDisplayPoints(to)
      previousPoints.current = to
      const clearGain = window.setTimeout(() => {
        setGain(null)
        setBumping(false)
      }, 900)
      return () => window.clearTimeout(clearGain)
    }

    let frame = 0
    const start = performance.now()

    function tick(now: number) {
      const progress = Math.min(1, (now - start) / duration)
      const eased = 1 - (1 - progress) ** 3
      setDisplayPoints(Math.round(from + delta * eased))

      if (progress < 1) {
        frame = requestAnimationFrame(tick)
        return
      }

      setDisplayPoints(to)
      previousPoints.current = to
    }

    frame = requestAnimationFrame(tick)
    const clearGain = window.setTimeout(() => {
      setGain(null)
      setBumping(false)
    }, duration + 700)

    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(clearGain)
    }
  }, [points, isLoggedIn])

  const streakLabel =
    streak === 1 ? '1 day streak' : `${streak} day streak`

  if (!isLoggedIn) {
    return (
      <header className="navbar navbar--guest">
        <NavLink to="/" className="navbar__brand" end>
          <img
            src={logo}
            alt=""
            className="navbar__logo"
            width={32}
            height={32}
          />
          <span className="navbar__wordmark">Quikstudy</span>
        </NavLink>
        <div className="navbar__guest-actions">
          <NavLink to="/signup" className="navbar__signup">
            Sign up
          </NavLink>
          <NavLink to="/login" className="navbar__login">
            Log in
          </NavLink>
        </div>
      </header>
    )
  }

  return (
    <header className="navbar">
      <NavLink to="/" className="navbar__brand" end>
        <img src={logo} alt="" className="navbar__logo" width={32} height={32} />
        <span className="navbar__wordmark">Quikstudy</span>
      </NavLink>

      <nav className="navbar__links" aria-label="Main">
        <NavLink to="/learn" className="navbar__link">
          Learn
        </NavLink>
        <NavLink to="/explore" className="navbar__link">
          Explore
        </NavLink>
        <NavLink to="/prep" className="navbar__link">
          Prep
        </NavLink>
        <NavLink to="/badges" className="navbar__link">
          Badges
        </NavLink>
        <NavLink to="/games" className="navbar__link">
          Games
        </NavLink>
        <NavLink to="/leaderboard" className="navbar__link">
          Leaderboard
        </NavLink>
        <NavLink to="/help" className="navbar__link">
          Help
        </NavLink>
      </nav>

      <NavLink
        to="/profile"
        className="navbar__profile"
        aria-label={`Profile, ${points} points, ${streakLabel}`}
      >
        <span className="navbar__points-wrap">
          {gain != null && (
            <span className="navbar__points-gain" aria-hidden="true">
              +{gain.toLocaleString()}
            </span>
          )}
          <span
            className={`navbar__points${bumping ? ' navbar__points--bump' : ''}`}
          >
            {displayPoints.toLocaleString()}
          </span>
        </span>
        <span className="navbar__avatar-stack">
          <span className="navbar__avatar" aria-hidden="true">
            {initial}
          </span>
          <span className="navbar__streak" aria-hidden="true">
            {streakLabel}
          </span>
        </span>
        <span className="navbar__profile-label">Profile</span>
      </NavLink>
    </header>
  )
}
