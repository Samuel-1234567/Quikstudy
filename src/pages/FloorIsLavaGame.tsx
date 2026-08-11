import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { GamePoolFilters } from '../components/GamePoolFilters'
import {
  POINTS_PER_CORRECT,
  usePoints,
} from '../context/PointsContext'
import { useGrade } from '../context/GradeContext'
import { useStreak } from '../context/StreakContext'
import type { Question } from '../data/assessments'
import {
  emptyFloorIsLavaLevels,
  FLOOR_IS_LAVA_POWERUP_MAX_LEVEL,
  FLOOR_IS_LAVA_SHOP,
  floorIsLavaHeightGain,
  floorIsLavaPowerupBonus,
  floorIsLavaPowerupCost,
  floorIsLavaPowerupStreakBoost,
  floorIsLavaShopBonus,
  floorIsLavaStreakMultiplier,
  formatStreakBoostPercent,
  formatStreakMultiplier,
  type FloorIsLavaPowerupId,
  type FloorIsLavaPowerupLevels,
} from '../data/floorIsLavaShop'
import {
  CLASSIC_ALL_COURSES,
  createClassicDeck,
  encodeGamePool,
  FLOOR_IS_LAVA_DEFAULT_DIFFICULTY,
  FLOOR_IS_LAVA_DIFFICULTIES,
  FLOOR_IS_LAVA_HEIGHT_PER_CORRECT,
  FLOOR_IS_LAVA_POINTS_PER_CORRECT,
  floorIsLavaHeight,
  floorIsLavaRiseRate,
  formatClassicTime,
  getFloorIsLavaDifficulty,
  getGamePoolTitle,
  type FloorIsLavaDifficulty,
  type FloorIsLavaDifficultyId,
  type GameSubjectFilter,
} from '../data/games'
import './FloorIsLavaGame.css'

type Phase = 'ready' | 'playing' | 'done'

const DANGER_CLEARANCE_FT = 80

const FLOOR_IS_LAVA_POINTS_RATE =
  FLOOR_IS_LAVA_POINTS_PER_CORRECT / POINTS_PER_CORRECT

function formatFeet(value: number) {
  return `${Math.max(0, Math.floor(value)).toLocaleString()} ft`
}

function formatSignedFeet(value: number) {
  const rounded = Math.round(value)
  if (rounded > 0) return `+${rounded.toLocaleString()} ft`
  if (rounded < 0) return `${rounded.toLocaleString()} ft`
  return '0 ft'
}

