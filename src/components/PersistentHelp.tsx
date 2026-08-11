import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Help } from '../pages/Help'

/** Keeps the Help / zorr.pro page mounted after first visit; hides it on other routes. */
export function PersistentHelp() {
  const { isLoggedIn } = useAuth()
  const { pathname } = useLocation()
  const isHelp = pathname === '/help'
  const [opened, setOpened] = useState(false)

  if (!isLoggedIn && opened) {
    setOpened(false)
  } else if (isHelp && isLoggedIn && !opened) {
    setOpened(true)
  }

  if (!opened) {
    return null
  }

  return (
    <div
      className={isHelp ? 'help-persist' : 'help-persist help-persist--hidden'}
      aria-hidden={!isHelp}
      {...(!isHelp ? { inert: true } : {})}
    >
      <Help />
    </div>
  )
}
