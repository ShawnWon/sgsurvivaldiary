import React, { useEffect, useRef, useState } from 'react';
import { getEffectiveReputation } from '../engine/characterEngine';
import { calculateNetWorth } from '../engine/economyEngine';
import { getMaxStorageCapacity, getUsedStorage } from '../engine/inventoryEngine';
import { getCharLocalized, getJobLocalized, getLocationLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { PersonaAvatar } from './PersonaAvatar';
import {
  Briefcase,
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
  HelpCircle,
  ShoppingBag,
  Users,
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
  onOpenSocial: () => void;
  onOpenMarket: () => void;
  onOpenEmployment: () => void;
  onOpenDiary?: () => void;
  onWorkShift: () => void;
  onAttendClass?: () => void;
  actionBar?: React.ReactNode;
  guideStep?: 0 | 1 | 2 | 3 | 4 | 5 | null;
  onChangeGuideStep?: (step: 0 | 1 | 2 | 3 | 4 | 5 | null) => void;
  onDevJumpDay40?: () => void;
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
  onOpenSocial,
  onOpenMarket,
  onOpenEmployment,
  onOpenDiary,
  onWorkShift,
  onAttendClass,
  actionBar,
  guideStep = null,
  onChangeGuideStep,
  onDevJumpDay40,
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
  const currentJob = state.activeJob ? getJobLocalized(state.activeJob.jobId, lang) : null;
  const usedStorage = getUsedStorage(state);
  const maxStorage = getMaxStorageCapacity(state);
  const unlockedContacts = Object.values(state.npcs).filter((n) => n.unlocked !== false).length;
  const effectiveRep = getEffectiveReputation(state);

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
            <button
              type="button"
              onClick={onOpenDiary}
              title={lang === 'zh' ? '查看个人档案与浮生日记' : 'View Survivor Profile & Diary'}
              className="rounded-full shrink-0 cursor-pointer hover:ring-2 hover:ring-amber-300/90 transition focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              <PersonaAvatar
                characterId={state.characterId}
                alt={char.title}
                size="sm"
                className="w-8 h-8 sm:w-9 sm:h-9 shrink-0"
              />
            </button>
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
            {import.meta.env.DEV && onDevJumpDay40 && (
              <button
                type="button"
                onClick={onDevJumpDay40}
                title="DEV: Jump straight to Day 40"
                className="bg-fuchsia-500/30 hover:bg-fuchsia-500/50 text-fuchsia-100 border border-fuchsia-300/60 rounded-lg px-2 py-1 text-[11px] font-bold transition cursor-pointer"
              >
                DEV → D40
              </button>
            )}
            {onChangeGuideStep && (
              <button
                type="button"
                onClick={() => onChangeGuideStep(guideStep === null ? 0 : null)}
                aria-label={lang === 'zh' ? '主界面引导' : 'Dashboard Guide'}
                title={lang === 'zh' ? '查看主界面引导' : 'Replay Dashboard Guide'}
                className={`border rounded-lg p-1.5 flex items-center justify-center transition cursor-pointer ${
                  guideStep !== null
                    ? 'bg-amber-400/30 border-amber-300 text-amber-200'
                    : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
              </button>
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
        <div
          className={`relative px-3 sm:px-4 py-2 bg-slate-50/80 border-b border-slate-200/80 transition ${
            guideStep === 4 ? 'guide-target-flash bg-amber-50/70' : ''
          }`}
        >
          {guideStep === 4 && (
            <span className="guide-pointer-down" aria-hidden="true">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#f59e0b"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
          {actionBar}
        </div>
      )}

      {/* Main View Quick Guide Bubble Banner */}
      {guideStep !== null && onChangeGuideStep && (
        <div className="px-3 sm:px-4 pt-3 bg-white">
          <div className="rounded-2xl bg-slate-900 text-white border-2 border-amber-400 shadow-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 animate-toast-pop">
            <div className="space-y-0.5 min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                {lang === 'zh' ? `主界面引导 (${guideStep + 1}/6)` : `Dashboard Guide (${guideStep + 1}/6)`}
              </div>
              <p className="text-xs leading-relaxed text-slate-100">
                {guideStep === 0 &&
                  (lang === 'zh'
                    ? '⏱️ 行动力 (AP)：每天拥有 12 点行动力，用于上班打卡、跨区出行、市集交易和社交叙旧。'
                    : '⏱️ Action Points (AP): You get 12 AP each day for work shifts, traveling, trading, and catching up with contacts.')}
                {guideStep === 1 &&
                  (lang === 'zh'
                    ? '📍 当前街区：点击这里可参加当地特色活动、偶遇街头事件，或乘车前往新加坡其他街区。'
                    : '📍 Current District: Click here to join local district activities, explore street encounters, or travel to other Singapore districts.')}
                {guideStep === 2 &&
                  (lang === 'zh'
                    ? '🏦 债务与银行：点击这里尽早偿还高息债务，或将闲钱存入银行赚取每日利息。'
                    : '🏦 Debt & Bank: Click here to pay off high-interest debt early or deposit spare cash into the bank for daily interest.')}
                {guideStep === 3 &&
                  (lang === 'zh'
                    ? '❤️ 健康状态：务必留意健康值！低于 30 无法上班，跌至 0 会因紧急就医提前结束旅程。'
                    : '❤️ Health: Watch your Health closely! Below 30 blocks work shifts, and hitting 0 triggers an early Medical Exit.')}
                {guideStep === 4 &&
                  (lang === 'zh'
                    ? '🧭 今日行动栏：点击上方「今日行动」菜单可找工作、上班打卡、市集买卖、联系好友或调整租房与生活。'
                    : '🧭 Take Action Bar: Use the Take Action menu above to find jobs, check in for shifts, trade goods, meet contacts, or manage rent & lifestyle.')}
                {guideStep === 5 &&
                  (lang === 'zh'
                    ? '🌙 结束今天：当天的行动安排完毕后，点击右下角「结束今天」结算每日账单、休息并进入下一天！'
                    : '🌙 End Day: Once you finish today’s actions, click End Day to settle nightly bills, rest, and advance to the next morning!')}
              </p>
            </div>
            <div className="flex items-center gap-3 shrink-0 self-end sm:self-center">
              <button
                type="button"
                onClick={() => onChangeGuideStep(null)}
                className="text-[11px] text-slate-400 hover:text-white cursor-pointer"
              >
                {lang === 'zh' ? '跳过' : 'Skip'}
              </button>
              <button
                type="button"
                onClick={() =>
                  onChangeGuideStep(guideStep < 5 ? ((guideStep + 1) as 1 | 2 | 3 | 4 | 5) : null)
                }
                className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
              >
                {guideStep < 5
                  ? lang === 'zh'
                    ? '下一步 →'
                    : 'Next →'
                  : lang === 'zh'
                  ? '开始生存挑战 ✓'
                  : 'Start Playing ✓'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Metrics & Quick-Hub Grid (2 rows x 5 cards on desktop) */}
      <div className="p-3 sm:p-4 grid grid-cols-2 sm:grid-cols-5 gap-2.5 items-stretch bg-white">
        {/* Day & Time */}
        <div
          className={`relative win-panel-inset px-3 py-2 flex flex-col justify-between transition ${
            guideStep === 0 ? 'guide-target-flash bg-amber-50/60' : ''
          }`}
        >
          {guideStep === 0 && (
            <span className="guide-pointer-down" aria-hidden="true">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#f59e0b"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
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
          className={`relative win-panel-inset px-3 py-2 flex flex-col justify-between text-left hover:border-rose-400 hover:bg-rose-50/40 focus:outline-none focus:ring-2 focus:ring-rose-500/30 transition cursor-pointer group ${
            guideStep === 1 ? 'guide-target-flash bg-amber-50/60' : ''
          }`}
        >
          {guideStep === 1 && (
            <span className="guide-pointer-down" aria-hidden="true">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#f59e0b"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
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

        {/* Cash, Bank & Debt — combined clickable shortcut to Bank & Debt */}
        <button
          type="button"
          onClick={onOpenBank}
          title={lang === 'zh' ? '点击前往银行与还债' : 'Click to open Bank & Debt'}
          className={`relative win-panel-inset px-3 py-2 flex flex-col justify-between text-left hover:border-rose-400 hover:bg-rose-50/40 focus:outline-none focus:ring-2 focus:ring-rose-500/30 transition cursor-pointer group ${
            guideStep === 2 ? 'guide-target-flash bg-amber-50/60' : ''
          }`}
        >
          {guideStep === 2 && (
            <span className="guide-pointer-down" aria-hidden="true">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#f59e0b"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between w-full">
            <span>{lang === 'zh' ? '现金与债务' : 'Cash & Debt'}</span>
            <span className="text-[10px] font-semibold text-rose-600 shrink-0">
              {lang === 'zh' ? '银行 →' : 'Bank →'}
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-1 mt-0.5 w-full">
            <span className="font-mono-num font-bold text-sm text-emerald-600">
              ${state.cash.toLocaleString()}
            </span>
            <span className="font-mono-num font-bold text-xs text-rose-600">
              -${state.debt.toLocaleString()}
            </span>
          </div>
          <div className="text-[11px] font-mono-num flex items-center justify-between w-full gap-1">
            <span className="text-slate-500 truncate">
              {t.bankLabel} ${state.bankSavings.toLocaleString()}
            </span>
            <span className={`font-semibold shrink-0 ${netWorth >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {netWorth >= 0
                ? `$${netWorth.toLocaleString()}`
                : `-$${Math.abs(netWorth).toLocaleString()}`}
            </span>
          </div>
        </button>

        {/* Health */}
        <div
          className={`relative win-panel-inset px-3 py-2 flex flex-col justify-between transition ${
            guideStep === 3 ? 'guide-target-flash bg-amber-50/60' : ''
          }`}
        >
          {guideStep === 3 && (
            <span className="guide-pointer-down" aria-hidden="true">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#f59e0b"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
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
            {t.skillsShort} {state.stats.skills} · {t.repShort} {effectiveRep}
          </div>
        </div>

        {/* Work / Side Gig & Duty Check-In Card */}
        <div
          role="button"
          tabIndex={0}
          onClick={onOpenEmployment}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onOpenEmployment();
            }
          }}
          title={lang === 'zh' ? '点击前往工作与兼职零工' : 'Click to open Work & Side Gigs'}
          className="win-panel-inset px-3 py-2 flex flex-col justify-between text-left hover:border-teal-400 hover:bg-teal-50/40 transition cursor-pointer group"
        >
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between w-full">
            <span className="flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-teal-600" />
              <span>{lang === 'zh' ? '工作与零工' : 'Work & Gigs'}</span>
            </span>
            <span className="text-[10px] font-semibold text-teal-700 shrink-0">
              {lang === 'zh' ? '职场 →' : 'Jobs →'}
            </span>
          </div>
          <div className="font-bold text-xs text-slate-900 truncate mt-0.5">
            {currentJob ? (
              currentJob.title
            ) : (
              <span className="text-amber-700">{t.footerNoJob}</span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-1 mt-1">
            {state.activeJob && currentJob && (
              state.activeJob.workedToday ? (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-semibold">
                  ✓ {lang === 'zh' ? '已打卡' : 'Done'}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onWorkShift();
                  }}
                  className="text-[10px] px-2 py-0.5 rounded bg-teal-600 hover:bg-teal-700 text-white font-bold cursor-pointer transition"
                >
                  {lang === 'zh' ? '上班打卡' : 'Check In'}
                </button>
              )
            )}
            {state.characterId === 'intl_student' && onAttendClass && (
              state.attendedClassToday ? (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-300 font-semibold">
                  ✓ {lang === 'zh' ? '已上课' : 'Class'}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onAttendClass();
                  }}
                  className="text-[10px] px-2 py-0.5 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-bold cursor-pointer transition"
                >
                  🎓 {lang === 'zh' ? '上课' : 'Class'}
                </button>
              )
            )}
            {!state.activeJob && state.characterId !== 'intl_student' && (
              <span className="text-[10px] text-slate-500">
                {lang === 'zh' ? '求职 / 接零工' : 'Apply / Side Gigs'}
              </span>
            )}
          </div>
        </div>

        {/* Market Buy/Sell Card */}
        <button
          type="button"
          onClick={onOpenMarket}
          title={lang === 'zh' ? '点击前往市集买卖商品' : 'Click to open Market Buy & Sell'}
          className="win-panel-inset px-3 py-2 flex flex-col justify-between text-left hover:border-amber-400 hover:bg-amber-50/40 focus:outline-none focus:ring-2 focus:ring-amber-500/30 transition cursor-pointer group"
        >
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between w-full">
            <span className="flex items-center gap-1">
              <ShoppingBag className="w-3.5 h-3.5 text-amber-600" />
              <span>{lang === 'zh' ? '市集买卖' : 'Market'}</span>
            </span>
            <span className="text-[10px] font-semibold text-amber-700 shrink-0">
              {lang === 'zh' ? '交易 →' : 'Trade →'}
            </span>
          </div>
          <div className="font-bold text-sm text-slate-900 group-hover:text-amber-800 mt-0.5">
            {lang === 'zh' ? '低买高卖' : 'Buy & Sell'}
          </div>
          <div className="text-[11px] font-mono-num text-slate-500">
            {lang === 'zh' ? '背包' : 'Bag'} {usedStorage}/{maxStorage}
          </div>
        </button>

        {/* Social Contacts Card */}
        <button
          type="button"
          onClick={onOpenSocial}
          title={lang === 'zh' ? '点击前往社交与人脉' : 'Click to open Social & Contacts'}
          className="win-panel-inset px-3 py-2 flex flex-col justify-between text-left hover:border-sky-400 hover:bg-sky-50/40 focus:outline-none focus:ring-2 focus:ring-sky-500/30 transition cursor-pointer group"
        >
          <div className="text-[11px] font-medium text-slate-500 flex items-center justify-between w-full">
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5 text-sky-600" />
              <span>{lang === 'zh' ? '社交人脉' : 'Social'}</span>
            </span>
            <span className="text-[10px] font-semibold text-sky-700 shrink-0">
              {lang === 'zh' ? '叙旧 →' : 'Meet →'}
            </span>
          </div>
          <div className="font-bold text-sm text-slate-900 group-hover:text-sky-800 mt-0.5">
            {lang === 'zh' ? `${unlockedContacts} 位联系人` : `${unlockedContacts} Contacts`}
          </div>
          <div className="text-[11px] text-slate-500 truncate w-full">
            {lang === 'zh' ? '喝咖啡 · 请帮忙' : 'Coffee · Favors'}
          </div>
        </button>

        {/* End Day CTA */}
        <button
          type="button"
          onClick={onEndDay}
          className={`relative win-btn-primary h-full min-h-[58px] px-3 py-2 flex flex-col items-center justify-center gap-0.5 cursor-pointer ${
            guideStep === 5 ? 'guide-target-flash' : ''
          }`}
        >
          {guideStep === 5 && (
            <span className="guide-pointer-down" aria-hidden="true">
              <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#f59e0b"
                  strokeWidth="5.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 3v19m0 0l-9-9m9 9l9-9"
                  stroke="#fef08a"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          )}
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
