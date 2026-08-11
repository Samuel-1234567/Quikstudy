import { Link } from 'react-router-dom'
import { GAMES } from '../data/games'
import './Games.css'

export function Games() {
  return (
    <main className="page games">
      <header className="games__header">
        <h1>Games</h1>
        <p>Practice with short rounds that sharpen what you’ve been learning.</p>
      </header>

      <ul className="games__grid">
        {GAMES.map((game) => (
          <li key={game.id}>
            <Link to={game.path} className="games__card">
              <span className="games__card-label">Play</span>
              <h2 className="games__card-title">{game.title}</h2>
              <p className="games__card-blurb">{game.blurb}</p>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
