import { isSupabaseConfigured, supabase } from './supabase'

export type LeaderboardEntry = {
  userId: string
  displayName: string
  points: number
  updatedAt: string
}

export async function syncLeaderboardScore(options: {
  userId: string
  displayName: string
  points: number
}): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'Supabase is not configured.' }
  }

  const { error } = await supabase.from('leaderboard').upsert(
    {
      user_id: options.userId,
      display_name: options.displayName.trim() || 'Learner',
      points: Math.max(0, Math.floor(options.points)),
      updated_at: new Date().toISOString(),
    },
    { onConflict: 'user_id' },
  )

  if (error) {
    return { ok: false, error: error.message }
  }

  return { ok: true }
}

export async function fetchLeaderboard(
  limit = 50,
): Promise<
  | { ok: true; entries: LeaderboardEntry[] }
  | { ok: false; error: string; missingTable?: boolean }
> {
  if (!isSupabaseConfigured()) {
    return { ok: false, error: 'Supabase is not configured.' }
  }

  const { data, error } = await supabase
    .from('leaderboard')
    .select('user_id, display_name, points, updated_at')
    .order('points', { ascending: false })
    .limit(limit)

  if (error) {
    const missingTable =
      error.code === '42P01' ||
      error.message.toLowerCase().includes('does not exist') ||
      error.message.toLowerCase().includes('schema cache')
    return {
      ok: false,
      error: missingTable
        ? 'Leaderboard table is missing. Run supabase/leaderboard.sql in the Supabase SQL Editor.'
        : error.message,
      missingTable,
    }
  }

  return {
    ok: true,
    entries: (data ?? []).map((row) => ({
      userId: row.user_id as string,
      displayName: (row.display_name as string) || 'Learner',
      points: Number(row.points) || 0,
      updatedAt: (row.updated_at as string) ?? '',
    })),
  }
}
