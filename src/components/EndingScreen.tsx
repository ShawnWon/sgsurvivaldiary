import React from 'react';
import { ACHIEVEMENTS } from '../data/achievements';
import { getAchievementLocalized } from '../engine/achievementEngine';
import { calculateSocialNetworkScore } from '../engine/characterEngine';
import { getCharLocalized, getHousingLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { Languages, RotateCcw, Trophy } from 'lucide-react';

interface EndingScreenProps {
  lang: Language;
  onToggleLang: () => void;
  state: GameState;
  onRestart: () => void;
}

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

  return (
    <div className="min-h-screen p-3 sm:p-6 flex items-center justify-center">
      <div className="w-full max-w-3xl win-panel overflow-hidden shadow-2xl">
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
            <div className="win-panel-inset p-3.5">
              <div className="text-slate-500">{t.characterLabel}</div>
              <div className="font-bold text-sm font-sans mt-0.5 text-slate-900">{state.playerName}</div>
              <div className="text-[11px] text-slate-500 font-sans">{char.title}</div>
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
