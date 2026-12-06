import { ACHIEVEMENTS } from '../data/achievements';
import { ACHIEVEMENTS_ZH } from '../i18n/dataZh';
import type { Language } from '../i18n/ui';
import type { AchievementDef, GameState } from '../types/game';
import { appendDiaryLog } from './gameController';

export interface UnlockedAchievementInfo {
  id: string;
  tier: AchievementDef['tier'];
  icon: string;
  title: string;
  description: string;
}

export function getAchievementLocalized(
  ach: AchievementDef,
  lang: Language
): UnlockedAchievementInfo {
  if (lang === 'zh') {
    const zh = ACHIEVEMENTS_ZH[ach.id];
    if (zh) {
      return {
        id: ach.id,
        tier: ach.tier,
        icon: ach.icon,
        title: zh.title,
        description: zh.description,
      };
    }
  }
  return {
    id: ach.id,
    tier: ach.tier,
    icon: ach.icon,
    title: ach.title,
    description: ach.description,
  };
}

export function evaluateAchievements(
  state: GameState,
  lang: Language = 'en'
): { state: GameState; newlyUnlocked: UnlockedAchievementInfo[] } {
  const existing = new Set(state.unlockedAchievements ?? []);
  const newlyUnlocked: UnlockedAchievementInfo[] = [];

  for (const ach of ACHIEVEMENTS) {
    if (existing.has(ach.id)) continue;
    if (ach.check(state)) {
      existing.add(ach.id);
      newlyUnlocked.push(getAchievementLocalized(ach, lang));
    }
  }

  if (newlyUnlocked.length === 0) {
    return { state, newlyUnlocked };
  }

  let nextState: GameState = {
    ...state,
    unlockedAchievements: Array.from(existing),
  };

  for (const item of newlyUnlocked) {
    const prefix =
      item.tier === 'legendary'
        ? lang === 'zh'
          ? '传说成就解锁'
          : 'Legendary achievement'
        : lang === 'zh'
          ? '成就解锁'
          : 'Achievement unlocked';
    nextState = appendDiaryLog(nextState, 'social', `${item.icon} ${prefix}: ${item.title}`);
  }

  return { state: nextState, newlyUnlocked };
}
