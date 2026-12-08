import type { CharacterId, DifficultyId, EndingId, LeaderboardEntry } from '../types/game';

export const SEED_LEADERBOARD_ENTRIES: LeaderboardEntry[] = [
  { id: 'seed_01', playerName: 'Wei Jie', characterId: 'malaysian', difficulty: 'hard', endingId: 'permanent_home', score: 9420, finalNetWorth: 14850, achievedAt: '2026-12-01T14:20:00Z' },
  { id: 'seed_02', playerName: 'Clarissa', characterId: 'filipino_service', difficulty: 'hard', endingId: 'comfortable_expat', score: 8760, finalNetWorth: 12400, achievedAt: '2026-12-02T11:05:00Z' },
  { id: 'seed_03', playerName: 'Arjun', characterId: 'indian_it', difficulty: 'normal', endingId: 'comfortable_expat', score: 8190, finalNetWorth: 13600, achievedAt: '2026-12-02T18:45:00Z' },
  { id: 'seed_04', playerName: 'Kyaw Min', characterId: 'myanmar_exile', difficulty: 'hard', endingId: 'stable_worker', score: 7640, finalNetWorth: 8920, achievedAt: '2026-12-03T09:15:00Z' },
  { id: 'seed_05', playerName: 'Lucas', characterId: 'european_expat', difficulty: 'normal', endingId: 'successful_entrepreneur', score: 7310, finalNetWorth: 11950, achievedAt: '2026-12-04T16:30:00Z' },
  { id: 'seed_06', playerName: 'Jia Yi', characterId: 'intl_student', difficulty: 'normal', endingId: 'successful_entrepreneur', score: 6890, finalNetWorth: 9480, achievedAt: '2026-12-05T13:10:00Z' },
  { id: 'seed_07', playerName: 'Jason', characterId: 'local_grad', difficulty: 'normal', endingId: 'stable_worker', score: 6120, finalNetWorth: 8340, achievedAt: '2026-12-05T20:00:00Z' },
  { id: 'seed_08', playerName: 'Siti', characterId: 'malaysian', difficulty: 'normal', endingId: 'stable_worker', score: 5480, finalNetWorth: 6750, achievedAt: '2026-12-06T08:40:00Z' },
  { id: 'seed_09', playerName: 'Aung', characterId: 'myanmar_exile', difficulty: 'easy', endingId: 'barely_surviving', score: 4350, finalNetWorth: 4120, achievedAt: '2026-12-06T21:15:00Z' },
  { id: 'seed_10', playerName: 'Marco', characterId: 'filipino_service', difficulty: 'easy', endingId: 'barely_surviving', score: 3890, finalNetWorth: 3250, achievedAt: '2026-12-07T10:50:00Z' },
];

interface SupabaseConfig {
  url: string;
  anonKey: string;
  table: string;
}

interface SupabaseLeaderboardRow {
  id: string;
  player_name: string;
  character_id: CharacterId;
  difficulty: DifficultyId;
  ending_id: EndingId;
  score: number;
  final_net_worth: number;
  achieved_at: string;
}

export function getSupabaseLeaderboardConfig(): SupabaseConfig | null {
  const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
  const rawUrl = env?.VITE_SUPABASE_URL?.trim();
  const anonKey = env?.VITE_SUPABASE_ANON_KEY?.trim();
  if (!rawUrl || !anonKey) return null;

  return {
    url: rawUrl.replace(/\/+$/, ''),
    anonKey,
    table: env?.VITE_SUPABASE_LEADERBOARD_TABLE?.trim() || 'sg_survival_leaderboard',
  };
}

function mapRowToEntry(row: SupabaseLeaderboardRow): LeaderboardEntry {
  return {
    id: row.id,
    playerName: row.player_name,
    characterId: row.character_id,
    difficulty: row.difficulty,
    endingId: row.ending_id,
    score: Number(row.score),
    finalNetWorth: Number(row.final_net_worth),
    achievedAt: row.achieved_at,
  };
}

export async function fetchRemoteLeaderboard(
  limit = 10,
  fetchImpl: typeof fetch = fetch,
  configOverride?: SupabaseConfig | null
): Promise<LeaderboardEntry[] | null> {
  const config = configOverride === undefined ? getSupabaseLeaderboardConfig() : configOverride;
  if (!config) return null;

  try {
    const endpoint =
      `${config.url}/rest/v1/${encodeURIComponent(config.table)}` +
      `?select=id,player_name,character_id,difficulty,ending_id,score,final_net_worth,achieved_at` +
      `&order=score.desc,final_net_worth.desc&limit=${limit}`;

    const res = await fetchImpl(endpoint, {
      method: 'GET',
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        Accept: 'application/json',
      },
    });
    if (!res.ok) return null;

    const rows = (await res.json()) as SupabaseLeaderboardRow[];
    if (!Array.isArray(rows)) return null;
    return rows
      .filter((r) => r && typeof r.score === 'number' && typeof r.player_name === 'string')
      .map(mapRowToEntry);
  } catch {
    return null;
  }
}

export async function submitVictoryToRemoteLeaderboard(
  entry: LeaderboardEntry,
  fetchImpl: typeof fetch = fetch,
  configOverride?: SupabaseConfig | null
): Promise<boolean> {
  const config = configOverride === undefined ? getSupabaseLeaderboardConfig() : configOverride;
  if (!config) return false;

  try {
    const endpoint = `${config.url}/rest/v1/${encodeURIComponent(config.table)}`;
    const payload: SupabaseLeaderboardRow = {
      id: entry.id,
      player_name: entry.playerName.slice(0, 40),
      character_id: entry.characterId,
      difficulty: entry.difficulty,
      ending_id: entry.endingId,
      score: Math.max(0, Math.round(entry.score)),
      final_net_worth: Math.round(entry.finalNetWorth),
      achieved_at: entry.achievedAt,
    };

    const res = await fetchImpl(endpoint, {
      method: 'POST',
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        'Content-Type': 'application/json',
        Prefer: 'return=minimal',
      },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}
