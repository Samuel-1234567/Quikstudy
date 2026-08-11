export type RacePowerupId = 'slow' | 'shield' | 'boost'

export type RacePowerup = {
  id: RacePowerupId
  title: string
  blurb: string
  /** Harmful powerups can be blocked by Shield. */
  harmful: boolean
}

export const RACE_POWERUP_EVERY = 3

export const RACE_SLOW_MS = 5000

export const RACE_POWERUPS: Record<RacePowerupId, RacePowerup> = {
  slow: {
    id: 'slow',
    title: 'Slow',
    blurb: 'Freeze your opponent for 5 seconds.',
    harmful: true,
  },
  shield: {
    id: 'shield',
    title: 'Shield',
    blurb: 'Block the next harmful powerup used against you.',
    harmful: false,
  },
  boost: {
    id: 'boost',
    title: 'Boost',
    blurb: 'Your next correct answer counts as two.',
    harmful: false,
  },
}

const POWERUP_IDS = Object.keys(RACE_POWERUPS) as RacePowerupId[]

export function randomRacePowerup(): RacePowerupId {
  const index = Math.floor(Math.random() * POWERUP_IDS.length)
  return POWERUP_IDS[index] ?? 'boost'
}

export function isRacePowerupId(value: string): value is RacePowerupId {
  return value in RACE_POWERUPS
}
