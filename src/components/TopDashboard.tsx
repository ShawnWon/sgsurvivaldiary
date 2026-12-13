import React, { useEffect, useRef, useState } from 'react';
import { calculateNetWorth } from '../engine/economyEngine';
import { getCharLocalized, getLocationLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import {
  ChevronDown,
  Clock,
  Heart,
  Zap,
  Flame,
  Smile,
  MapPin,
  Save,
  RotateCcw,
  Moon,
  Languages,
  Coffee,
  Volume2,
  VolumeX,
} from 'lucide-react';

const BUY_ME_A_COFFEE_URL =
  import.meta.env.VITE_BUY_ME_A_COFFEE_URL || 'https://buy.stripe.com/28EcN7bsc01e8h30I2fIs01';

interface TopDashboardProps {
  lang: Language;
  onToggleLang: () => void;
  state: GameState;
  saveFeedback: string | null;
  onSave: () => void;
  onRestart: () => void;
  onEndDay: () => void;
  soundMuted: boolean;
  onToggleSound: () => void;
  onOpenMap: () => void;
  onOpenBank: () => void;
  actionBar?: React.ReactNode;
}

export const TopDashboard: React.FC<TopDashboardProps> = ({
  lang,
  onToggleLang,
  state,
  saveFeedback,
  onSave,
  onRestart,
  onEndDay,
  soundMuted,
  onToggleSound,
  onOpenMap,
  onOpenBank,
  actionBar,
}) => {
  const [toolsHovered, setToolsHovered] = useState(false);
  const [toolsPinned, setToolsPinned] = useState(false);
  const toolsWrapperRef = useRef<HTMLDivElement | null>(null);
  const showTools = toolsHovered || toolsPinned;

  useEffect(() => {
    if (!showTools) return;
    const handleOutsideClick = (e: MouseEvent | TouchEvent) => {
      if (toolsWrapperRef.current && !toolsWrapperRef.current.contains(e.target as Node)) {
        setToolsHovered(false);
        setToolsPinned(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [showTools]);

  const t = UI_STRINGS[lang];
  const netWorth = calculateNetWorth(state);
  const loc = getLocationLocalized(state.currentLocation, lang);
  const char = getCharLocalized(state.characterId, lang);

  const healthState =
    state.stats.health >= 70
      ? {
          icon: '😊',
          label: lang === 'zh' ? '健康状态良好' : 'Healthy',
          barClass: 'bg-emerald-500',
        }
      : state.stats.health >= 35
      ? {
          icon: '😷',
          label: lang === 'zh' ? '身体略感疲惫' : 'Unwell',
          barClass: 'bg-amber-500',
        }
      : {
          icon: '🤒',
          label: lang === 'zh' ? '健康告急' : 'Critical',
          barClass: 'bg-rose-500',
        };

  return (
    <header className="win-panel overflow-hidden">
      {/* Header Bar + Hover/Click Slide-Down Utility Row */}
      <div
        ref={toolsWrapperRef}
        onMouseLeave={() => {
          setToolsHovered(false);
          setToolsPinned(false);
        }}
      >
        <div className="win-titlebar px-4 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="text-lg shrink-0">🇸🇬</span>
            <span className="font-bold text-sm sm:text-base tracking-tight truncate">{t.appTitle}</span>
            <span
              className="hidden sm:inline-flex items-center gap-1.5 text-xs bg-white/15 backdrop-blur-sm px-2.5 py-0.5 rounded-full text-slate-100 shrink-0"
              title={`${t.health}: ${state.stats.health}/100 (${healthState.label})`}
            >
              <span className="text-sm leading-none" aria-label={healthState.label}>
                {healthState.icon}
              </span>
              <span>
                {state.playerName} •{' '}
                {state.demotedToSp
                  ? lang === 'zh'
                    ? 'S 准证 (已降级)'
                    : 'S Pass (Downgraded)'
                  : state.upgradedToEp
                  ? lang === 'zh'
                    ? '就业准证 (EP)'
                    : 'Employment Pass'
                  : char.passType}
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {saveFeedback && (
              <span className="text-xs bg-emerald-500 text-white px-2.5 py-0.5 rounded-full font-semibold">
                {saveFeedback}
              </span>
            )}
            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundMuted ? 'Unmute sound' : 'Mute sound'}
              title={soundMuted ? (lang === 'zh' ? '开启音效与背景音乐' : 'Unmute BGM & SFX') : (lang === 'zh' ? '静音' : 'Mute BGM & SFX')}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg p-1.5 flex items-center justify-center transition cursor-pointer"
            >
              {soundMuted ? (
                <VolumeX className="w-4 h-4 text-rose-300" />
              ) : (
                <Volume2 className="w-4 h-4 text-emerald-300" />
              )}
            </button>
            <button
              type="button"
              aria-label="Toggle quick tools"
              aria-expanded={showTools}
              onMouseEnter={() => setToolsHovered(true)}
              onClick={() => {
                if (showTools) {
                  setToolsHovered(false);
                  setToolsPinned(false);
                } else {
                  setToolsPinned(true);
                }
              }}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg p-1.5 flex items-center justify-center transition cursor-pointer"
            >
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${showTools ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        </div>

        <div
          className={`bg-slate-800/95 overflow-hidden transition-all duration-200 ease-out ${
            showTools ? 'max-h-20 opacity-100 border-t border-white/10' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-2 sm:px-4 py-2 overflow-x-auto">
            <div className="flex flex-nowrap items-center justify-end gap-1 sm:gap-2 w-max min-w-full">
              <button
                type="button"
                onClick={onToggleLang}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer"
                title="Switch Language"
              >
                <Languages className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>{t.langSwitchLabel}</span>
              </button>
              <button
                type="button"
                onClick={onSave}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer"
              >
                <Save className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>{t.save}</span>
              </button>
              <button
                type="button"
                onClick={onRestart}
                className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer"
              >
                <RotateCcw className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>{t.newGame}</span>
              </button>
              <a
                href={BUY_ME_A_COFFEE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-amber-400/20 hover:bg-amber-400/35 text-amber-200 border border-amber-300/40 rounded-lg px-1.5 sm:px-2.5 py-1 text-[11px] sm:text-xs font-semibold flex items-center gap-1 sm:gap-1.5 whitespace-nowrap shrink-0 transition cursor-pointer"
              >
                <Coffee className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>{t.buyMeCoffee}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons Strip Between Title and Grid */}
      {actionBar && (
        <div className="px-3 sm:px-4 py-2 bg-slate-50/80 border-b border-slate-200/80">
          {actionBar}
        </div>
      )}

      {/* Main Metrics Grid */}
      <div className="p-3 sm:p-4 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5 items-stretch bg-white">
        {/* Day & Time */}
        <div className="win-panel-inset px-3 py-2 flex flex-col justify-between">
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between">
            <span>{t.timeline}</span>
            <Clock className="w-3.5 h-3.5 text-slate-400" />
          </div>
          <div className="font-mono-num font-bold text-sm text-slate-900 mt-0.5">
            {lang === 'zh' ? `第 ${state.day}/${state.maxDays} 天` : `Day ${state.day}/${state.maxDays}`}
          </div>
          <div className="text-xs font-mono-num text-rose-600 font-semibold">
            {state.timeRemaining}/{state.maxTimePerDay} {t.apLeft}
          </div>
        </div>

        {/* Location — clickable shortcut to Travel & Explore */}
        <button
          type="button"
          onClick={onOpenMap}
          title={lang === 'zh' ? '点击前往出行与探索地图' : 'Click to open Travel & Explore'}
          className="win-panel-inset px-3 py-2 flex flex-col justify-between text-left hover:border-rose-400 hover:bg-rose-50/40 focus:outline-none focus:ring-2 focus:ring-rose-500/30 transition cursor-pointer group"
        >
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between w-full">
            <span>{t.district}</span>
            <MapPin className="w-3.5 h-3.5 text-rose-500 group-hover:scale-110 transition-transform" />
          </div>
          <div className="font-bold text-sm text-slate-900 group-hover:text-rose-700 truncate mt-0.5 w-full">
            {loc.name}
          </div>
          <div className="text-[11px] text-slate-500 truncate w-full flex items-center justify-between gap-1">
            <span className="truncate">{loc.mrtLines.join(' · ')}</span>
            <span className="text-[10px] font-semibold text-rose-600 shrink-0">
              {lang === 'zh' ? '探索 →' : 'Explore →'}
            </span>
          </div>
        </button>

        {/* Cash */}
        <div className="win-panel-inset px-3 py-2 flex flex-col justify-between">
          <div className="text-[11px] font-medium text-slate-500">{t.cashOnHand}</div>
          <div className="font-mono-num font-bold text-sm text-emerald-600 mt-0.5">
            ${state.cash.toLocaleString()}
          </div>
          <div className="text-[11px] font-mono-num text-slate-500">
            {t.bankLabel} ${state.bankSavings.toLocaleString()}
          </div>
        </div>

        {/* Debt & Net Worth — clickable shortcut to Bank & Debt */}
        <button
          type="button"
          onClick={onOpenBank}
          title={lang === 'zh' ? '点击前往银行与还债' : 'Click to open Bank & Debt'}
          className="win-panel-inset px-3 py-2 flex flex-col justify-between text-left hover:border-rose-400 hover:bg-rose-50/40 focus:outline-none focus:ring-2 focus:ring-rose-500/30 transition cursor-pointer group"
        >
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between w-full">
            <span>{t.debtNetWorth}</span>
            <span className="text-[10px] font-semibold text-rose-600 shrink-0">
              {lang === 'zh' ? '银行 →' : 'Bank →'}
            </span>
          </div>
          <div className="font-mono-num font-bold text-sm text-rose-600 mt-0.5">
            -${state.debt.toLocaleString()}
          </div>
          <div
            className={`text-[11px] font-mono-num font-semibold ${
              netWorth >= 0 ? 'text-emerald-600' : 'text-rose-600'
            }`}
          >
            {t.netLabel}{' '}
            {netWorth >= 0
              ? `$${netWorth.toLocaleString()}`
              : `-$${Math.abs(netWorth).toLocaleString()}`}
          </div>
        </button>

        {/* Health */}
        <div className="win-panel-inset px-3 py-2 flex flex-col justify-between">
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between">
            <span>{t.health}</span>
            <span className="flex items-center gap-1" title={healthState.label}>
              <span className="text-sm leading-none" aria-label={healthState.label}>
                {healthState.icon}
              </span>
              <Heart className="w-3.5 h-3.5 text-rose-500" />
            </span>
          </div>
          <div className="font-mono-num font-bold text-sm text-slate-900 mt-0.5">
            {state.stats.health}/100
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
            <div
              className={`h-full rounded-full transition-all ${healthState.barClass}`}
              style={{ width: `${state.stats.health}%` }}
            />
          </div>
        </div>

        {/* Energy */}
        <div className="win-panel-inset px-3 py-2 flex flex-col justify-between">
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between">
            <span>{t.energy}</span>
            <Zap className="w-3.5 h-3.5 text-amber-500" />
          </div>
          <div className="font-mono-num font-bold text-sm text-slate-900 mt-0.5">
            {state.stats.energy}/100
          </div>
          <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden mt-1">
            <div
              className="h-full bg-amber-500 rounded-full transition-all"
              style={{ width: `${state.stats.energy}%` }}
            />
          </div>
        </div>

        {/* Stress & Happiness */}
        <div className="win-panel-inset px-3 py-2 flex flex-col justify-between">
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between">
            <span>{t.stressMood}</span>
            <span className="flex gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-500" />
              <Smile className="w-3.5 h-3.5 text-sky-500" />
            </span>
          </div>
          <div className="font-mono-num font-semibold text-xs flex justify-between mt-0.5">
            <span className={state.stats.stress >= 70 ? 'text-rose-600' : 'text-slate-800'}>
              {t.stressShort} {state.stats.stress}%
            </span>
            <span className="text-sky-600">
              {t.happyShort} {state.stats.happiness}%
            </span>
          </div>
          <div className="text-[11px] font-mono-num text-slate-500 mt-0.5">
            {t.skillsShort} {state.stats.skills} · {t.repShort} {state.stats.reputation}
          </div>
        </div>

        {/* End Day CTA */}
        <button
          type="button"
          onClick={onEndDay}
          className="win-btn-primary h-full min-h-[58px] px-3 py-2 flex flex-col items-center justify-center gap-0.5 cursor-pointer"
        >
          <div className="flex items-center gap-1.5 font-bold text-sm">
            <Moon className="w-4 h-4" />
            <span>{state.day >= state.maxDays ? t.finishDay40 : t.endDay}</span>
          </div>
          <span className="text-[11px] opacity-90">{t.payBillsSleep}</span>
        </button>
      </div>
    </header>
  );
};
