import { Link, Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Home.css'

export function Home() {
  const { isLoggedIn, isLoading } = useAuth()

  if (isLoading) {
    return null
  }

  if (isLoggedIn) {
    return <Navigate to="/learn" replace />
  }

  return (
    <main className="marketing">
      <section className="marketing__hero" aria-labelledby="marketing-brand">
        <div className="marketing__hero-copy">
          <h1 id="marketing-brand" className="marketing__brand">
            Quikstudy
          </h1>
          <p className="marketing__headline">Study in clear stages.</p>
          <p className="marketing__support">
            Short lessons, quick checks, and progress you can see.
          </p>
          <div className="marketing__actions">
            <Link
              to="/signup"
              className="marketing__cta marketing__cta--primary"
            >
              Get started
            </Link>
            <Link to="/login" className="marketing__cta marketing__cta--ghost">
              Log in
            </Link>
          </div>
        </div>

        <div className="marketing__hero-visual" aria-hidden="true">
          <div className="marketing__stage-plane">
            <div className="marketing__stage-rail">
              <span className="marketing__node marketing__node--done">1</span>
              <span className="marketing__connector" />
              <span className="marketing__node marketing__node--done">2</span>
              <span className="marketing__connector" />
              <span className="marketing__node marketing__node--current">3</span>
              <span className="marketing__connector marketing__connector--faint" />
              <span className="marketing__node" />
            </div>
            <div className="marketing__stage-copy">
              <p className="marketing__stage-eyebrow">Algebra foundations</p>
              <p className="marketing__stage-title">Inequalities</p>
              <p className="marketing__stage-body">
                Compare values, flip signs with care, and check the range that
                works.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="marketing__section" aria-labelledby="marketing-path">
        <h2 id="marketing-path">A path you can follow</h2>
        <p>
          Each course moves stage by stage, so you always know what comes next.
        </p>
      </section>

      <section className="marketing__section" aria-labelledby="marketing-check">
        <h2 id="marketing-check">Check yourself as you go</h2>
        <p>
          Stage quizzes and a final exam keep learning honest—and earn points
          along the way.
        </p>
      </section>

      <section className="marketing__closing" aria-labelledby="marketing-close">
        <h2 id="marketing-close">Ready when you are.</h2>
        <Link to="/signup" className="marketing__cta marketing__cta--primary">
          Start learning
        </Link>
      </section>
    </main>
  )
}
