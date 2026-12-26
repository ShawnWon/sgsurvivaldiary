import React, { useState } from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { LOCATION_LIST } from '../data/locations';
import { getAchievementLocalized } from '../engine/achievementEngine';
import { calculateSocialNetworkScore } from '../engine/characterEngine';
import { generateSummaryCardBlob } from '../engine/shareCardGenerator';
import {
  getCharLocalized,
  getEventLocalized,
  getHousingLocalized,
  getItemLocalized,
  getLocationLocalized,
  getNpcLocalized,
} from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState, LeaderboardEntry, LocationId } from '../types/game';
import { PersonaAvatar } from './PersonaAvatar';
import { Award, Check, Compass, HeartHandshake, Languages, Package, RotateCcw, Share2, Sparkles, Trophy } from 'lucide-react';

interface EndingScreenProps {
  lang: Language;
  onToggleLang: () => void;
  state: GameState;
  leaderboard?: LeaderboardEntry[];
  revealChop?: boolean;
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
  leaderboard = [],
  revealChop = true,
  onRestart,
}) => {
  const [sharing, setSharing] = useState(false);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);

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

  // Most Involved Activity (includes district activities + participated location events)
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
    if (!topActLabel) {
      topActLabel = getEventLocalized(topActEntry[0], lang)?.title ?? null;
    }
  }

  // Most Traded Item
  const topItemEntry = Object.entries(state.lifetimeStats.itemTradeCounts ?? {}).sort(
    (a, b) => b[1] - a[1]
  )[0];
  const topItemDef = topItemEntry ? getItemLocalized(topItemEntry[0], lang) : null;

  // Leaderboard rank calculation for victorious runs
  const sortedLeaderboard = [...leaderboard].sort((a, b) => b.score - a.score);
  const exactIdx = sortedLeaderboard.findIndex(
    (e) =>
      e.score === ending.score &&
      e.playerName === state.playerName &&
      e.characterId === state.characterId
  );
  const leaderboardRank = ending.isVictory
    ? exactIdx >= 0
      ? exactIdx + 1
      : sortedLeaderboard.filter((e) => e.score > ending.score).length + 1
    : null;
  const totalSurvivors = Math.max(sortedLeaderboard.length, leaderboardRank ?? 0);

  // All unlocked achievements sorted rarest-first for Share Card
  const tierPriority: Record<string, number> = { legendary: 0, epic: 1, rare: 2, common: 3 };
  const sortedUnlockedAchievements = (state.unlockedAchievements ?? [])
    .map((id) => ACHIEVEMENTS.find((a) => a.id === id))
    .filter((a): a is (typeof ACHIEVEMENTS)[number] => Boolean(a))
    .map((a) => getAchievementLocalized(a, lang))
    .sort((a, b) => (tierPriority[a.tier] ?? 9) - (tierPriority[b.tier] ?? 9));

  const topActId = topActEntry?.[0] ?? null;
  const topActivityImgSrc = topActId
    ? topActId.startsWith('ev_')
      ? `/events/${topActId}.jpg`
      : `/activities/${topActId}.jpg`
    : null;

  const handleShareSummary = async () => {
    if (sharing) return;
    setSharing(true);
    setShareFeedback(null);
    try {
      const gameUrl =
        typeof window !== 'undefined' ? window.location.origin : 'https://sg-survival-diaries.pages.dev';
      const blob = await generateSummaryCardBlob({
        lang,
        playerName: state.playerName,
        personaTitle: char.title,
        avatarSrc: `/personas/${state.characterId}.jpg`,
        endingTitle: ending.title,
        endingSubtitle: ending.subtitle,
        endingBadge: ending.badge,
        isVictory: ending.isVictory,
        day: state.day,
        score: ending.score,
        finalNetWorth: ending.finalNetWorth,
        cashAndBank: state.cash + state.bankSavings,
        debt: state.debt,
        health: state.stats.health,
        skills: state.stats.skills,
        social,
        housingName: housing.name,
        housingImgSrc: `/housing/${state.housingId}.jpg`,
        leaderboardRank,
        totalSurvivors,
        bestFriendName: bestFriendDef?.name ?? null,
        bestFriendAvatarSrc: bestFriendEntry ? `/npcs/${bestFriendEntry[0]}.jpg` : null,
        topDistrictName: topLocName,
        topDistrictImgSrc: `/locations/${topLocId}.jpg`,
        topActivityName: topActLabel,
        topActivityImgSrc,
        unlockedAchievements: sortedUnlockedAchievements.map((a) => ({
          icon: a.icon,
          title: a.title,
          tier: a.tier,
        })),
        achievementsCount: (state.unlockedAchievements ?? []).length,
        totalAchievements: ACHIEVEMENTS.length,
        gameUrl,
      });
      if (!blob) return;

      const fileName = `sg-survival-day${state.day}-${state.characterId}.png`;
      const shareText =
        lang === 'zh'
          ? `我在《新加坡浮生记》撑过了第 ${state.day} 天，达成结局「${ending.title}」，总分 ${ending.score.toLocaleString()}${leaderboardRank ? `（全服第 #${leaderboardRank} 名）` : ''}！你能活过 40 天吗？ ${gameUrl}`
          : `I finished Day ${state.day} in Singapore Survival Diaries with "${ending.title}" — Score: ${ending.score.toLocaleString()}${leaderboardRank ? ` (Rank #${leaderboardRank})` : ''}! Can you survive 40 days in the Lion City? ${gameUrl}`;

      const file = new File([blob], fileName, { type: 'image/png' });
      const downloadFallback = async () => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        try {
          await navigator.clipboard?.writeText(shareText);
          setShareFeedback(
            lang === 'zh' ? '战绩图已保存，分享文案已复制！' : 'Summary image saved & caption copied!'
          );
        } catch {
          setShareFeedback(lang === 'zh' ? '战绩图已保存！' : 'Summary image saved!');
        }
      };

      if (typeof navigator !== 'undefined' && navigator.canShare?.({ files: [file] })) {
        try {
          // Omit `url` when sharing `files` so mobile/social apps share the PNG image instead of a link preview with og:image
          await navigator.share({
            title: lang === 'zh' ? '新加坡浮生记 · 战绩分享' : 'Singapore Survival Diaries Summary',
            text: shareText,
            files: [file],
          });
          setShareFeedback(lang === 'zh' ? '已调起战绩图分享！' : 'Summary image shared!');
        } catch (err) {
          if (err instanceof Error && err.name === 'AbortError') return;
          await downloadFallback();
        }
      } else {
        await downloadFallback();
      }
    } finally {
      setSharing(false);
    }
  };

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
          {/* Leaderboard Rank Award & Animated Chop Stamp */}
          {ending.isVictory && leaderboardRank !== null && (
            <div className="relative overflow-hidden rounded-2xl border-2 border-amber-300/90 bg-gradient-to-r from-amber-50/90 via-rose-50/60 to-teal-50/80 px-4 py-3.5 sm:px-5 sm:py-4 pr-24 sm:pr-28 shadow-sm">
              <div className="space-y-1 text-left relative z-10">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-800 bg-amber-200/70 px-2.5 py-0.5 rounded-full">
                  <Award className="w-3.5 h-3.5" />
                  <span>
                    {lang === 'zh' ? '狮城四十天幸存者风云榜认证' : 'Lion City Hall of Survivors'}
                  </span>
                </div>
                <div className="text-base sm:text-lg font-extrabold text-slate-900">
                  {lang === 'zh'
                    ? `恭喜！本次成绩荣登全服第 ${leaderboardRank} 名`
                    : `Ranked #${leaderboardRank} on the Survivors Leaderboard!`}
                </div>
                <p className="text-xs text-slate-600">
                  {leaderboardRank === 1
                    ? lang === 'zh'
                      ? `全服共 ${totalSurvivors} 位通关幸存者，你以 ${ending.score.toLocaleString()} 分登顶狮城榜首！`
                      : `Top #1 out of ${totalSurvivors} survivors with ${ending.score.toLocaleString()} pts — a true Lion City Legend!`
                    : leaderboardRank <= 3
                    ? lang === 'zh'
                      ? `跻身全服风云榜前三甲（第 #${leaderboardRank} 名 · ${ending.score.toLocaleString()} 分），实力非凡！`
                      : `Podium finish (#${leaderboardRank} on the Global Leaderboard) with ${ending.score.toLocaleString()} pts!`
                    : leaderboardRank <= 10
                    ? lang === 'zh'
                      ? `强势杀入全服风云榜前十（第 #${leaderboardRank} 名 · ${ending.score.toLocaleString()} 分）！`
                      : `Top 10 finish (#${leaderboardRank} on the Global Leaderboard) with ${ending.score.toLocaleString()} pts!`
                    : lang === 'zh'
                    ? `你的狮城故事已被永久载入风云榜（${ending.score.toLocaleString()} 分）。`
                    : `Recorded on the Global Leaderboard with ${ending.score.toLocaleString()} pts.`}
                </p>
              </div>

              {/* Animated Official Chop / Seal Stamp overlaid on right side */}
              {revealChop && (
                <div className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 pointer-events-none select-none z-20">
                  <div
                    className={`animate-chop-stamp w-20 h-20 sm:w-22 sm:h-22 rounded-full border-[3.5px] border-dashed flex flex-col items-center justify-center shadow-sm backdrop-blur-[1px] ${
                      leaderboardRank === 1
                        ? 'border-amber-600/85 bg-amber-100/75 text-amber-800'
                        : leaderboardRank <= 3
                        ? 'border-rose-600/85 bg-rose-100/75 text-rose-800'
                        : 'border-teal-700/85 bg-teal-100/75 text-teal-900'
                    }`}
                  >
                    <span className="text-base leading-none">
                      {leaderboardRank === 1
                        ? '🏆'
                        : leaderboardRank === 2
                        ? '🥈'
                        : leaderboardRank === 3
                        ? '🥉'
                        : '🏅'}
                    </span>
                    <span className="font-mono-num text-xl sm:text-2xl font-black leading-tight tracking-tight">
                      #{leaderboardRank}
                    </span>
                    <span className="text-[8px] font-extrabold uppercase tracking-widest opacity-90">
                      {lang === 'zh' ? '风云榜认证' : 'VERIFIED'}
                    </span>
                  </div>
                </div>
              )}
            </div>
          )}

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

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-2.5 font-mono-num text-xs">
            <div className="win-panel-inset p-3.5 sm:col-span-2 flex items-center gap-4">
              <PersonaAvatar characterId={state.characterId} alt={char.title} size="xl" />
              <div className="min-w-0">
                <div className="text-slate-500">{t.characterLabel}</div>
                <div className="font-extrabold text-base sm:text-lg font-sans mt-0.5 text-slate-900 truncate">
                  {state.playerName}
                </div>
                <div className="text-xs text-slate-600 font-sans truncate">{char.title}</div>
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

          {shareFeedback && (
            <div className="text-center text-xs font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-xl py-2 px-3 flex items-center justify-center gap-1.5">
              <Check className="w-3.5 h-3.5" />
              <span>{shareFeedback}</span>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              disabled={sharing}
              onClick={handleShareSummary}
              className="win-btn w-full py-3 font-semibold text-base flex items-center justify-center gap-2 cursor-pointer border-teal-300 text-teal-800 hover:bg-teal-50"
            >
              <Share2 className="w-4 h-4" />
              {sharing
                ? lang === 'zh'
                  ? '正在生成战绩图...'
                  : 'Generating Image...'
                : lang === 'zh'
                ? '分享战绩图'
                : 'Share Summary Image'}
            </button>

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
    </div>
  );
};
