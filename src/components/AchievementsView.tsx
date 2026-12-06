import React from 'react';
import { Award, Lock, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/achievements';
import { getAchievementLocalized } from '../engine/achievementEngine';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { AchievementTier, GameState } from '../types/game';

interface AchievementsViewProps {
  lang: Language;
  state: GameState;
}

const TIER_ORDER: AchievementTier[] = ['legendary', 'epic', 'rare', 'common'];

const TIER_BADGE_STYLES: Record<AchievementTier, string> = {
  legendary: 'bg-amber-100 text-amber-900 border-amber-300',
  epic: 'bg-purple-100 text-purple-900 border-purple-300',
  rare: 'bg-sky-100 text-sky-900 border-sky-300',
  common: 'bg-slate-100 text-slate-700 border-slate-300',
};

export const AchievementsView: React.FC<AchievementsViewProps> = ({ lang, state }) => {
  const t = UI_STRINGS[lang];
  const unlockedSet = new Set(state.unlockedAchievements ?? []);
  const unlockedCount = unlockedSet.size;
  const totalCount = ACHIEVEMENTS.length;
  const pct = Math.round((unlockedCount / totalCount) * 100);

  const sorted = [...ACHIEVEMENTS].sort((a, b) => {
    const aUnlocked = unlockedSet.has(a.id) ? 0 : 1;
    const bUnlocked = unlockedSet.has(b.id) ? 0 : 1;
    if (aUnlocked !== bUnlocked) return aUnlocked - bUnlocked;
    return TIER_ORDER.indexOf(a.tier) - TIER_ORDER.indexOf(b.tier);
  });

  return (
    <div className="space-y-4">
      <div className="win-panel-inset p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2 font-bold text-base text-slate-900">
            <Trophy className="w-5 h-5 text-amber-500" />
            <span>{t.achievementsTitle}</span>
          </div>
          <p className="text-xs text-slate-600">{t.achievementsSubtitle}</p>
        </div>
        <div className="flex items-center gap-2 font-mono-num">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300 text-xs font-bold">
            {unlockedCount} / {totalCount} ({pct}%)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sorted.map((ach) => {
          const unlocked = unlockedSet.has(ach.id);
          const loc = getAchievementLocalized(ach, lang);
          const isLegendary = ach.tier === 'legendary';

          return (
            <div
              key={ach.id}
              className={`rounded-2xl border p-4 transition-all ${
                unlocked
                  ? isLegendary
                    ? 'bg-gradient-to-br from-amber-50 via-white to-orange-50 border-amber-300 shadow-sm'
                    : 'bg-white border-emerald-300 shadow-sm'
                  : 'bg-slate-100/80 border-slate-200 opacity-75'
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 border ${
                    unlocked
                      ? isLegendary
                        ? 'bg-amber-100 border-amber-300'
                        : 'bg-emerald-50 border-emerald-200'
                      : 'bg-slate-200 border-slate-300 grayscale'
                  }`}
                >
                  {unlocked ? loc.icon : <Lock className="w-4 h-4 text-slate-500" />}
                </div>

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border ${TIER_BADGE_STYLES[ach.tier]}`}
                    >
                      {t.achievementTierLabels[ach.tier]}
                    </span>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 ${
                        unlocked
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {unlocked && <Award className="w-3 h-3" />}
                      {unlocked ? t.achievementUnlockedTag : t.achievementLockedTag}
                    </span>
                  </div>

                  <div className="font-bold text-sm text-slate-900 leading-snug">
                    {loc.title}
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{loc.description}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
