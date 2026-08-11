export type FloorIsLavaPowerupId =
  | 'springs'
  | 'boosters'
  | 'thrusters'
  | 'momentum'

export type FloorIsLavaPowerupLevels = Record<FloorIsLavaPowerupId, number>

export type FloorIsLavaPowerupKind = 'height' | 'streak'

export type FloorIsLavaPowerup = {
  id: FloorIsLavaPowerupId
  title: string
  blurb: string
  kind: FloorIsLavaPowerupKind
  /** Coin cost to unlock level 1; higher levels grow exponentially. */
  baseCost: number
  /**
   * Level-1 power (exponential after that).
   * Height: extra feet per correct.
   * Streak: fractional boost to the streak multiplier (0.2 = +20%).
   */
  powerPerLevel: number
}

export const FLOOR_IS_LAVA_POWERUP_MAX_LEVEL = 10

/** Cost multiplier applied each level above 1. */
export const FLOOR_IS_LAVA_LEVEL_COST_GROWTH = 1.55

/** Height-bonus multiplier applied each level above 1. */
export const FLOOR_IS_LAVA_LEVEL_BONUS_GROWTH = 1.4

/** Streak-boost multiplier applied each level above 1. */
export const FLOOR_IS_LAVA_LEVEL_STREAK_GROWTH = 1.35

export const FLOOR_IS_LAVA_SHOP: FloorIsLavaPowerup[] = [
  {
    id: 'springs',
    title: 'Springs',
    blurb: 'Starts at +15 ft/correct; power grows exponentially each level.',
    kind: 'height',
    baseCost: 40,
    powerPerLevel: 15,
  },
  {
    id: 'boosters',
    title: 'Boosters',
    blurb: 'Starts at +30 ft/correct; power grows exponentially each level.',
    kind: 'height',
    baseCost: 80,
    powerPerLevel: 30,
  },
  {
    id: 'thrusters',
    title: 'Thrusters',
    blurb: 'Starts at +60 ft/correct; power grows exponentially each level.',
    kind: 'height',
    baseCost: 140,
    powerPerLevel: 60,
  },
  {
    id: 'momentum',
    title: 'Momentum',
    blurb:
      'Starts at +20% streak multiplier; boost grows exponentially each level.',
    kind: 'streak',
    baseCost: 100,
    powerPerLevel: 0.2,
  },
]

/** Height lost on a wrong answer (feet). */
export const FLOOR_IS_LAVA_HEIGHT_PER_WRONG = 5

export function emptyFloorIsLavaLevels(): FloorIsLavaPowerupLevels {
  return { springs: 0, boosters: 0, thrusters: 0, momentum: 0 }
}

export function clampFloorIsLavaLevel(level: number): number {
  if (!Number.isFinite(level) || level <= 0) return 0
  return Math.min(FLOOR_IS_LAVA_POWERUP_MAX_LEVEL, Math.floor(level))
}

function exponentialScale(base: number, growth: number, level: number): number {
  return base * growth ** (level - 1)
}

/** Coin cost to buy the next level (current → current+1). */
export function floorIsLavaPowerupCost(
  powerup: FloorIsLavaPowerup,
  nextLevel: number,
): number {
  const level = Math.floor(nextLevel)
  if (level < 1 || level > FLOOR_IS_LAVA_POWERUP_MAX_LEVEL) return 0
  return Math.round(
    exponentialScale(powerup.baseCost, FLOOR_IS_LAVA_LEVEL_COST_GROWTH, level),
  )
}

/** Total height bonus (feet) from one height powerup at the given level. */
export function floorIsLavaPowerupBonus(
  powerup: FloorIsLavaPowerup,
  level: number,
): number {
  if (powerup.kind !== 'height') return 0
  const safeLevel = clampFloorIsLavaLevel(level)
  if (safeLevel <= 0) return 0
  return Math.round(
    exponentialScale(
      powerup.powerPerLevel,
      FLOOR_IS_LAVA_LEVEL_BONUS_GROWTH,
      safeLevel,
    ),
  )
}

/**
 * Fractional streak multiplier boost from one streak powerup (0.2 = +20%).
 * Does not include the base 1× — add onto the streak multiplier product.
 */
export function floorIsLavaPowerupStreakBoost(
  powerup: FloorIsLavaPowerup,
  level: number,
): number {
  if (powerup.kind !== 'streak') return 0
  const safeLevel = clampFloorIsLavaLevel(level)
  if (safeLevel <= 0) return 0
  return exponentialScale(
    powerup.powerPerLevel,
    FLOOR_IS_LAVA_LEVEL_STREAK_GROWTH,
    safeLevel,
  )
}

/** Combined fractional streak boost from all streak shop levels. */
export function floorIsLavaStreakShopBoost(
  levels: FloorIsLavaPowerupLevels,
): number {
  return FLOOR_IS_LAVA_SHOP.reduce((total, powerup) => {
    return (
      total + floorIsLavaPowerupStreakBoost(powerup, levels[powerup.id] ?? 0)
    )
  }, 0)
}

/**
 * Streak multiplier for consecutive correct answers.
 * Streak is the count after the current correct answer lands.
 * Optional shop levels apply Momentum as a % boost on top.
 */
export function floorIsLavaStreakMultiplier(
  streak: number,
  levels: FloorIsLavaPowerupLevels = emptyFloorIsLavaLevels(),
): number {
  let base = 1
  if (streak >= 4) base = 2.5
  else if (streak >= 3) base = 2
  else if (streak >= 2) base = 1.5

  const boost = floorIsLavaStreakShopBoost(levels)
  return base * (1 + boost)
}

export function floorIsLavaShopBonus(
  levels: FloorIsLavaPowerupLevels,
): number {
  return FLOOR_IS_LAVA_SHOP.reduce((total, powerup) => {
    return total + floorIsLavaPowerupBonus(powerup, levels[powerup.id] ?? 0)
  }, 0)
}

/** Feet gained for a correct answer with shop bonus and streak. */
export function floorIsLavaHeightGain(
  levels: FloorIsLavaPowerupLevels,
  streakAfterCorrect: number,
  baseHeight: number,
): number {
  const perQuestion = baseHeight + floorIsLavaShopBonus(levels)
  const multiplier = floorIsLavaStreakMultiplier(streakAfterCorrect, levels)
  return Math.max(0, Math.round(perQuestion * multiplier))
}

export function formatStreakMultiplier(multiplier: number): string {
  const rounded = Math.round(multiplier * 100) / 100
  if (Number.isInteger(rounded)) return `${rounded}×`
  return `${rounded}×`
}

export function formatStreakBoostPercent(boost: number): string {
  const percent = Math.round(boost * 100)
  if (percent <= 0) return '+0%'
  return `+${percent}%`
}