export function FloorIsLavaGame() {
  const { addCorrectAnswers } = usePoints()
  const { grade, setGrade } = useGrade()
  const { recordActivity } = useStreak()
  const [phase, setPhase] = useState<Phase>('ready')
  const [subject, setSubject] = useState<GameSubjectFilter>('all')
  const [courseSelection, setCourseSelection] =
    useState<string>(CLASSIC_ALL_COURSES)
  const [difficultyId, setDifficultyId] = useState<FloorIsLavaDifficultyId>(
    FLOOR_IS_LAVA_DEFAULT_DIFFICULTY,
  )
  const [question, setQuestion] = useState<Question | null>(null)
  const [selected, setSelected] = useState<number | null>(null)
  const [correctCount, setCorrectCount] = useState(0)
  const [answeredCount, setAnsweredCount] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [activeCourseTitle, setActiveCourseTitle] = useState('All courses')
  const [activeDifficulty, setActiveDifficulty] = useState<FloorIsLavaDifficulty>(
    () => getFloorIsLavaDifficulty(FLOOR_IS_LAVA_DEFAULT_DIFFICULTY),
  )
  const [playerHeight, setPlayerHeight] = useState(
    () => getFloorIsLavaDifficulty(FLOOR_IS_LAVA_DEFAULT_DIFFICULTY).startHeight,
  )
  const [lavaHeight, setLavaHeight] = useState(0)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [peakClearance, setPeakClearance] = useState(
    () => getFloorIsLavaDifficulty(FLOOR_IS_LAVA_DEFAULT_DIFFICULTY).startHeight,
  )
  const [powerupLevels, setPowerupLevels] = useState<FloorIsLavaPowerupLevels>(
    emptyFloorIsLavaLevels,
  )
  const [correctStreak, setCorrectStreak] = useState(0)
  const [lastHeightDelta, setLastHeightDelta] = useState(0)
  const [lastCoinsEarned, setLastCoinsEarned] = useState(0)
  const [coinsEarnedThisRun, setCoinsEarnedThisRun] = useState(0)
  const [pointsEarned, setPointsEarned] = useState(0)
  const [coins, setCoins] = useState(0)
  const [shopNotice, setShopNotice] = useState('')
  const deckRef = useRef<ReturnType<typeof createClassicDeck> | null>(null)
  const finishedRef = useRef(false)
  const correctRef = useRef(0)
  const coinsEarnedRef = useRef(0)
  const coinsRef = useRef(0)
  const playerHeightRef = useRef(
    getFloorIsLavaDifficulty(FLOOR_IS_LAVA_DEFAULT_DIFFICULTY).startHeight,
  )
  const powerupLevelsRef = useRef<FloorIsLavaPowerupLevels>(
    emptyFloorIsLavaLevels(),
  )
  const correctStreakRef = useRef(0)
  const startTimeRef = useRef(0)
  const peakClearanceRef = useRef(
    getFloorIsLavaDifficulty(FLOOR_IS_LAVA_DEFAULT_DIFFICULTY).startHeight,
  )
  const difficultyRef = useRef(
    getFloorIsLavaDifficulty(FLOOR_IS_LAVA_DEFAULT_DIFFICULTY),
  )

  useEffect(() => {
    try {
      localStorage.removeItem('quikstudy-floor-is-lava-coins')
    } catch {
      // Ignore storage access errors.
    }
  }, [])

  const finishRound = useCallback(() => {
    if (finishedRef.current) return
    finishedRef.current = true
    addCorrectAnswers(correctRef.current, FLOOR_IS_LAVA_POINTS_RATE)
    setPointsEarned(correctRef.current * FLOOR_IS_LAVA_POINTS_PER_CORRECT)
    recordActivity()
    setCoinsEarnedThisRun(coinsEarnedRef.current)
    setPeakClearance(peakClearanceRef.current)
    setPhase('done')
  }, [addCorrectAnswers, recordActivity])

  const poolId = encodeGamePool(subject, courseSelection)
  const selectedDifficulty = getFloorIsLavaDifficulty(difficultyId)
  const heightBonus = floorIsLavaShopBonus(powerupLevels)
  const heightPerCorrect = FLOOR_IS_LAVA_HEIGHT_PER_CORRECT + heightBonus
  const nextStreakMultiplier = floorIsLavaStreakMultiplier(
    correctStreak + 1,
    powerupLevels,
  )

  function applyPlayerHeight(nextHeight: number) {
    const safe = Math.max(0, nextHeight)
    playerHeightRef.current = safe
    setPlayerHeight(safe)
    return safe
  }

  function addCoins(amount: number) {
    const earned = Math.max(0, Math.floor(amount))
    if (earned <= 0) return
    const next = coinsRef.current + earned
    coinsRef.current = next
    setCoins(next)
    coinsEarnedRef.current += earned
    setLastCoinsEarned(earned)
  }

  function spendCoins(amount: number) {
    const cost = Math.floor(amount)
    if (cost <= 0) return true
    if (coinsRef.current < cost) return false
    const next = coinsRef.current - cost
    coinsRef.current = next
    setCoins(next)
    return true
  }

  function buyPowerup(id: FloorIsLavaPowerupId) {
    const powerup = FLOOR_IS_LAVA_SHOP.find((item) => item.id === id)
    if (!powerup) return

    const currentLevel = powerupLevelsRef.current[id] ?? 0
    if (currentLevel >= FLOOR_IS_LAVA_POWERUP_MAX_LEVEL) {
      setShopNotice(`${powerup.title} is already max level.`)
      return
    }

    const nextLevel = currentLevel + 1
    const cost = floorIsLavaPowerupCost(powerup, nextLevel)
    if (!spendCoins(cost)) {
      setShopNotice('Not enough coins.')
      return
    }

    const next = { ...powerupLevelsRef.current, [id]: nextLevel }
    powerupLevelsRef.current = next
    setPowerupLevels(next)
    if (powerup.kind === 'streak') {
      const boost = floorIsLavaPowerupStreakBoost(powerup, nextLevel)
      setShopNotice(
        `${powerup.title} Lv ${nextLevel}/${FLOOR_IS_LAVA_POWERUP_MAX_LEVEL} · ${formatStreakBoostPercent(boost)} streak`,
      )
      return
    }
    const totalBonus = floorIsLavaPowerupBonus(powerup, nextLevel)
    setShopNotice(
      `${powerup.title} Lv ${nextLevel}/${FLOOR_IS_LAVA_POWERUP_MAX_LEVEL} · +${totalBonus} ft/correct`,
    )
  }

  function resetForLobby() {
    const empty = emptyFloorIsLavaLevels()
    powerupLevelsRef.current = empty
    correctStreakRef.current = 0
    coinsEarnedRef.current = 0
    coinsRef.current = 0
    setPowerupLevels(empty)
    setCorrectStreak(0)
    setLastHeightDelta(0)
    setLastCoinsEarned(0)
    setCoinsEarnedThisRun(0)
    setPointsEarned(0)
    setCoins(0)
    setShopNotice('')
    setPhase('ready')
  }

  function startRound() {
    const deck = createClassicDeck(poolId, grade)
    const first = deck.next()
    if (!first) return

    const difficulty = getFloorIsLavaDifficulty(difficultyId)
    deckRef.current = deck
    finishedRef.current = false
    correctRef.current = 0
    correctStreakRef.current = 0
    difficultyRef.current = difficulty
    playerHeightRef.current = difficulty.startHeight
    peakClearanceRef.current = difficulty.startHeight
    startTimeRef.current = Date.now()
    setActiveDifficulty(difficulty)
    setActiveCourseTitle(getGamePoolTitle(poolId, grade))
    setQuestion(first)
    setSelected(null)
    setCorrectCount(0)
    setAnsweredCount(0)
    setRevealed(false)
    setCorrectStreak(0)
    setLastHeightDelta(0)
    setLastCoinsEarned(0)
    coinsEarnedRef.current = 0
    coinsRef.current = 0
    setCoinsEarnedThisRun(0)
    setPointsEarned(0)
    setCoins(0)
    setShopNotice('')
    setPlayerHeight(difficulty.startHeight)
    setLavaHeight(0)
    setElapsedSeconds(0)
    setPeakClearance(difficulty.startHeight)
    setPhase('playing')
  }

  useEffect(() => {
    if (phase !== 'playing') return

    const tick = window.setInterval(() => {
      const difficulty = difficultyRef.current
      const elapsed = (Date.now() - startTimeRef.current) / 1000
      const lava = floorIsLavaHeight(
        elapsed,
        difficulty.baseRiseRate,
        difficulty.riseAcceleration,
      )
      const clearance = playerHeightRef.current - lava

      setElapsedSeconds(elapsed)
      setLavaHeight(lava)

      if (clearance > peakClearanceRef.current) {
        peakClearanceRef.current = clearance
      }

      if (lava >= playerHeightRef.current) {
        finishRound()
      }
    }, 100)

    return () => window.clearInterval(tick)
  }, [phase, finishRound])

  function handleChoice(choiceIndex: number) {
    if (revealed || phase !== 'playing' || !question) return
    if (lavaHeight >= playerHeightRef.current) return

    const isCorrect = choiceIndex === question.correctIndex
    setSelected(choiceIndex)
    setRevealed(true)
    setAnsweredCount((count) => count + 1)

    if (isCorrect) {
      const nextStreak = correctStreakRef.current + 1
      correctStreakRef.current = nextStreak
      setCorrectStreak(nextStreak)

      const gain = floorIsLavaHeightGain(
        powerupLevelsRef.current,
        nextStreak,
        FLOOR_IS_LAVA_HEIGHT_PER_CORRECT,
      )
      setLastHeightDelta(gain)
      correctRef.current += 1
      setCorrectCount((count) => count + 1)
      addCoins(difficultyRef.current.coinsPerCorrect)
      applyPlayerHeight(playerHeightRef.current + gain)
      return
    }

    const drop = difficultyRef.current.heightPerWrong
    correctStreakRef.current = 0
    setCorrectStreak(0)
    setLastHeightDelta(-drop)
    setLastCoinsEarned(0)
    const nextHeight = applyPlayerHeight(playerHeightRef.current - drop)
    if (lavaHeight >= nextHeight) {
      finishRound()
    }
  }

  function handleNext() {
    if (!revealed || phase !== 'playing') return

    if (lavaHeight >= playerHeightRef.current) {
      finishRound()
      return
    }

    const next = deckRef.current?.next() ?? null
    if (!next) {
      finishRound()
      return
    }

    setQuestion(next)
    setSelected(null)
    setRevealed(false)
    setLastHeightDelta(0)
    setLastCoinsEarned(0)
  }

  const clearance = Math.max(0, playerHeight - lavaHeight)
  const inDanger = phase === 'playing' && clearance <= DANGER_CLEARANCE_FT
  const riseRate = floorIsLavaRiseRate(
    elapsedSeconds,
    activeDifficulty.baseRiseRate,
    activeDifficulty.riseAcceleration,
  )
  const shaftMax =
    Math.max(playerHeight, lavaHeight, activeDifficulty.startHeight) + 40
  const lavaPct = Math.min(100, (lavaHeight / shaftMax) * 100)
  const playerPct = Math.min(100, (playerHeight / shaftMax) * 100)
  const survivedLabel = formatClassicTime(Math.floor(elapsedSeconds))

  function renderShop(compact = false) {
    return (
      <section
        className={`lava__shop${compact ? ' lava__shop--compact' : ''}`}
        aria-label="Powerup shop"
      >
        <div className="lava__shop-header">
          <h2 className="lava__shop-title">Shop</h2>
          <p className="lava__shop-balance">
            {coins.toLocaleString()} coins · {heightPerCorrect} ft/correct
            {correctStreak > 0
              ? ` · ${formatStreakMultiplier(nextStreakMultiplier)} next`
              : ''}
          </p>
        </div>
        <ul className="lava__shop-list">
          {FLOOR_IS_LAVA_SHOP.map((powerup) => {
            const level = powerupLevels[powerup.id] ?? 0
            const maxed = level >= FLOOR_IS_LAVA_POWERUP_MAX_LEVEL
            const nextLevel = level + 1
            const cost = floorIsLavaPowerupCost(powerup, nextLevel)
            const canAfford = !maxed && coins >= cost
            const heightNow = floorIsLavaPowerupBonus(powerup, level)
            const streakNow = floorIsLavaPowerupStreakBoost(powerup, level)
            const bonusLabel =
              level <= 0
                ? ''
                : powerup.kind === 'streak'
                  ? ` · ${formatStreakBoostPercent(streakNow)} streak now`
                  : ` · +${heightNow} ft now`
            return (
              <li key={powerup.id} className="lava__shop-item">
                <div className="lava__shop-copy">
                  <p className="lava__shop-item-title">
                    {powerup.title}
                    <span className="lava__shop-level">
                      {' '}
                      Lv {level}/{FLOOR_IS_LAVA_POWERUP_MAX_LEVEL}
                    </span>
                  </p>
                  <p className="lava__shop-item-blurb">
                    {powerup.blurb}
                    {bonusLabel}
                  </p>
                  <div
                    className="lava__shop-pips"
                    aria-hidden="true"
                  >
                    {Array.from(
                      { length: FLOOR_IS_LAVA_POWERUP_MAX_LEVEL },
                      (_, index) => (
                        <span
                          key={index}
                          className={`lava__shop-pip${
                            index < level ? ' lava__shop-pip--on' : ''
                          }`}
                        />
                      ),
                    )}
                  </div>
                </div>
                <button
                  type="button"
                  className={`lava__shop-buy${
                    maxed ? ' lava__shop-buy--owned' : ''
                  }`}
                  onClick={() => buyPowerup(powerup.id)}
                  disabled={maxed || !canAfford}
                >
                  {maxed
                    ? 'Max'
                    : level === 0
                      ? `${cost} coins`
                      : `Lv ${nextLevel} · ${cost}`}
                </button>
              </li>
            )
          })}
        </ul>
        {shopNotice ? (
          <p className="lava__shop-notice" role="status">
            {shopNotice}
          </p>
        ) : null}
      </section>
    )
  }

  return (
    <main className="page lava">
      <div className="lava__toolbar">
        <Link to="/games" className="lava__back">
          ← Games
        </Link>
        {phase === 'playing' ? (
          <div className="lava__toolbar-stats">
            {correctStreak > 0 ? (
              <span className="lava__streak" aria-live="polite">
                {correctStreak} streak ·{' '}
                {formatStreakMultiplier(nextStreakMultiplier)} next
              </span>
            ) : null}
            <span
              className={`lava__clearance${inDanger ? ' lava__clearance--danger' : ''}`}
              aria-live="polite"
            >
              {formatFeet(clearance)} clear
            </span>
          </div>
        ) : null}
      </div>

      {phase === 'ready' ? (
        <section className="lava__panel">
          <p className="lava__eyebrow">Game</p>
          <h1>Floor is Lava</h1>
          <p className="lava__support">
            Pick a difficulty, then climb. Correct answers raise you, earn{' '}
            {FLOOR_IS_LAVA_POINTS_PER_CORRECT} points each, and earn coins
            (streaks multiply height); wrong answers drop you. Spend coins in
            the shop for more height or stronger streaks — harder modes pay more
            coins per correct.
          </p>

          <fieldset className="lava__difficulty">
            <legend className="lava__course-label">Difficulty</legend>
            <div
              className="lava__difficulty-options"
              role="radiogroup"
              aria-label="Difficulty"
            >
              {FLOOR_IS_LAVA_DIFFICULTIES.map((option) => {
                const active = difficultyId === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={`lava__difficulty-option${
                      active ? ' lava__difficulty-option--active' : ''
                    }`}
                    onClick={() => setDifficultyId(option.id)}
                  >
                    <span className="lava__difficulty-label">
                      {option.label}
                    </span>
                    <span className="lava__difficulty-blurb">{option.blurb}</span>
                  </button>
                )
              })}
            </div>
            <p className="lava__difficulty-summary">
              {selectedDifficulty.startHeight} ft start · −
              {selectedDifficulty.heightPerWrong} ft on miss ·{' '}
              {selectedDifficulty.coinsPerCorrect} coins/correct
            </p>
          </fieldset>

          <GamePoolFilters
            grade={grade}
            subject={subject}
            courseSelection={courseSelection}
            onGradeChange={setGrade}
            onSubjectChange={setSubject}
            onCourseChange={setCourseSelection}
          />

          {renderShop()}

          <button type="button" className="lava__cta" onClick={startRound}>
            Start climbing
          </button>
        </section>
      ) : null}

      {phase === 'playing' && question ? (
        <div className="lava__play">
          <aside className="lava__shaft" aria-hidden="true">
            <div className="lava__shaft-well">
              <div
                className="lava__fill"
                style={{ height: `${lavaPct}%` }}
              />
              <div
                className={`lava__you${inDanger ? ' lava__you--danger' : ''}`}
                style={{ bottom: `${playerPct}%` }}
              />
            </div>
            <div className="lava__shaft-stats">
              <p>
                <span className="lava__stat-label">You</span>
                <span className="lava__stat-value">
                  {formatFeet(playerHeight)}
                </span>
              </p>
              <p>
                <span className="lava__stat-label">Lava</span>
                <span className="lava__stat-value">
                  {formatFeet(lavaHeight)}
                </span>
              </p>
              <p>
                <span className="lava__stat-label">Climb</span>
                <span className="lava__stat-value">
                  {heightPerCorrect} ft
                  {correctStreak > 0
                    ? ` · ${formatStreakMultiplier(nextStreakMultiplier)}`
                    : ''}
                </span>
              </p>
              <p>
                <span className="lava__stat-label">Rise</span>
                <span className="lava__stat-value">
                  {riseRate.toFixed(1)} ft/s
                </span>
              </p>
            </div>
          </aside>

          <div className="lava__play-main">
            {renderShop(true)}

            <section
              className="lava__panel lava__panel--play"
              aria-live="polite"
            >
            <p className="lava__progress">
              {activeDifficulty.label} · {activeCourseTitle}
              {answeredCount > 0
                ? ` · ${correctCount} correct · ${survivedLabel}`
                : ' · Climb!'}
            </p>
              <h1 className="lava__prompt">{question.prompt}</h1>
              <ul className="lava__choices">
                {question.choices.map((choice, choiceIndex) => {
                  const isSelected = selected === choiceIndex
                  const isCorrect = choiceIndex === question.correctIndex
                  let stateClass = ''
                  if (revealed && isCorrect) {
                    stateClass = ' lava__choice--correct'
                  } else if (revealed && isSelected && !isCorrect) {
                    stateClass = ' lava__choice--wrong'
                  }

                  return (
                    <li key={`${question.id}-${choiceIndex}`}>
                      <button
                        type="button"
                        className={`lava__choice${stateClass}`}
                        onClick={() => handleChoice(choiceIndex)}
                        disabled={revealed}
                      >
                        {choice}
                      </button>
                    </li>
                  )
                })}
              </ul>

              {revealed ? (
                <div className="lava__feedback">
                  <p
                    className={`lava__height-delta${
                      lastHeightDelta < 0
                        ? ' lava__height-delta--down'
                        : ' lava__height-delta--up'
                    }`}
                  >
                    {formatSignedFeet(lastHeightDelta)}
                    {lastCoinsEarned > 0
                      ? ` · +${lastCoinsEarned.toLocaleString()} coins`
                      : null}
                    {lastHeightDelta > 0 && correctStreak >= 2
                      ? ` · ${formatStreakMultiplier(
                          floorIsLavaStreakMultiplier(
                            correctStreak,
                            powerupLevels,
                          ),
                        )} streak`
                      : null}
                    {lastHeightDelta < 0 ? ' · streak broken' : null}
                  </p>
                  <p className="lava__explanation">{question.explanation}</p>
                  <button
                    type="button"
                    className="lava__cta"
                    onClick={handleNext}
                  >
                    {lavaHeight >= playerHeight ? 'See results' : 'Next'}
                  </button>
                </div>
              ) : null}
            </section>
          </div>
        </div>
      ) : null}

      {phase === 'done' ? (
        <section className="lava__panel">
          <p className="lava__eyebrow">Caught by lava</p>
          <h1>Game over</h1>
          <p className="lava__score">
            <span className="lava__score-value">{survivedLabel}</span>
            <span className="lava__score-total"> survived</span>
          </p>
          <p className="lava__support">
            {activeDifficulty.label} · {activeCourseTitle} · {correctCount}{' '}
            correct
            {answeredCount > 0 ? ` · ${answeredCount} answered` : ''} · peaked{' '}
            {formatFeet(peakClearance)} above the lava · +
            {coinsEarnedThisRun.toLocaleString()} coins earned
            {pointsEarned > 0
              ? ` · +${pointsEarned.toLocaleString()} points`
              : ''}
            .
          </p>
          <div className="lava__actions">
            <button
              type="button"
              className="lava__cta"
              onClick={resetForLobby}
            >
              Play again
            </button>
            <Link to="/games" className="lava__secondary">
              Back to Games
            </Link>
          </div>
        </section>
      ) : null}
    </main>
  )
}
