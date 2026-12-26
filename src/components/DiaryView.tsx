import React from 'react';
import { calculateSocialNetworkScore, getEffectiveReputation } from '../engine/characterEngine';
import { calculateNetWorth } from '../engine/economyEngine';
import { getCharLocalized, getLocationLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { PersonaAvatar } from './PersonaAvatar';
import { Award, BookOpen, MapPin } from 'lucide-react';

interface DiaryViewProps {
  lang: Language;
  state: GameState;
}

export const DiaryView: React.FC<DiaryViewProps> = ({ lang, state }) => {
  const t = UI_STRINGS[lang];
  const char = getCharLocalized(state.characterId, lang);
  const currentLoc = getLocationLocalized(state.currentLocation, lang);
  const netWorth = calculateNetWorth(state);
  const social = calculateSocialNetworkScore(state);
  const effRep = getEffectiveReputation(state);

  const passLabel = state.demotedToSp
    ? lang === 'zh'
      ? 'S 准证 (已降级)'
      : 'S Pass (Downgraded)'
    : state.upgradedToEp
    ? lang === 'zh'
      ? '就业准证 (EP)'
      : 'Employment Pass'
    : char.passType;

  const skillsCap = state.skillsCap ?? 100;
  const repCap = state.reputationCap ?? 100;

  const attrs = [
    {
      label: t.attrLabels.wealth,
      val: `$${netWorth.toLocaleString()}`,
      pct: Math.min(100, Math.max(5, (netWorth + 2000) / 80)),
      barColor: netWorth >= 0 ? 'bg-emerald-500' : 'bg-rose-500',
      valColor: netWorth >= 0 ? 'text-emerald-700' : 'text-rose-600',
    },
    {
      label: t.attrLabels.health,
      val: `${state.stats.health}/100`,
      pct: Math.min(100, state.stats.health),
      barColor: state.stats.health < 35 ? 'bg-rose-500' : 'bg-emerald-500',
      valColor: 'text-slate-900',
    },
    {
      label: t.attrLabels.energy,
      val: `${state.stats.energy}/100`,
      pct: Math.min(100, state.stats.energy),
      barColor: state.stats.energy < 30 ? 'bg-rose-500' : 'bg-amber-500',
      valColor: 'text-slate-900',
    },
    {
      label: t.attrLabels.stress,
      val: `${state.stats.stress}/100`,
      pct: Math.min(100, state.stats.stress),
      barColor: state.stats.stress >= 75 ? 'bg-rose-600' : state.stats.stress >= 50 ? 'bg-amber-500' : 'bg-sky-500',
      valColor: state.stats.stress >= 75 ? 'text-rose-600' : 'text-slate-900',
    },
    {
      label: t.attrLabels.reputation,
      val: `${effRep}/${repCap}`,
      pct: Math.min(100, Math.round((effRep / repCap) * 100)),
      barColor: 'bg-indigo-500',
      valColor: 'text-slate-900',
    },
    {
      label: t.attrLabels.skills,
      val: `${state.stats.skills}/${skillsCap}`,
      pct: Math.min(100, Math.round((state.stats.skills / skillsCap) * 100)),
      barColor: 'bg-violet-500',
      valColor: 'text-slate-900',
    },
    {
      label: t.attrLabels.social,
      val: `${social}/100`,
      pct: Math.min(100, social),
      barColor: 'bg-teal-500',
      valColor: 'text-slate-900',
    },
    {
      label: t.attrLabels.happiness,
      val: `${state.stats.happiness}/100`,
      pct: Math.min(100, state.stats.happiness),
      barColor: state.stats.happiness < 25 ? 'bg-rose-500' : 'bg-amber-400',
      valColor: 'text-slate-900',
    },
  ];

  return (
    <div className="space-y-4">
      {/* Survivor Profile Header Card */}
      <div className="win-panel overflow-hidden">
        <div className="p-4 sm:p-5 bg-gradient-to-br from-slate-50 via-white to-teal-50/40 flex flex-row items-center gap-3.5 sm:gap-4">
          <PersonaAvatar
            characterId={state.characterId}
            alt={char.title}
            size="lg"
            className="shrink-0 ring-2 ring-teal-500/25 shadow-md"
          />
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-tight">
                {state.playerName}
              </h2>
              <span
                className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full text-white"
                style={{ backgroundColor: char.badgeColor }}
              >
                {passLabel}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-teal-800">{char.title}</span>
              <span className="text-[11px] font-mono-num font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                {lang === 'zh' ? `第 ${state.day}/${state.maxDays} 天` : `Day ${state.day}/${state.maxDays}`}
              </span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200 inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {currentLoc.name}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="win-panel overflow-hidden">
        <div className="win-titlebar-teal px-4 py-2.5 flex items-center justify-between">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span>{t.attributesTitle}</span>
          </div>
        </div>

        <div className="p-3.5 sm:p-4 grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {attrs.map((a) => (
            <div key={a.label} className="win-panel-inset p-2.5 sm:p-3">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[11px] font-medium text-slate-500 truncate">{a.label}</span>
                <span className={`font-mono-num font-bold text-xs sm:text-sm shrink-0 ${a.valColor}`}>
                  {a.val}
                </span>
              </div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-2">
                <div className={`h-full rounded-full transition-all ${a.barColor}`} style={{ width: `${a.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="px-3.5 sm:px-4 pb-3.5 sm:pb-4 pt-2 border-t border-slate-100 space-y-2">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {lang === 'zh' ? '累计收支统计' : 'Lifetime Cashflow'}
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs font-mono-num">
            <div className="win-panel-inset p-2.5">
              <div className="text-[10px] font-sans text-slate-500">{t.workEarned}</div>
              <div className="font-bold text-emerald-600 mt-0.5">${state.lifetimeStats.totalEarnedWork.toLocaleString()}</div>
            </div>
            <div className="win-panel-inset p-2.5">
              <div className="text-[10px] font-sans text-slate-500">{t.tradingSales}</div>
              <div className="font-bold text-emerald-600 mt-0.5">${state.lifetimeStats.totalEarnedTrading.toLocaleString()}</div>
            </div>
            <div className="win-panel-inset p-2.5">
              <div className="text-[10px] font-sans text-slate-500">{t.rentPaid}</div>
              <div className="font-bold text-rose-600 mt-0.5">${state.lifetimeStats.totalRentPaid.toLocaleString()}</div>
            </div>
            <div className="win-panel-inset p-2.5">
              <div className="text-[10px] font-sans text-slate-500">{t.debtPaid}</div>
              <div className="font-bold text-teal-700 mt-0.5">${state.lifetimeStats.totalDebtPaid.toLocaleString()}</div>
            </div>
            <div className="win-panel-inset p-2.5 col-span-2 sm:col-span-1">
              <div className="text-[10px] font-sans text-slate-500">{t.remittedHome}</div>
              <div className="font-bold text-teal-700 mt-0.5">${state.lifetimeStats.totalRemitted.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="win-panel overflow-hidden">
        <div className="win-titlebar px-4 py-2.5 flex items-center justify-between">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-rose-400" />
            <span>{t.diaryLogTitle}</span>
          </div>
        </div>
        <div className="p-4 max-h-96 overflow-y-auto space-y-2 bg-white">
          {state.diary.map((entry) => (
            <div
              key={entry.id}
              className={`text-xs p-2.5 rounded-lg border-l-4 ${
                entry.type === 'warning'
                  ? 'border-rose-500 bg-rose-50/70'
                  : entry.type === 'money'
                  ? 'border-emerald-500 bg-emerald-50/60'
                  : entry.type === 'event'
                  ? 'border-amber-500 bg-amber-50/70'
                  : 'border-teal-600 bg-slate-50'
              }`}
            >
              <span className="font-mono-num font-bold text-slate-500 mr-2">
                [{lang === 'zh' ? `第${entry.day}天` : `Day ${entry.day}`}]
              </span>
              <span className="text-slate-800">{entry.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
