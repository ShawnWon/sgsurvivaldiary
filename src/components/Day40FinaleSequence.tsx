import React, { useMemo, useState } from 'react';
import { LOCATION_LIST } from '../data/locations';
import { calculateNetWorth } from '../engine/economyEngine';
import { getEventLocalized, getLocationLocalized, getNpcLocalized } from '../i18n/localize';
import type { Language } from '../i18n/ui';
import type { GameState, LocationId } from '../types/game';

interface Day40FinaleSequenceProps {
  lang: Language;
  state: GameState;
  onComplete: () => void;
}

interface FinaleSlide {
  id: string;
  eyebrow: string;
  icon: string;
  avatarImg?: string;
  bannerImg?: string;
  headline: string;
  detail: string;
}

export const Day40FinaleSequence: React.FC<Day40FinaleSequenceProps> = ({
  lang,
  state,
  onComplete,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isLeaving, setIsLeaving] = useState(false);
  const [isExitingFinale, setIsExitingFinale] = useState(false);

  const slides = useMemo<FinaleSlide[]>(() => {
    const netWorth = state.ending?.finalNetWorth ?? calculateNetWorth(state);
    const totalLiquid = state.cash + state.bankSavings;

    // Health state
    const healthIcon =
      state.stats.health >= 70 ? '😊' : state.stats.health >= 35 ? '😷' : '🤒';
    const healthStatusText =
      state.stats.health >= 70
        ? lang === 'zh'
          ? '状态良好，精力充沛'
          : 'Healthy & resilient'
        : state.stats.health >= 35
        ? lang === 'zh'
          ? '略显疲惫，但挺了过来'
          : 'A little worn down, yet standing'
        : lang === 'zh'
        ? '透支严重，急需好好休养'
        : 'Running on fumes — time to rest';

    // Best friend (exact same rule as EndingScreen: unlocked & metCount > 0, tie-break by metCount)
    const unlockedNpcs = Object.entries(state.npcs).filter(
      ([, n]) => n.unlocked !== false && n.metCount > 0
    );
    const bestNpcEntry = unlockedNpcs.sort(
      (a, b) => b[1].relationship - a[1].relationship || b[1].metCount - a[1].metCount
    )[0];
    const bestNpcDef = bestNpcEntry ? getNpcLocalized(bestNpcEntry[0], lang) : null;
    const bestNpcRel = bestNpcEntry ? bestNpcEntry[1].relationship : 0;

    // Most visited / stayed district (combines travel visits + days stayed)
    const districtScores = new Map<LocationId, number>();
    for (const [locId, count] of Object.entries(state.lifetimeStats.locationVisitCounts ?? {})) {
      districtScores.set(locId as LocationId, (districtScores.get(locId as LocationId) ?? 0) + (count ?? 0));
    }
    for (const [locId, days] of Object.entries(state.lifetimeStats.locationStayDays ?? {})) {
      districtScores.set(locId as LocationId, (districtScores.get(locId as LocationId) ?? 0) + (days ?? 0));
    }
    const topVisit = Array.from(districtScores.entries()).sort((a, b) => b[1] - a[1])[0];
    const topLocId: LocationId = topVisit ? topVisit[0] : state.currentLocation;
    const topLocVisits = state.lifetimeStats.locationVisitCounts?.[topLocId] ?? 0;
    const topLocDays = state.lifetimeStats.locationStayDays?.[topLocId] ?? 0;
    const topLocTotal = topLocVisits + topLocDays || 1;
    const topLoc = getLocationLocalized(topLocId, lang);

    // Most participated activity (includes district activities + participated location events)
    const actionEntries = Object.entries(state.lifetimeStats.activityCounts ?? {});
    const topAction = actionEntries.sort((a, b) => b[1] - a[1])[0];
    let topActionTitle: string | null = null;
    let topActionImg: string | undefined;
    if (topAction) {
      for (const loc of LOCATION_LIST) {
        const localized = getLocationLocalized(loc.id, lang);
        const found = localized.actions.find((a) => a.id === topAction[0]);
        if (found) {
          topActionTitle = found.label;
          topActionImg = `/activities/${topAction[0]}.jpg`;
          break;
        }
      }
      if (!topActionTitle) {
        const evLoc = getEventLocalized(topAction[0], lang);
        if (evLoc) {
          topActionTitle = evLoc.title;
          topActionImg = `/events/${topAction[0]}.jpg`;
        }
      }
    }

    return [
      {
        id: 'intro',
        eyebrow: lang === 'zh' ? '第 40 天 · 旅程回顾' : 'DAY 40 · JOURNEY REFLECTION',
        icon: '🌅',
        avatarImg: `/personas/${state.characterId}.jpg`,
        headline:
          lang === 'zh'
            ? '在新加坡开启这段旅程已经过去 40 天了，这段日子过得怎么样？'
            : '40 days have passed since you kicked off your journey in Singapore. How did things go?',
        detail:
          lang === 'zh'
            ? `${state.playerName}，让我们一起回望这四十天的点滴。`
            : `${state.playerName}, let’s look back on the life you built here.`,
      },
      {
        id: 'finance',
        eyebrow: lang === 'zh' ? '财务状况' : 'FINANCIAL STATUS',
        icon: netWorth >= 0 ? '💰' : '📉',
        headline:
          lang === 'zh'
            ? `最终净资产：${netWorth >= 0 ? `$${netWorth.toLocaleString()}` : `-$${Math.abs(netWorth).toLocaleString()}`}`
            : `Final Net Worth: ${netWorth >= 0 ? `$${netWorth.toLocaleString()}` : `-$${Math.abs(netWorth).toLocaleString()}`}`,
        detail:
          lang === 'zh'
            ? `现金与存款 $${totalLiquid.toLocaleString()} · 剩余债务 $${state.debt.toLocaleString()}`
            : `Cash & Bank $${totalLiquid.toLocaleString()} · Remaining Debt $${state.debt.toLocaleString()}`,
      },
      {
        id: 'health',
        eyebrow: lang === 'zh' ? '健康状态' : 'HEALTH STATUS',
        icon: healthIcon,
        headline:
          lang === 'zh'
            ? `健康值 ${state.stats.health}/100 · ${healthStatusText}`
            : `Health ${state.stats.health}/100 · ${healthStatusText}`,
        detail:
          lang === 'zh'
            ? `心情 ${state.stats.happiness}/100 · 压力 ${state.stats.stress}/100`
            : `Happiness ${state.stats.happiness}/100 · Stress ${state.stats.stress}/100`,
      },
      {
        id: 'friend',
        eyebrow: lang === 'zh' ? '最铁好友' : 'BEST FRIEND',
        icon: bestNpcDef?.avatarEmoji ?? '🤝',
        avatarImg: bestNpcEntry ? `/npcs/${bestNpcEntry[0]}.jpg` : undefined,
        headline: bestNpcDef
          ? lang === 'zh'
            ? `${bestNpcDef.name}（关系值 ${bestNpcRel}/100）`
            : `${bestNpcDef.name} (Bond ${bestNpcRel}/100)`
          : lang === 'zh'
          ? '独行狮城的孤勇者'
          : 'A Solo Wanderer in the Lion City',
        detail: bestNpcDef
          ? lang === 'zh'
            ? `这四十天里，${bestNpcDef.name} 是你在新加坡最值得信赖的伙伴。`
            : `${bestNpcDef.name} became your closest ally over these 40 days.`
          : lang === 'zh'
          ? '你靠自己的双手一步步走完了这 40 天。'
          : 'You navigated all 40 days on your own grit and determination.',
      },
      {
        id: 'visited',
        eyebrow: lang === 'zh' ? '最常造访的街区' : 'MOST VISITED DISTRICT',
        icon: '📍',
        bannerImg: `/locations/${topLocId}.jpg`,
        headline: topLoc.name,
        detail:
          lang === 'zh'
            ? topLocDays > 0 && topLocVisits > 0
              ? `你在这里停留了 ${topLocDays} 天、专程造访 ${topLocVisits} 次，早已熟门熟路。`
              : `你在这里留下了 ${topLocTotal} 次足迹与停留，早已熟门熟路。`
            : topLocDays > 0 && topLocVisits > 0
            ? `Stayed ${topLocDays} day${topLocDays === 1 ? '' : 's'} & visited ${topLocVisits} time${topLocVisits === 1 ? '' : 's'} — it practically feels like your turf now.`
            : `${topLocTotal} day${topLocTotal === 1 ? '' : 's'}/visit${topLocTotal === 1 ? '' : 's'} here — it practically feels like your turf now.`,
      },
      {
        id: 'activity',
        eyebrow: lang === 'zh' ? '最常参与的活动' : 'MOST PARTICIPATED ACTIVITY',
        icon: '✨',
        bannerImg: topActionImg,
        headline: topActionTitle
          ? topActionTitle
          : lang === 'zh'
          ? `辛勤打拼（共出勤 ${state.lifetimeStats.shiftsWorked} 班）`
          : `Relentless Hustle (${state.lifetimeStats.shiftsWorked} Shifts Worked)`,
        detail: topAction && topActionTitle
          ? lang === 'zh'
            ? `一共参与了 ${topAction[1]} 次，成为你在狮城最难忘的日常。`
            : `Participated ${topAction[1]} time${topAction[1] === 1 ? '' : 's'} — a signature part of your Singapore story.`
          : lang === 'zh'
          ? `累计完成 ${state.lifetimeStats.gigsCompleted} 次零工与 ${state.lifetimeStats.tripsTaken} 次跨区出行。`
          : `Completed ${state.lifetimeStats.gigsCompleted} side gigs and ${state.lifetimeStats.tripsTaken} district trips.`,
      },
    ];
  }, [lang, state]);

  const current = slides[slideIndex];

  const finishFinale = () => {
    if (isExitingFinale) return;
    setIsLeaving(true);
    setIsExitingFinale(true);
    window.setTimeout(() => {
      onComplete();
    }, 1800);
  };

  const handleAdvance = () => {
    if (isLeaving || isExitingFinale) return;
    if (slideIndex + 1 < slides.length) {
      setIsLeaving(true);
      window.setTimeout(() => {
        setSlideIndex((prev) => prev + 1);
        setIsLeaving(false);
      }, 280);
    } else {
      finishFinale();
    }
  };

  return (
    <div
      onClick={handleAdvance}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 text-slate-900 cursor-pointer select-none ${
        isExitingFinale ? 'animate-finale-dissolve-out pointer-events-none' : 'animate-finale-dissolve'
      }`}
      style={{
        backgroundColor: '#f5f3ef',
        backgroundImage:
          'radial-gradient(at 18% 15%, rgba(225, 29, 72, 0.09) 0px, transparent 50%), radial-gradient(at 84% 12%, rgba(13, 148, 136, 0.11) 0px, transparent 50%), radial-gradient(at 50% 95%, rgba(245, 158, 11, 0.11) 0px, transparent 54%)',
      }}
    >
      {/* Skip button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finishFinale();
        }}
        className="win-btn absolute top-5 right-5 px-3.5 py-1.5 text-xs font-semibold text-slate-700 cursor-pointer"
      >
        {lang === 'zh' ? '跳过 →' : 'Skip →'}
      </button>

      {/* Progress dots */}
      <div className="absolute bottom-8 flex items-center gap-2">
        {slides.map((s, idx) => (
          <span
            key={s.id}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              idx === slideIndex
                ? 'w-7 bg-gradient-to-r from-rose-500 to-teal-600'
                : idx < slideIndex
                ? 'w-2 bg-teal-600/60'
                : 'w-2 bg-slate-300'
            }`}
          />
        ))}
      </div>

      {/* Animated Toast Slide */}
      <div
        key={current.id}
        className={`relative overflow-hidden bg-gradient-to-b from-amber-50/65 via-stone-50/95 to-teal-50/75 backdrop-blur-md border border-stone-200/90 rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.16)] max-w-xl w-full text-center space-y-4 px-7 py-8 sm:px-10 sm:py-10 ${
          isExitingFinale
            ? 'animate-finale-toast-out-slow'
            : isLeaving
            ? 'animate-finale-toast-out'
            : 'animate-finale-toast'
        }`}
      >
        {/* Signature Singapore sunset-to-bay top accent bar */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-500 via-amber-400 to-teal-500" />

        {current.bannerImg ? (
          <div className="w-full overflow-hidden rounded-2xl border border-slate-200 shadow-md">
            <img
              src={current.bannerImg}
              alt={current.headline}
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-full aspect-[2/1] object-cover"
            />
          </div>
        ) : current.avatarImg ? (
          <div className="flex justify-center">
            <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-full overflow-hidden border-4 border-white shadow-xl ring-2 ring-teal-500/35">
              <img
                src={current.avatarImg}
                alt={current.headline}
                className="w-full h-full object-cover object-top scale-[1.2] origin-top"
              />
            </div>
          </div>
        ) : (
          <div className="text-5xl sm:text-6xl">{current.icon}</div>
        )}
        <div>
          <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200/80 text-[11px] font-bold uppercase tracking-[0.18em]">
            {current.eyebrow}
          </span>
        </div>
        <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug text-slate-900">
          {current.headline}
        </h2>
        <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
          {current.detail}
        </p>
      </div>

      <div className="absolute bottom-14 text-xs text-slate-500 font-medium">
        {lang === 'zh' ? '点击任意处继续' : 'Click anywhere to continue'}
      </div>
    </div>
  );
};
