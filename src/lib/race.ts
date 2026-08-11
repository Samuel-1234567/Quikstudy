import { isSupabaseConfigured, supabase } from './supabase'
import { RACE_TARGET } from '../data/games'
import { RACE_SLOW_MS, type RacePowerupId } from '../data/racePowerups'

export type RaceStatus = 'waiting' | 'active' | 'finished' | 'cancelled'

export type Race = {
  id: string
  hostId: string
  hostName: string
  guestId: string | null
  guestName: string | null
  status: RaceStatus
  hostScore: number
  guestScore: number
  target: number
  /** Serialized game pool (`grade:courseId`) or legacy bare course id. */
  courseId: string
  winnerId: string | null
  hostSlowedUntil: string | null
  guestSlowedUntil: string | null
  hostShield: boolean
  guestShield: boolean
  createdAt: string
  startedAt: string | null
  finishedAt: string | null
}

type RaceRow = {
  id: string
  host_id: string
  host_name: string
  guest_id: string | null
  guest_name: string | null
  status: RaceStatus
  host_score: number
  guest_score: number
  target: number
  course_id: string
  winner_id: string | null
  host_slowed_until: string | null
  guest_slowed_until: string | null
  host_shield: boolean | null
  guest_shield: boolean | null
  created_at: string
  started_at: string | null
  finished_at: string | null
}

const RACE_COLUMNS =
  'id, host_id, host_name, guest_id, guest_name, status, host_score, guest_score, target, course_id, winner_id, host_slowed_until, guest_slowed_until, host_shield, guest_shield, created_at, started_at, finished_at'

function mapRace(row: RaceRow): Race {
  return {
    id: row.id,
    hostId: row.host_id,
    hostName: row.host_name || 'Learner',
    guestId: row.guest_id,
    guestName: row.guest_name,
    status: row.status,
    hostScore: Number(row.host_score) || 0,
    guestScore: Number(row.guest_score) || 0,
    target: Number(row.target) || RACE_TARGET,
    courseId: row.course_id || 'all',
    winnerId: row.winner_id,
    hostSlowedUntil: row.host_slowed_until,
    guestSlowedUntil: row.guest_slowed_until,
    hostShield: Boolean(row.host_shield),
    guestShield: Boolean(row.guest_shield),
    createdAt: row.created_at,
    startedAt: row.started_at,
    finishedAt: row.finished_at,
  }
}

function missingConfig() {
  return { ok: false as const, error: 'Supabase is not configured.' }
}

function missingTableError(message: string) {
  const lower = message.toLowerCase()
  return (
    lower.includes('does not exist') ||
    lower.includes('schema cache') ||
    lower.includes('42p01')
  )
}

function tableError(message: string) {
  return missingTableError(message)
    ? 'Race table is missing or outdated. Run supabase/race.sql in the Supabase SQL Editor.'
    : message
}

export function isPlayerSlowed(race: Race, userId: string, now = Date.now()) {
  const until =
    userId === race.hostId
      ? race.hostSlowedUntil
      : userId === race.guestId
        ? race.guestSlowedUntil
        : null
  if (!until) return false
  return new Date(until).getTime() > now
}

export function playerHasShield(race: Race, userId: string) {
  if (userId === race.hostId) return race.hostShield
  if (userId === race.guestId) return race.guestShield
  return false
}

export async function listWaitingRaces(options?: {
  query?: string
  excludeUserId?: string
  limit?: number
}): Promise<
  | { ok: true; races: Race[] }
  | { ok: false; error: string; missingTable?: boolean }
> {
  if (!isSupabaseConfigured()) return missingConfig()

  let request = supabase
    .from('races')
    .select(RACE_COLUMNS)
    .eq('status', 'waiting')
    .order('created_at', { ascending: true })
    .limit(options?.limit ?? 30)

  if (options?.excludeUserId) {
    request = request.neq('host_id', options.excludeUserId)
  }

  const trimmed = options?.query?.trim()
  if (trimmed) {
    request = request.ilike('host_name', `%${trimmed}%`)
  }

  const { data, error } = await request

  if (error) {
    return {
      ok: false,
      error: tableError(error.message),
      missingTable: missingTableError(error.message),
    }
  }

  return {
    ok: true,
    races: (data as RaceRow[] | null)?.map(mapRace) ?? [],
  }
}

export async function createRace(options: {
  userId: string
  displayName: string
  courseId: string
}): Promise<{ ok: true; race: Race } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) return missingConfig()

  const { data, error } = await supabase
    .from('races')
    .insert({
      host_id: options.userId,
      host_name: options.displayName.trim() || 'Learner',
      status: 'waiting',
      target: RACE_TARGET,
      course_id: options.courseId,
    })
    .select(RACE_COLUMNS)
    .single()

  if (error || !data) {
    return {
      ok: false,
      error: error ? tableError(error.message) : 'Could not create race.',
    }
  }

  return { ok: true, race: mapRace(data as RaceRow) }
}

export async function joinRace(options: {
  raceId: string
  userId: string
  displayName: string
}): Promise<{ ok: true; race: Race } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) return missingConfig()

  const { data, error } = await supabase
    .from('races')
    .update({
      guest_id: options.userId,
      guest_name: options.displayName.trim() || 'Learner',
      status: 'active',
      started_at: new Date().toISOString(),
    })
    .eq('id', options.raceId)
    .eq('status', 'waiting')
    .is('guest_id', null)
    .neq('host_id', options.userId)
    .select(RACE_COLUMNS)
    .maybeSingle()

  if (error) {
    return { ok: false, error: tableError(error.message) }
  }
  if (!data) {
    return {
      ok: false,
      error: 'That race is no longer available. Try another player.',
    }
  }

  return { ok: true, race: mapRace(data as RaceRow) }
}

