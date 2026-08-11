import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { GamePoolFilters } from '../components/GamePoolFilters'
import { useAuth } from '../context/AuthContext'
import { useGrade } from '../context/GradeContext'
import {
  POINTS_PER_CORRECT,
  usePoints,
} from '../context/PointsContext'
import { useStreak } from '../context/StreakContext'
import type { Question } from '../data/assessments'
import {
  CLASSIC_ALL_COURSES,
  createClassicDeck,
  encodeGamePool,
  formatGamePoolKey,
  parseGamePool,
  RACE_POINTS_PER_CORRECT,
  RACE_TARGET,
  serializeGamePool,
  type GameSubjectFilter,
} from '../data/games'
import {
  RACE_POWERUP_EVERY,
  RACE_POWERUPS,
  RACE_SLOW_MS,
  randomRacePowerup,
  type RacePowerupId,
} from '../data/racePowerups'
import { isSupabaseConfigured } from '../lib/supabase'
import {
  activateRacePowerup,
  cancelRace,
  createRace,
  isPlayerSlowed,
  joinRace,
  listWaitingRaces,
  playerHasShield,
  quickMatch,
  reportRaceScore,
  subscribeToRace,
  type Race,
} from '../lib/race'
import './RaceGame.css'

type Phase = 'lobby' | 'waiting' | 'playing' | 'finished'

const RACE_POINTS_RATE = RACE_POINTS_PER_CORRECT / POINTS_PER_CORRECT

function playerScore(race: Race, userId: string) {
  if (userId === race.hostId) return race.hostScore
  if (userId === race.guestId) return race.guestScore
  return 0
}

function opponentScore(race: Race, userId: string) {
  if (userId === race.hostId) return race.guestScore
  if (userId === race.guestId) return race.hostScore
  return 0
}

function opponentName(race: Race, userId: string) {
  if (userId === race.hostId) return race.guestName ?? 'Opponent'
  if (userId === race.guestId) return race.hostName
  return 'Opponent'
}

