import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Profile.css'

export function Profile() {
  const navigate = useNavigate()
  const { name, email, logout } = useAuth()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <main className="page profile">
      <header className="profile__header">
        <h1>Profile</h1>
        <p>
          Signed in as {name || 'Learner'}
          {email ? ` (${email})` : ''}.
        </p>
      </header>

      <button type="button" className="profile__logout" onClick={handleLogout}>
        Log out
      </button>
    </main>
  )
}