export async function quickMatch(options: {
  userId: string
  displayName: string
  courseId: string
}): Promise<
  { ok: true; race: Race; role: 'host' | 'guest' } | { ok: false; error: string }
> {
  const open = await listWaitingRaces({
    excludeUserId: options.userId,
    limit: 30,
  })
  if (!open.ok) return open

  const matching =
    open.races.find((race) => race.courseId === options.courseId) ?? null

  if (matching) {
    const joined = await joinRace({
      raceId: matching.id,
      userId: options.userId,
      displayName: options.displayName,
    })
    if (joined.ok) return { ok: true, race: joined.race, role: 'guest' }
  }

  const created = await createRace(options)
  if (!created.ok) return created
  return { ok: true, race: created.race, role: 'host' }
}

export async function cancelRace(
  raceId: string,
  hostId: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) return missingConfig()

  const { error } = await supabase
    .from('races')
    .update({ status: 'cancelled' })
    .eq('id', raceId)
    .eq('host_id', hostId)
    .eq('status', 'waiting')

  if (error) return { ok: false, error: error.message }
  return { ok: true }
}

export async function reportRaceScore(options: {
  raceId: string
  userId: string
  score: number
  isHost: boolean
  target: number
}): Promise<{ ok: true; race: Race } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) return missingConfig()

  const score = Math.max(0, Math.floor(options.score))
  const reached = score >= options.target
  const patch: Record<string, unknown> = options.isHost
    ? { host_score: score }
    : { guest_score: score }

  if (reached) {
    patch.status = 'finished'
    patch.winner_id = options.userId
    patch.finished_at = new Date().toISOString()
  }

  let request = supabase
    .from('races')
    .update(patch)
    .eq('id', options.raceId)
    .eq('status', 'active')

  if (options.isHost) {
    request = request.eq('host_id', options.userId)
  } else {
    request = request.eq('guest_id', options.userId)
  }

  if (reached) {
    request = request.is('winner_id', null)
  }

  const { data, error } = await request.select(RACE_COLUMNS).maybeSingle()

  if (error) {
    return { ok: false, error: tableError(error.message) }
  }

  if (!data && reached) {
    const current = await fetchRace(options.raceId)
    if (current.ok) return current
    return { ok: false, error: 'Could not update race score.' }
  }

  if (!data) {
    return fetchRace(options.raceId)
  }

  return { ok: true, race: mapRace(data as RaceRow) }
}

export async function activateRacePowerup(options: {
  raceId: string
  userId: string
  powerup: RacePowerupId
}): Promise<
  | { ok: true; race: Race; blocked?: boolean }
  | { ok: false; error: string }
> {
  if (!isSupabaseConfigured()) return missingConfig()

  const current = await fetchRace(options.raceId)
  if (!current.ok) return current
  const race = current.race

  if (race.status !== 'active') {
    return { ok: false, error: 'This race is not active.' }
  }

  const isHost = options.userId === race.hostId
  const isGuest = options.userId === race.guestId
  if (!isHost && !isGuest) {
    return { ok: false, error: 'You are not in this race.' }
  }

  if (options.powerup === 'boost') {
    // Boost is tracked locally; no DB write needed.
    return { ok: true, race }
  }

  if (options.powerup === 'shield') {
    const patch = isHost ? { host_shield: true } : { guest_shield: true }
    const { data, error } = await supabase
      .from('races')
      .update(patch)
      .eq('id', options.raceId)
      .eq('status', 'active')
      .select(RACE_COLUMNS)
      .maybeSingle()

    if (error || !data) {
      return {
        ok: false,
        error: error ? tableError(error.message) : 'Could not activate shield.',
      }
    }
    return { ok: true, race: mapRace(data as RaceRow) }
  }

  // Slow opponent — blocked if they have a shield.
  const opponentIsHost = !isHost
  const opponentHasShield = opponentIsHost ? race.hostShield : race.guestShield
  const slowedUntil = new Date(Date.now() + RACE_SLOW_MS).toISOString()

  const patch = opponentHasShield
    ? opponentIsHost
      ? { host_shield: false }
      : { guest_shield: false }
    : opponentIsHost
      ? { host_slowed_until: slowedUntil }
      : { guest_slowed_until: slowedUntil }

  const { data, error } = await supabase
    .from('races')
    .update(patch)
    .eq('id', options.raceId)
    .eq('status', 'active')
    .select(RACE_COLUMNS)
    .maybeSingle()

  if (error || !data) {
    return {
      ok: false,
      error: error ? tableError(error.message) : 'Could not activate Slow.',
    }
  }

  return {
    ok: true,
    race: mapRace(data as RaceRow),
    blocked: opponentHasShield,
  }
}

export async function fetchRace(
  raceId: string,
): Promise<{ ok: true; race: Race } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) return missingConfig()

  const { data, error } = await supabase
    .from('races')
    .select(RACE_COLUMNS)
    .eq('id', raceId)
    .maybeSingle()

  if (error || !data) {
    return {
      ok: false,
      error: error ? tableError(error.message) : 'Race not found.',
    }
  }

  return { ok: true, race: mapRace(data as RaceRow) }
}

export function subscribeToRace(
  raceId: string,
  onRace: (race: Race) => void,
): () => void {
  const channel = supabase
    .channel(`race-${raceId}`)
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'races',
        filter: `id=eq.${raceId}`,
      },
      (payload) => {
        const row = payload.new as RaceRow | null
        if (row?.id) onRace(mapRace(row))
      },
    )
    .subscribe()

  return () => {
    void supabase.removeChannel(channel)
  }
}