export function RaceGame() {
  const { userId, name } = useAuth()
  const { grade, setGrade } = useGrade()
  const { addCorrectAnswers } = usePoints()
  const { recordActivity } = useStreak()
  const [phase, setPhase] = useState<Phase>('lobby')
  const [subject, setSubject] = useState<GameSubjectFilter>('all')
  const [courseSelection, setCourseSelection] =
    useState<string>(CLASSIC_ALL_COURSES)
  const [search, setSearch] = useState('')
  const [openRaces, setOpenRaces] = useState<Race[]>([])
  const [lobbyError, setLobbyError] = useState('')
  const [lobbyLoading, setLobbyLoading] = useState(false)
  const [race, setRace] = useState<Race | null>(null)
  const [question, setQuestion] = useState<Question | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [myScore, setMyScore] = useState(0)
  const [pointsEarned, setPointsEarned] = useState(0)
  const [lifetimeCorrects, setLifetimeCorrects] = useState(0)
  const [heldPowerup, setHeldPowerup] = useState<RacePowerupId | null>(null)
  const [boostArmed, setBoostArmed] = useState(false)
  const [powerupNotice, setPowerupNotice] = useState('')
  const [slowSecondsLeft, setSlowSecondsLeft] = useState(0)
  const [activatingPowerup, setActivatingPowerup] = useState(false)
  const deckRef = useRef<ReturnType<typeof createClassicDeck> | null>(null)
  const finishedRef = useRef(false)
  const unsubscribeRef = useRef<(() => void) | null>(null)
  const myScoreRef = useRef(0)
  const lifetimeCorrectsRef = useRef(0)
  const boostArmedRef = useRef(false)

  const clearSubscription = useCallback(() => {
    unsubscribeRef.current?.()
    unsubscribeRef.current = null
  }, [])

  const refreshLobby = useCallback(async () => {
    if (!isSupabaseConfigured()) {
      setLobbyError(
        'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to your .env file.',
      )
      return
    }

    setLobbyLoading(true)
    const result = await listWaitingRaces({
      query: search,
      excludeUserId: userId,
    })
    setLobbyLoading(false)

    if (!result.ok) {
      setLobbyError(result.error)
      setOpenRaces([])
      return
    }

    setLobbyError('')
    setOpenRaces(result.races)
  }, [search, userId])

  useEffect(() => {
    if (phase !== 'lobby') return
    void refreshLobby()
    const timer = window.setInterval(() => {
      void refreshLobby()
    }, 4000)
    return () => window.clearInterval(timer)
  }, [phase, refreshLobby])

  useEffect(() => {
    return () => clearSubscription()
  }, [clearSubscription])

  useEffect(() => {
    if (phase !== 'playing' || !race) {
      setSlowSecondsLeft(0)
      return
    }

    function tick() {
      if (!race) return
      const until =
        userId === race.hostId
          ? race.hostSlowedUntil
          : race.guestSlowedUntil
      if (!until) {
        setSlowSecondsLeft(0)
        return
      }
      const remaining = Math.max(
        0,
        Math.ceil((new Date(until).getTime() - Date.now()) / 1000),
      )
      setSlowSecondsLeft(remaining)
    }

    tick()
    const timer = window.setInterval(tick, 250)
    return () => window.clearInterval(timer)
  }, [phase, race, userId])

  function attachRace(next: Race) {
    clearSubscription()
    setRace(next)
    unsubscribeRef.current = subscribeToRace(next.id, (updated) => {
      setRace(updated)
    })
  }

  function beginPlaying(next: Race) {
    finishedRef.current = false
    myScoreRef.current = 0
    lifetimeCorrectsRef.current = 0
    boostArmedRef.current = false
    setMyScore(0)
    setLifetimeCorrects(0)
    setPointsEarned(0)
    setHeldPowerup(null)
    setBoostArmed(false)
    setPowerupNotice('')
    setSelected(null)
    setRevealed(false)
    const pool = parseGamePool(next.courseId)
    const deck = createClassicDeck(pool.courseId, pool.grade)
    deckRef.current = deck
    setQuestion(deck.next())
    setPhase('playing')
    recordActivity()
  }

  const poolId = encodeGamePool(subject, courseSelection)
  const racePoolKey = serializeGamePool(grade, poolId)

  async function handleHost() {
    setLobbyError('')
    setLobbyLoading(true)
    const result = await createRace({
      userId,
      displayName: name,
      courseId: racePoolKey,
    })
    setLobbyLoading(false)
    if (!result.ok) {
      setLobbyError(result.error)
      return
    }
    attachRace(result.race)
    setPhase('waiting')
  }

  async function handleQuickMatch() {
    setLobbyError('')
    setLobbyLoading(true)
    const result = await quickMatch({
      userId,
      displayName: name,
      courseId: racePoolKey,
    })
    setLobbyLoading(false)
    if (!result.ok) {
      setLobbyError(result.error)
      return
    }
    attachRace(result.race)
    if (result.role === 'guest' || result.race.status === 'active') {
      beginPlaying(result.race)
    } else {
      setPhase('waiting')
    }
  }

  async function handleJoin(raceId: string) {
    setLobbyError('')
    setLobbyLoading(true)
    const result = await joinRace({
      raceId,
      userId,
      displayName: name,
    })
    setLobbyLoading(false)
    if (!result.ok) {
      setLobbyError(result.error)
      void refreshLobby()
      return
    }
    attachRace(result.race)
    beginPlaying(result.race)
  }

  async function handleCancelWait() {
    if (!race) return
    await cancelRace(race.id, userId)
    clearSubscription()
    setRace(null)
    setPhase('lobby')
    void refreshLobby()
  }

  useEffect(() => {
    if (!race) return

    if (phase === 'waiting' && race.status === 'active') {
      beginPlaying(race)
      return
    }

    if (phase === 'waiting' && race.status === 'cancelled') {
      clearSubscription()
      setRace(null)
      setPhase('lobby')
      setLobbyError('The race was cancelled.')
      return
    }

    if (phase === 'playing' && race.status === 'finished') {
      finishLocal()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, race?.status, race?.id, clearSubscription])

  function finishLocal() {
    if (finishedRef.current) return
    finishedRef.current = true
    if (myScoreRef.current > 0) {
      addCorrectAnswers(myScoreRef.current, RACE_POINTS_RATE)
      setPointsEarned(myScoreRef.current * RACE_POINTS_PER_CORRECT)
    }
    recordActivity()
    setPhase('finished')
  }

  function grantPowerupIfEarned(nextLifetime: number) {
    if (nextLifetime <= 0 || nextLifetime % RACE_POWERUP_EVERY !== 0) return
    const powerup = randomRacePowerup()
    setHeldPowerup(powerup)
    setPowerupNotice(`Powerup earned: ${RACE_POWERUPS[powerup].title}`)
  }

  async function handleActivatePowerup() {
    if (!race || !heldPowerup || activatingPowerup || race.status !== 'active') {
      return
    }

    setActivatingPowerup(true)
    const powerup = heldPowerup
    const result = await activateRacePowerup({
      raceId: race.id,
      userId,
      powerup,
    })
    setActivatingPowerup(false)

    if (!result.ok) {
      setPowerupNotice(result.error)
      return
    }

    setHeldPowerup(null)
    setRace(result.race)

    if (powerup === 'boost') {
      boostArmedRef.current = true
      setBoostArmed(true)
      setPowerupNotice('Boost armed — next correct counts as two.')
      return
    }

    if (powerup === 'shield') {
      setPowerupNotice('Shield up — the next harmful powerup will be blocked.')
      return
    }

    if (result.blocked) {
      setPowerupNotice(`${opponentName(result.race, userId)} blocked Slow with a shield.`)
      return
    }

    setPowerupNotice(`Slow used — ${opponentName(result.race, userId)} is frozen.`)
  }

  async function handleChoice(choiceIndex: number) {
    if (
      revealed ||
      phase !== 'playing' ||
      !question ||
      !race ||
      race.status !== 'active' ||
      isPlayerSlowed(race, userId)
    ) {
      return
    }

    const isCorrect = choiceIndex === question.correctIndex
    setSelected(choiceIndex)
    setRevealed(true)

    let nextScore = myScoreRef.current
    if (isCorrect) {
      const gain = boostArmedRef.current ? 2 : 1
      if (boostArmedRef.current) {
        boostArmedRef.current = false
        setBoostArmed(false)
        setPowerupNotice('Boost used — +2 correct!')
      }
      nextScore = myScoreRef.current + gain
      const nextLifetime = lifetimeCorrectsRef.current + 1
      lifetimeCorrectsRef.current = nextLifetime
      setLifetimeCorrects(nextLifetime)
      grantPowerupIfEarned(nextLifetime)
    } else {
      nextScore = Math.max(0, myScoreRef.current - 1)
    }

    myScoreRef.current = nextScore
    setMyScore(nextScore)

    const result = await reportRaceScore({
      raceId: race.id,
      userId,
      score: nextScore,
      isHost: race.hostId === userId,
      target: race.target,
    })

    if (result.ok) {
      setRace(result.race)
      if (result.race.status === 'finished') {
        window.setTimeout(() => finishLocal(), 350)
        return
      }
    }

    window.setTimeout(() => {
      if (finishedRef.current) return
      const next = deckRef.current?.next() ?? null
      setQuestion(next)
      setSelected(null)
      setRevealed(false)
    }, isCorrect ? 450 : 700)
  }

  function handleBackToLobby() {
    clearSubscription()
    setRace(null)
    setQuestion(null)
    setHeldPowerup(null)
    setBoostArmed(false)
    setPowerupNotice('')
    setPhase('lobby')
    void refreshLobby()
  }

  const theirScore = race ? opponentScore(race, userId) : 0
  const theirName = race ? opponentName(race, userId) : 'Opponent'
  const iWon = race?.winnerId === userId
  const target = race?.target ?? RACE_TARGET
  const amSlowed = race ? isPlayerSlowed(race, userId) : false
  const haveShield = race ? playerHasShield(race, userId) : false
  const powerupProgress = lifetimeCorrects % RACE_POWERUP_EVERY
  const held = heldPowerup ? RACE_POWERUPS[heldPowerup] : null

  return (
    <main className="page race">
      <div className="race__toolbar">
        <Link to="/games" className="race__back">
          ← Games
        </Link>
        {phase === 'playing' && race ? (
          <span className="race__target-label">First to {target}</span>
        ) : null}
      </div>

      {phase === 'lobby' ? (
        <section className="race__panel">
          <p className="race__eyebrow">Game</p>
          <h1>Race</h1>
          <p className="race__support">
            Search for a player hosting a race, or host your own. First to{' '}
            {RACE_TARGET} correct answers wins. Every {RACE_POWERUP_EVERY}{' '}
            correct answers earns a powerup — Slow, Shield, or Boost.
          </p>

          <GamePoolFilters
            grade={grade}
            subject={subject}
            courseSelection={courseSelection}
            onGradeChange={setGrade}
            onSubjectChange={setSubject}
            onCourseChange={setCourseSelection}
          />

          <label className="race__field">
            <span className="race__field-label">Search players</span>
            <input
              className="race__input"
              type="search"
              placeholder="Type a name…"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              autoComplete="off"
            />
          </label>

          <div className="race__lobby-actions">
            <button
              type="button"
              className="race__cta"
              onClick={() => void handleQuickMatch()}
              disabled={lobbyLoading}
            >
              Quick match
            </button>
            <button
              type="button"
              className="race__cta race__cta--secondary"
              onClick={() => void handleHost()}
              disabled={lobbyLoading}
            >
              Host a race
            </button>
          </div>

          {lobbyError ? (
            <p className="race__error" role="alert">
              {lobbyError}
            </p>
          ) : null}

          <div className="race__open">
            <div className="race__open-head">
              <h2>Open races</h2>
              <button
                type="button"
                className="race__refresh"
                onClick={() => void refreshLobby()}
                disabled={lobbyLoading}
              >
                Refresh
              </button>
            </div>
            {lobbyLoading && openRaces.length === 0 ? (
              <p className="race__muted">Looking for players…</p>
            ) : openRaces.length === 0 ? (
              <p className="race__muted">
                {search.trim()
                  ? 'No open races match that name. Host one and wait for a challenger.'
                  : 'No one is waiting right now. Host a race or try Quick match.'}
              </p>
            ) : (
              <ul className="race__list">
                {openRaces.map((entry) => (
                  <li key={entry.id} className="race__list-item">
                    <div>
                      <p className="race__list-name">{entry.hostName}</p>
                      <p className="race__list-meta">
                        {formatGamePoolKey(entry.courseId)} · to{' '}
                        {entry.target}
                      </p>
                    </div>
                    <button
                      type="button"
                      className="race__join"
                      onClick={() => void handleJoin(entry.id)}
                      disabled={lobbyLoading}
                    >
                      Race
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ) : null}

      {phase === 'waiting' && race ? (
        <section className="race__panel">
          <p className="race__eyebrow">Waiting</p>
          <h1>Find an opponent</h1>
          <p className="race__support">
            Your race is open as <strong>{name || 'you'}</strong>. Other players
            can search for your name and join. Course:{' '}
            {formatGamePoolKey(race.courseId)}.
          </p>
          <p className="race__waiting" role="status">
            Waiting for another player to join…
          </p>
          <button
            type="button"
            className="race__cta race__cta--secondary"
            onClick={() => void handleCancelWait()}
          >
            Cancel race
          </button>
        </section>
      ) : null}

      {phase === 'playing' && race && question ? (
        <section className="race__panel race__panel--play" aria-live="polite">
          <div className="race__scoreboard" aria-label="Race scoreboard">
            <div className="race__score-card race__score-card--you">
              <span className="race__score-label">You</span>
              <span className="race__score-value">
                {myScore}
                <span className="race__score-of">/{target}</span>
              </span>
            </div>
            <div className="race__score-vs" aria-hidden="true">
              vs
            </div>
            <div className="race__score-card">
              <span className="race__score-label">{theirName}</span>
              <span className="race__score-value">
                {theirScore}
                <span className="race__score-of">/{target}</span>
              </span>
            </div>
          </div>

          <div className="race__meters" aria-hidden="true">
            <div className="race__meter">
              <span
                className="race__meter-fill race__meter-fill--you"
                style={{ width: `${Math.min(100, (myScore / target) * 100)}%` }}
              />
            </div>
            <div className="race__meter">
              <span
                className="race__meter-fill"
                style={{
                  width: `${Math.min(100, (theirScore / target) * 100)}%`,
                }}
              />
            </div>
          </div>

          <div className="race__powerups">
            <div className="race__power-progress" aria-label="Powerup progress">
              <span className="race__power-progress-label">
                Powerup {powerupProgress}/{RACE_POWERUP_EVERY}
              </span>
              <div className="race__power-dots" aria-hidden="true">
                {Array.from({ length: RACE_POWERUP_EVERY }, (_, index) => (
                  <span
                    key={index}
                    className={`race__power-dot${
                      index < powerupProgress ? ' race__power-dot--on' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="race__status-chips">
              {haveShield ? (
                <span className="race__chip race__chip--shield">Shield</span>
              ) : null}
              {boostArmed ? (
                <span className="race__chip race__chip--boost">Boost</span>
              ) : null}
              {amSlowed ? (
                <span className="race__chip race__chip--slow">
                  Slowed {slowSecondsLeft}s
                </span>
              ) : null}
            </div>

            {held ? (
              <button
                type="button"
                className="race__power-use"
                onClick={() => void handleActivatePowerup()}
                disabled={activatingPowerup || amSlowed}
                title={held.blurb}
              >
                Use {held.title}
              </button>
            ) : (
              <span className="race__power-empty">No powerup yet</span>
            )}
          </div>

          {powerupNotice ? (
            <p className="race__power-notice" role="status">
              {powerupNotice}
            </p>
          ) : null}

          {amSlowed ? (
            <p className="race__slowed" role="status">
              You’re slowed — wait {slowSecondsLeft || Math.ceil(RACE_SLOW_MS / 1000)}s
            </p>
          ) : null}

          <h1 className="race__prompt">{question.prompt}</h1>
          <ul className="race__choices">
            {question.choices.map((choice, choiceIndex) => {
              const isSelected = selected === choiceIndex
              const isCorrect = choiceIndex === question.correctIndex
              let stateClass = ''
              if (revealed && isCorrect) stateClass = ' race__choice--correct'
              else if (revealed && isSelected && !isCorrect) {
                stateClass = ' race__choice--wrong'
              }

              return (
                <li key={`${question.id}-${choiceIndex}`}>
                  <button
                    type="button"
                    className={`race__choice${stateClass}`}
                    onClick={() => void handleChoice(choiceIndex)}
                    disabled={
                      revealed || race.status !== 'active' || amSlowed
                    }
                  >
                    {choice}
                  </button>
                </li>
              )
            })}
          </ul>
        </section>
      ) : null}

      {phase === 'finished' && race ? (
        <section className="race__panel">
          <p className="race__eyebrow">Race over</p>
          <h1>{iWon ? 'You win!' : race.winnerId ? 'Close one' : 'Race ended'}</h1>
          <p className="race__final-score">
            <span>
              You {playerScore(race, userId)}/{target}
            </span>
            <span aria-hidden="true"> · </span>
            <span>
              {theirName} {opponentScore(race, userId)}/{target}
            </span>
          </p>
          <p className="race__support">
            {pointsEarned > 0
              ? `+${pointsEarned.toLocaleString()} points from this race.`
              : iWon
                ? 'Nice race.'
                : 'Rematch from the lobby whenever you’re ready.'}
          </p>
          <div className="race__lobby-actions">
            <button
              type="button"
              className="race__cta"
              onClick={handleBackToLobby}
            >
              Back to lobby
            </button>
            <Link to="/games" className="race__text-link">
              Games
            </Link>
          </div>
        </section>
      ) : null}
    </main>
  )
}
