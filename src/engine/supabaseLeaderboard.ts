import type { CharacterId, DifficultyId, EndingId, LeaderboardEntry } from '../types/game';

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
    table: env?.VITE_SUPABASE_LEADERBOARD_TABLE?.trim() || 'leaderboard',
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
