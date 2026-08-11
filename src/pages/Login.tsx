import { useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { GoogleSignInButton } from '../components/GoogleSignInButton'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const { isLoggedIn, isLoading, loginWithPassword, loginWithGoogle } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const from =
    (location.state as { from?: string } | null)?.from &&
    typeof (location.state as { from?: string }).from === 'string'
      ? (location.state as { from: string }).from
      : '/explore'

  if (isLoading) {
    return null
  }

  if (isLoggedIn) {
    return <Navigate to="/learn" replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    const trimmedEmail = email.trim()
    if (!trimmedEmail || !password) {
      setError('Enter your email and password.')
      return
    }

    setSubmitting(true)
    const result = await loginWithPassword(trimmedEmail, password)
    setSubmitting(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    navigate(from.startsWith('/') ? from : '/explore', { replace: true })
  }

  async function handleGoogle() {
    setError('')
    setSubmitting(true)
    const result = await loginWithGoogle(from.startsWith('/') ? from : '/explore')
    if (!result.ok) {
      setSubmitting(false)
      setError(result.error)
    }
    // On success, Supabase redirects away from the app.
  }

  return (
    <main className="auth">
      <div className="auth__panel">
        <h1 className="auth__brand">Quikstudy</h1>
        <p className="auth__headline">Welcome back</p>
        <p className="auth__support">
          Log in to pick up your path where you left off.
        </p>

        <GoogleSignInButton onClick={handleGoogle} disabled={submitting} />

        <div className="auth__divider" role="separator" aria-label="or">
          <span>or</span>
        </div>

        <form className="auth__form" onSubmit={handleSubmit} noValidate>
          <div className="auth__field">
            <label className="auth__label" htmlFor="login-email">
              Email
            </label>
            <input
              id="login-email"
              className="auth__input"
              type="email"
              name="email"
              autoComplete="email"
              placeholder="you@school.edu"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="auth__field">
            <label className="auth__label" htmlFor="login-password">
              Password
            </label>
            <input
              id="login-password"
              className="auth__input"
              type="password"
              name="password"
              autoComplete="current-password"
              placeholder="••••••••"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error ? <p className="auth__error">{error}</p> : null}

          <button type="submit" className="auth__submit" disabled={submitting}>
            {submitting ? 'Logging in…' : 'Log in'}
          </button>
        </form>

        <p className="auth__footer">
          New here?{' '}
          <Link className="auth__link" to="/signup">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  )
}
