import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Auth.css'

export function ConfirmEmail() {
  const navigate = useNavigate()
  const {
    isLoggedIn,
    isLoading,
    pendingConfirmation,
    resendConfirmationCode,
  } = useAuth()
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [resending, setResending] = useState(false)

  useEffect(() => {
    if (isLoggedIn) {
      navigate('/explore', { replace: true })
    }
  }, [isLoggedIn, navigate])

  if (isLoading) {
    return null
  }

  if (isLoggedIn) {
    return <Navigate to="/explore" replace />
  }

  if (!pendingConfirmation) {
    return <Navigate to="/signup" replace />
  }

  async function handleResend() {
    setError('')
    setNotice('')
    setResending(true)

    const result = await resendConfirmationCode()
    setResending(false)

    if (!result.ok) {
      setError(result.error)
      return
    }

    setNotice('A new confirmation email was sent. Check your inbox.')
  }

  return (
    <main className="auth">
      <div className="auth__panel">
        <h1 className="auth__brand">Quikstudy</h1>
        <p className="auth__headline">Confirm your email</p>
        <p className="auth__support">
          We sent a confirmation link to{' '}
          <span className="auth__email">{pendingConfirmation.email}</span>.
          Open that email and click the link to finish signing up.
        </p>

        <p className="auth__waiting" role="status">
          Waiting for you to confirm…
        </p>

        {error ? <p className="auth__error">{error}</p> : null}
        {notice ? <p className="auth__notice">{notice}</p> : null}

        <p className="auth__footer">
          Didn’t get it?{' '}
          <button
            type="button"
            className="auth__link-button"
            onClick={handleResend}
            disabled={resending}
          >
            {resending ? 'Sending…' : 'Resend email'}
          </button>
        </p>
        <p className="auth__footer auth__footer--muted">
          Wrong email?{' '}
          <Link className="auth__link" to="/signup">
            Go back
          </Link>
        </p>
      </div>
    </main>
  )
}
