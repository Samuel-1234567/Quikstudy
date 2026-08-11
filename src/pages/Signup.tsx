import { useState, type FormEvent } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { GoogleSignInButton } from '../components/GoogleSignInButton'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export function Signup() {
  const navigate = useNavigate()
  const { isLoggedIn, isLoading, startEmailConfirmation, loginWithGoogle } =
    useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  if (isLoading) {
    return null
  }

  if (isLoggedIn) {
    return <Navigate to="/learn" replace />
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()

    if (!trimmedName || !trimmedEmail || !password) {
      setError('Fill in your name, email, and password.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Enter a valid email address.')
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setSubmitting(true)
    const result = await startEmailConfirmation(
      trimmedName,
      trimmedEmail,
      password,
    )
    setSubmitting(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    navigate(result.needsConfirmation ? '/confirm-email' : '/explore', {
      replace: true,
    })
  }

  async function handleGoogle() {
    setError('')
    setSubmitting(true)
    const result = await loginWithGoogle('/explore')
    if (!result.ok) {
      setSubmitting(false)
      setError(result.error)
    }
  }

  return (
    <main className="auth">
      <div className="auth__panel">
        <h1 className="auth__brand">Quikstudy</h1>
        <p className="auth__headline">Start learning</p>
        <p className="auth__support">
          Create an account to save progress and earn points as you go.
        </p>

        <GoogleSignInButton onClick={handleGoogle} disabled={submitting} />

        <div className="auth__divider" role="separator" aria-label="or">
          <span>or</span>
        </div>

        <form className="auth__form" onSubmit={handleSubmit} noValidate>
          <div className="auth__field">
            <label className="auth__label" htmlFor="signup-name">
              Name
            </label>
            <input
              id="signup-name"
              className="auth__input"
              type="text"
              name="name"
              autoComplete="name"
              placeholder="Alex"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="auth__field">
            <label className="auth__label" htmlFor="signup-email">
              Email
            </label>
            <input
              id="signup-email"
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
            <label className="auth__label" htmlFor="signup-password">
              Password
            </label>
            <input
              id="signup-password"
              className="auth__input"
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="At least 6 characters"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={6}
            />
          </div>

          {error ? <p className="auth__error">{error}</p> : null}

          <button type="submit" className="auth__submit" disabled={submitting}>
            {submitting ? 'Sending email…' : 'Create account'}
          </button>
        </form>

        <p className="auth__footer">
          Already have an account?{' '}
          <Link className="auth__link" to="/login">
            Log in
          </Link>
        </p>
      </div>
    </main>
  )
}
