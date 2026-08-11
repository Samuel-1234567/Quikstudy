import { useEffect, useState, type FormEvent } from 'react'
import { useLocation } from 'react-router-dom'
import './Help.css'

const HELP_PASSWORD = 'samwise14'

export function Help() {
  const { pathname } = useLocation()
  const isHelp = pathname === '/help'
  const [unlocked, setUnlocked] = useState(false)
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [frameReady, setFrameReady] = useState(false)

  useEffect(() => {
    if (!isHelp) {
      setUnlocked(false)
      setPassword('')
      setError('')
    }
  }, [isHelp])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (password !== HELP_PASSWORD) {
      setError('Incorrect password.')
      return
    }

    setError('')
    setPassword('')
    setUnlocked(true)
    setFrameReady(true)
  }

  return (
    <main className="page help">
      <header className="help__header">
        <h1>Help</h1>
      </header>

      {!unlocked ? (
        <form className="help__gate" onSubmit={handleSubmit} noValidate>
          <label className="help__gate-label" htmlFor="help-password">
            Password
          </label>
          <input
            id="help-password"
            className="help__gate-input"
            type="password"
            name="password"
            autoComplete="off"
            autoFocus={isHelp}
            value={password}
            onChange={(event) => {
              setPassword(event.target.value)
              if (error) setError('')
            }}
          />
          {error ? <p className="help__gate-error">{error}</p> : null}
          <button type="submit" className="help__gate-submit">
            Unlock
          </button>
        </form>
      ) : null}

      {frameReady ? (
        <div
          className={
            unlocked ? 'help__window' : 'help__window help__window--hidden'
          }
          role="region"
          aria-label="zorr.pro"
          aria-hidden={!unlocked}
          {...(!unlocked ? { inert: true } : {})}
        >
          <div className="help__window-chrome">
            <span className="help__window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="help__window-title">zorr.pro</span>
          </div>
          <iframe
            className="help__frame"
            src="https://zorr.pro"
            title="zorr.pro"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allow="fullscreen"
          />
        </div>
      ) : null}
    </main>
  )
}
