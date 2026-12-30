import type { Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { calculateNetWorth } from './economyEngine';

export interface SupabaseSessionConfig {
  url: string;
  anonKey: string;
  rpc: string;
}

export interface SyncSessionOptions {
  keepalive?: boolean;
}

export function getSupabaseSessionConfig(): SupabaseSessionConfig | null {
  const rawUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
  const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();
  if (!rawUrl || !anonKey) return null;

  let normalized = rawUrl.replace(/\/+$/, '').replace(/\/rest\/v1$/i, '');
  if (!/^https?:\/\//i.test(normalized)) {
    normalized = normalized.includes('.')
      ? `https://${normalized}`
      : `https://${normalized}.supabase.co`;
  }

  return {
    url: normalized,
    anonKey,
    rpc: import.meta.env.VITE_SUPABASE_SESSIONS_RPC?.trim() || 'upsert_sg_survival_session',
  };
}

export function generateSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `sess_${crypto.randomUUID()}`;
  }
  const rand = Math.random().toString(36).slice(2, 12);
  return `sess_${Date.now()}_${rand}`;
}

/**
 * Upserts the player's current run status into Supabase via the SECURITY DEFINER
 * `upsert_sg_survival_session` RPC. Called on Day 1 start, End Day, mid-day game over,
 * manual Save, and pagehide/visibilitychange. Fails silently if offline/unconfigured.
 */
export async function syncSessionToSupabase(
  state: GameState,
  lang: Language,
  fetchImpl: typeof fetch = fetch,
  configOverride?: SupabaseSessionConfig | null,
  options?: SyncSessionOptions
): Promise<boolean> {
  const config = configOverride === undefined ? getSupabaseSessionConfig() : configOverride;
  if (!config || !state.sessionId || state.phase === 'setup') return false;

  const netWorth = state.ending?.finalNetWorth ?? calculateNetWorth(state);
  const safeName = (state.playerName || 'Survivor').trim().slice(0, 40) || 'Survivor';

  const payload = {
    p_session_id: state.sessionId,
    p_player_name: safeName,
    p_character_id: state.characterId,
    p_difficulty: state.difficulty,
    p_lang: lang,
    p_day: Math.min(40, Math.max(1, Math.round(state.day))),
    p_phase: state.phase,
    p_ending_id: state.ending?.id ?? null,
    p_early_reason: state.ending?.earlyReason ?? null,
    p_is_victory: state.ending ? Boolean(state.ending.isVictory) : null,
    p_cash: Math.round(state.cash),
    p_bank_savings: Math.round(state.bankSavings),
    p_debt: Math.round(state.debt),
    p_net_worth: Math.round(netWorth),
    p_housing_id: state.housingId,
    p_current_location: state.currentLocation,
    p_active_job_id: state.activeJob?.jobId ?? null,
    p_health: Math.round(state.stats.health),
    p_stress: Math.round(state.stats.stress),
    p_happiness: Math.round(state.stats.happiness),
    p_skills: Math.round(state.stats.skills),
    p_reputation: Math.round(state.stats.reputation),
    p_achievements_count: state.unlockedAchievements.length,
  };

  try {
    const endpoint = `${config.url}/rest/v1/rpc/${encodeURIComponent(config.rpc)}`;
    const init: RequestInit = {
      method: 'POST',
      headers: {
        apikey: config.anonKey,
        Authorization: `Bearer ${config.anonKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    };
    if (options?.keepalive) {
      init.keepalive = true;
    }
    const res = await fetchImpl(endpoint, init);
    return res.ok;
  } catch {
    return false;
  }
}
