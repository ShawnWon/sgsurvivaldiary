import React from 'react';
import { calculateSocialNetworkScore, getEffectiveReputation } from '../engine/characterEngine';
import { calculateNetWorth } from '../engine/economyEngine';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { Award, BookOpen } from 'lucide-react';

interface DiaryViewProps {
  lang: Language;
  state: GameState;
}

export const DiaryView: React.FC<DiaryViewProps> = ({ lang, state }) => {
  const t = UI_STRINGS[lang];
  const netWorth = calculateNetWorth(state);
  const social = calculateSocialNetworkScore(state);
  const effRep = getEffectiveReputation(state);

  const skillsCap = state.skillsCap ?? 100;
  const repCap = state.reputationCap ?? 100;

  const attrs = [
    { label: t.attrLabels.wealth, val: `$${netWorth.toLocaleString()}`, pct: Math.min(100, Math.max(5, (netWorth + 2000) / 80)) },
    { label: t.attrLabels.health, val: `${state.stats.health}/100`, pct: Math.min(100, state.stats.health) },
    { label: t.attrLabels.energy, val: `${state.stats.energy}/100`, pct: Math.min(100, state.stats.energy) },
    { label: t.attrLabels.stress, val: `${state.stats.stress}/100`, pct: Math.min(100, state.stats.stress) },
    { label: t.attrLabels.reputation, val: `${effRep}/${repCap}`, pct: Math.min(100, Math.round((effRep / repCap) * 100)) },
    { label: t.attrLabels.skills, val: `${state.stats.skills}/${skillsCap}`, pct: Math.min(100, Math.round((state.stats.skills / skillsCap) * 100)) },
    { label: t.attrLabels.social, val: `${social}/100`, pct: Math.min(100, social) },
    { label: t.attrLabels.happiness, val: `${state.stats.happiness}/100`, pct: Math.min(100, state.stats.happiness) },
  ];

  return (
    <div className="space-y-4">
      <div className="win-panel overflow-hidden">
        <div className="win-titlebar-teal px-4 py-2.5 flex items-center justify-between">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <Award className="w-4 h-4" />
            <span>{t.attributesTitle}</span>
          </div>
        </div>

        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {attrs.map((a) => (
            <div key={a.label} className="win-panel-inset p-3">
              <div className="text-[11px] font-medium text-slate-500">{a.label}</div>
              <div className="font-mono-num font-bold text-sm text-slate-900 mt-0.5">{a.val}</div>
              <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1.5">
                <div className="h-full bg-teal-600 rounded-full" style={{ width: `${a.pct}%` }} />
              </div>
            </div>
          ))}
        </div>

        <div className="px-4 pb-4 grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs font-mono-num">
          <div className="win-panel-inset p-2.5">
            <div className="text-[10px] text-slate-500">{t.workEarned}</div>
            <div className="font-bold text-emerald-600">${state.lifetimeStats.totalEarnedWork}</div>
          </div>
          <div className="win-panel-inset p-2.5">
            <div className="text-[10px] text-slate-500">{t.tradingSales}</div>
            <div className="font-bold text-emerald-600">${state.lifetimeStats.totalEarnedTrading}</div>
          </div>
          <div className="win-panel-inset p-2.5">
            <div className="text-[10px] text-slate-500">{t.rentPaid}</div>
            <div className="font-bold text-rose-600">${state.lifetimeStats.totalRentPaid}</div>
          </div>
          <div className="win-panel-inset p-2.5">
            <div className="text-[10px] text-slate-500">{t.debtPaid}</div>
            <div className="font-bold text-teal-700">${state.lifetimeStats.totalDebtPaid}</div>
          </div>
          <div className="win-panel-inset p-2.5">
            <div className="text-[10px] text-slate-500">{t.remittedHome}</div>
            <div className="font-bold text-teal-700">${state.lifetimeStats.totalRemitted}</div>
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
