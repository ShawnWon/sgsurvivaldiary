import React from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { LOCATION_LIST } from '../data/locations';
import { getAchievementLocalized } from '../engine/achievementEngine';
import { calculateSocialNetworkScore } from '../engine/characterEngine';
import {
  getCharLocalized,
  getHousingLocalized,
  getItemLocalized,
  getLocationLocalized,
  getNpcLocalized,
} from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState, LocationId } from '../types/game';
import { PersonaAvatar } from './PersonaAvatar';
import { Compass, HeartHandshake, Languages, Package, RotateCcw, Sparkles, Trophy } from 'lucide-react';

interface EndingScreenProps {
  lang: Language;
  onToggleLang: () => void;
  state: GameState;
  onRestart: () => void;
}

const LOC_SYMBOLS: Record<LocationId, string> = {
  jurong_east: '🧬',
  woodlands: '🌉',
  tampines: '🏊',
  paya_lebar: '🏢',
  bugis: '🎨',
  chinatown: '🏮',
  little_india: '🕌',
  orchard: '🛍️',
  raffles_place: '🏙️',
  marina_bay: '🦁',
  geylang: '🍧',
  clementi: '🎓',
};

export const EndingScreen: React.FC<EndingScreenProps> = ({
  lang,
  onToggleLang,
  state,
  onRestart,
}) => {
  const ending = state.ending;
  if (!ending) return null;

  const t = UI_STRINGS[lang];
  const char = getCharLocalized(state.characterId, lang);
  const housing = getHousingLocalized(state.housingId, lang);
  const social = calculateSocialNetworkScore(state);

  // Best Friend (only unlocked NPCs the player actually interacted with)
  const bestFriendEntry = Object.entries(state.npcs)
    .filter(([, npc]) => npc.unlocked !== false && npc.metCount > 0)
    .sort((a, b) => b[1].relationship - a[1].relationship || b[1].metCount - a[1].metCount)[0];
  const bestFriendDef = bestFriendEntry ? getNpcLocalized(bestFriendEntry[0], lang) : null;

  // Most Visited / Stayed District (combines travel visits + days stayed)
  const districtScores = new Map<LocationId, number>();
  for (const [locId, count] of Object.entries(state.lifetimeStats.locationVisitCounts ?? {})) {
    districtScores.set(locId as LocationId, (districtScores.get(locId as LocationId) ?? 0) + (count ?? 0));
  }
  for (const [locId, days] of Object.entries(state.lifetimeStats.locationStayDays ?? {})) {
    districtScores.set(locId as LocationId, (districtScores.get(locId as LocationId) ?? 0) + (days ?? 0));
  }
  const topLocEntry = Array.from(districtScores.entries()).sort((a, b) => b[1] - a[1])[0];
  const topLocId: LocationId = topLocEntry ? topLocEntry[0] : state.currentLocation;
  const topLocName = getLocationLocalized(topLocId, lang).name;

  // Most Involved Activity
  const topActEntry = Object.entries(state.lifetimeStats.activityCounts ?? {}).sort(
    (a, b) => b[1] - a[1]
  )[0];
  let topActLabel: string | null = null;
  if (topActEntry) {
    for (const rawLoc of LOCATION_LIST) {
      const locData = getLocationLocalized(rawLoc.id, lang);
      const found = locData.actions.find((a) => a.id === topActEntry[0]);
      if (found) {
        topActLabel = found.label;
        break;
      }
    }
  }

  // Most Traded Item
  const topItemEntry = Object.entries(state.lifetimeStats.itemTradeCounts ?? {}).sort(
    (a, b) => b[1] - a[1]
  )[0];
  const topItemDef = topItemEntry ? getItemLocalized(topItemEntry[0], lang) : null;

  return (
    <div className="min-h-screen p-3 sm:p-6 flex items-center justify-center animate-finale-dissolve">
      <div className="w-full max-w-3xl win-panel overflow-hidden shadow-2xl animate-finale-toast">
        <div
          className={`px-5 py-3 flex items-center justify-between ${
            ending.isVictory ? 'win-titlebar-teal' : 'win-titlebar'
          }`}
        >
          <div className="font-bold text-sm sm:text-base flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            <span>{ending.isEarlyGameOver ? t.earlyJourneyEnd : t.complete40Days}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs bg-white/15 px-2.5 py-0.5 rounded-full font-mono-num">
              {t.scoreLabel} {ending.score.toLocaleString()}
            </span>
            <button
              type="button"
              onClick={onToggleLang}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-2.5 py-0.5 text-xs font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{t.langSwitchLabel}</span>
            </button>
          </div>
        </div>

        <div className="p-5 sm:p-6 space-y-5">
          <div className="win-panel-inset p-5 space-y-2.5">
            <div className="inline-block text-xs font-bold px-2.5 py-0.5 bg-slate-900 text-amber-300 rounded-full">
              {ending.badge}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">{ending.title}</h1>
            <p className="text-sm font-semibold text-teal-700">{ending.subtitle}</p>
            <p className="text-sm text-slate-700 pt-1">{ending.summary}</p>
            <p className="text-sm italic text-slate-600 bg-white p-3.5 rounded-xl border border-slate-200">
              {ending.epilogue}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 font-mono-num text-xs">
            <div className="win-panel-inset p-3.5 flex items-center gap-2.5">
              <PersonaAvatar characterId={state.characterId} alt={char.title} size="md" />
              <div className="min-w-0">
                <div className="text-slate-500">{t.characterLabel}</div>
                <div className="font-bold text-sm font-sans mt-0.5 text-slate-900 truncate">
                  {state.playerName}
                </div>
                <div className="text-[11px] text-slate-500 font-sans truncate">{char.title}</div>
              </div>
            </div>
            <div className="win-panel-inset p-3.5">
              <div className="text-slate-500">{t.finalNetWorth}</div>
              <div
                className={`font-extrabold text-base mt-0.5 ${
                  ending.finalNetWorth >= 0 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                ${ending.finalNetWorth.toLocaleString()}
              </div>
              <div className="text-[11px] text-slate-500">
                {t.debtSuffix}: ${state.debt}
              </div>
            </div>
            <div className="win-panel-inset p-3.5">
              <div className="text-slate-500">{t.housingReached}</div>
              <div className="font-bold text-xs font-sans mt-0.5 text-slate-900">{housing.name}</div>
              <div className="text-[11px] text-slate-500">
                {lang === 'zh' ? `第 ${state.day}/40 天` : `Day ${state.day}/40`}
              </div>
            </div>
            <div className="win-panel-inset p-3.5">
              <div className="text-slate-500">{t.finalCondition}</div>
              <div className="font-bold mt-0.5 text-slate-900">
                {t.health} {state.stats.health} · {t.happyShort} {state.stats.happiness}
              </div>
              <div className="text-[11px] text-slate-500">
                {t.skillsShort} {state.stats.skills} · {t.attrLabels.social} {social}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono-num">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              {t.workEarned}: <strong>${state.lifetimeStats.totalEarnedWork}</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              {t.tradingSales}: <strong>${state.lifetimeStats.totalEarnedTrading}</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              {t.debtPaid}: <strong>${state.lifetimeStats.totalDebtPaid}</strong>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              {t.remittedHome}: <strong>${state.lifetimeStats.totalRemitted}</strong>
            </div>
          </div>

          {/* Journey Highlights & Personal Stats */}
          <div className="win-panel-inset p-4 space-y-3">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-rose-500" />
              <span>{lang === 'zh' ? '狮城旅程高光统计' : 'Journey Highlights & Statistics'}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3">
                {bestFriendDef ? (
                  <img
                    src={`/npcs/${bestFriendDef.id}.jpg`}
                    alt={bestFriendDef.name}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="w-14 h-11 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <HeartHandshake className="w-4 h-4 text-rose-500 shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <HeartHandshake className="w-3 h-3 text-rose-500 shrink-0" />
                    <span>{lang === 'zh' ? '最铁好友' : 'Best Friend'}</span>
                  </div>
                  <div className="font-bold text-slate-900 truncate">
                    {bestFriendDef && bestFriendEntry
                      ? `${bestFriendDef.avatarEmoji} ${bestFriendDef.name} (${bestFriendEntry[1].relationship}/100)`
                      : lang === 'zh'
                      ? '暂无深交好友'
                      : 'Solo Survivor'}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3">
                <div className="relative w-14 h-11 rounded-lg bg-teal-50 border border-teal-200 flex items-center justify-center text-xl shrink-0 overflow-hidden">
                  <span aria-hidden="true">{LOC_SYMBOLS[topLocId]}</span>
                  <img
                    src={`/locations/${topLocId}.jpg`}
                    alt={topLocName}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Compass className="w-3 h-3 text-teal-600 shrink-0" />
                    <span>{lang === 'zh' ? '最常打卡街区' : 'Most Visited District'}</span>
                  </div>
                  <div className="font-bold text-slate-900 truncate">
                    {topLocName}
                    {topLocEntry
                      ? lang === 'zh'
                        ? ` (${topLocEntry[1]} 次)`
                        : ` (${topLocEntry[1]}x)`
                      : ''}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3">
                {topActEntry ? (
                  <img
                    src={`/activities/${topActEntry[0]}.jpg`}
                    alt={topActLabel ?? topActEntry[0]}
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                    className="w-16 h-10 rounded-lg object-cover border border-slate-200 shrink-0"
                  />
                ) : (
                  <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                )}
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] text-slate-500 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-500 shrink-0" />
                    <span>{lang === 'zh' ? '最常参与活动' : 'Most Involved Activity'}</span>
                  </div>
                  <div className="font-bold text-slate-900 truncate">
                    {topActLabel && topActEntry
                      ? `${topActLabel} (${topActEntry[1]}${lang === 'zh' ? ' 次' : 'x'})`
                      : lang === 'zh'
                      ? '未参与街区活动'
                      : 'None recorded'}
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-2.5">
                <Package className="w-4 h-4 text-indigo-600 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-500">
                    {lang === 'zh' ? '最常交易货品' : 'Most Traded Item'}
                  </div>
                  <div className="font-bold text-slate-900 truncate">
                    {topItemDef && topItemEntry
                      ? `${topItemDef.icon} ${topItemDef.name} (${topItemEntry[1]}${lang === 'zh' ? ' 件' : ' units'})`
                      : lang === 'zh'
                      ? '未参与市集倒卖'
                      : 'No market trades'}
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono-num text-slate-600 pt-1">
              <div className="bg-white/80 border border-slate-200 rounded-lg px-2.5 py-1.5">
                {lang === 'zh' ? '打卡班次' : 'Shifts'}:{' '}
                <strong className="text-slate-900">{state.lifetimeStats.shiftsWorked}</strong>
              </div>
              <div className="bg-white/80 border border-slate-200 rounded-lg px-2.5 py-1.5">
                {lang === 'zh' ? '完成零工' : 'Side Gigs'}:{' '}
                <strong className="text-slate-900">{state.lifetimeStats.gigsCompleted}</strong>
              </div>
              <div className="bg-white/80 border border-slate-200 rounded-lg px-2.5 py-1.5">
                {lang === 'zh' ? '跨区出行' : 'Trips'}:{' '}
                <strong className="text-slate-900">{state.lifetimeStats.tripsTaken}</strong>
              </div>
              <div className="bg-white/80 border border-slate-200 rounded-lg px-2.5 py-1.5">
                {lang === 'zh' ? '经历事件' : 'Events'}:{' '}
                <strong className="text-slate-900">{state.lifetimeStats.eventsResolved}</strong>
              </div>
            </div>
          </div>

          <div className="win-panel-inset p-3.5 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-slate-800">
              <span className="flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-amber-500" />
                <span>{t.achievementsTitle}</span>
              </span>
              <span className="font-mono-num text-amber-700">
                {(state.unlockedAchievements ?? []).length} / {ACHIEVEMENTS.length}
              </span>
            </div>
            {(state.unlockedAchievements ?? []).length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {(state.unlockedAchievements ?? []).map((id) => {
                  const def = ACHIEVEMENTS.find((a) => a.id === id);
                  if (!def) return null;
                  const loc = getAchievementLocalized(def, lang);
                  return (
                    <span
                      key={id}
                      title={loc.description}
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded-full border ${
                        def.tier === 'legendary'
                          ? 'bg-amber-100 text-amber-900 border-amber-300'
                          : 'bg-white text-slate-800 border-slate-200'
                      }`}
                    >
                      {loc.icon} {loc.title}
                    </span>
                  );
                })}
              </div>
            ) : (
              <div className="text-xs text-slate-500">{t.achievementLockedTag}</div>
            )}
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="win-btn-primary w-full py-3 font-semibold text-base flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            {t.playAgainBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
