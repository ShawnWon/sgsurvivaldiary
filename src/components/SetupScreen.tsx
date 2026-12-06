import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { CHARACTER_LIST, DIFFICULTIES } from '../data/characters';
import { getCharLocalized, getDifficultyLocalized, getLocationLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { CharacterId, DifficultyId } from '../types/game';
import {
  ArrowLeft,
  Check,
  ChevronLeft,
  ChevronRight,
  Languages,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Wallet,
  X,
} from 'lucide-react';

interface SetupScreenProps {
  lang: Language;
  onToggleLang: () => void;
  hasSavedGame: boolean;
  savedSummary?: { playerName: string; day: number; cash: number; netWorth: number } | null;
  onStartNew: (characterId: CharacterId, difficulty: DifficultyId, playerName: string) => void;
  onContinueSaved: () => void;
}

type SetupModalStage = 'none' | 'detail' | 'difficulty';

export const SetupScreen: React.FC<SetupScreenProps> = ({
  lang,
  onToggleLang,
  hasSavedGame,
  savedSummary,
  onStartNew,
  onContinueSaved,
}) => {
  const [focusedChar, setFocusedChar] = useState<CharacterId>('malaysian');
  const [modalStage, setModalStage] = useState<SetupModalStage>('none');
  const [difficulty, setDifficulty] = useState<DifficultyId>('normal');
  const [customName, setCustomName] = useState<string>(() =>
    getCharLocalized(CHARACTER_LIST[0].id, lang).defaultName
  );
  const [nameEdited, setNameEdited] = useState(false);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const t = UI_STRINGS[lang];
  const activePreset = getCharLocalized(focusedChar, lang);
  const diffConfig = DIFFICULTIES[difficulty];
  const startLoc = getLocationLocalized(activePreset.startingLocation, lang);
  const focusedIndex = CHARACTER_LIST.findIndex((c) => c.id === focusedChar);

  const handleFocusChar = (id: CharacterId, langOverride: Language = lang) => {
    setFocusedChar(id);
    if (!nameEdited) {
      setCustomName(getCharLocalized(id, langOverride).defaultName);
    }
  };

  const handleOpenDetail = (id: CharacterId, idx: number) => {
    handleFocusChar(id);
    swiperRef.current?.slideTo(idx);
    setModalStage('detail');
  };

  const handleToggleLanguage = () => {
    const nextLang: Language = lang === 'en' ? 'zh' : 'en';
    if (!nameEdited) {
      setCustomName(getCharLocalized(focusedChar, nextLang).defaultName);
    }
    onToggleLang();
  };

  const startCash = Math.round(activePreset.startingCash * diffConfig.cashMultiplier);
  const startDebt = Math.round(activePreset.startingDebt * diffConfig.debtMultiplier);

  return (
    <div className="min-h-screen p-3 sm:p-6 flex items-center justify-center">
      <div className="w-full max-w-5xl win-panel overflow-hidden">
        {/* Header */}
        <div className="win-titlebar px-5 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5 font-bold tracking-tight text-sm sm:text-base">
            <span className="text-lg">🇸🇬</span>
            <span>{t.appTitle}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="text-xs bg-white/15 px-2.5 py-1 rounded-full font-mono-num">
              {t.challengeBadge}
            </span>
            <button
              type="button"
              onClick={handleToggleLanguage}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-2.5 py-1 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
              title="Switch Language"
            >
              <Languages className="w-3.5 h-3.5" />
              <span>{t.langSwitchLabel}</span>
            </button>
          </div>
        </div>

        <div className="p-4 sm:p-6 space-y-6">
          {/* Hero Header */}
          <div className="win-panel-inset p-5 flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-gradient-to-br from-slate-50 to-rose-50/40">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {t.appTitle}{' '}
                <span className="text-rose-600 text-lg sm:text-xl font-bold">• {t.appSubtitle}</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 mt-1.5">{t.tagline}</p>
            </div>
            {hasSavedGame && savedSummary && (
              <button
                onClick={onContinueSaved}
                className="win-btn-primary px-4 py-2.5 text-sm font-semibold flex items-center gap-2.5 shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <div className="text-left">
                  <div>{t.continueSaved}</div>
                  <div className="text-[11px] font-normal opacity-90">
                    {savedSummary.playerName} •{' '}
                    {lang === 'zh' ? `第${savedSummary.day}/40天` : `Day ${savedSummary.day}/40`} •{' '}
                    {t.netShort} ${savedSummary.netWorth}
                  </div>
                </div>
              </button>
            )}
          </div>

          {/* Character Selection Carousel (Swiper.js) */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  {t.chooseStory}
                </div>
                <div className="text-xs text-slate-500 mt-0.5">{t.swipeHint}</div>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-mono-num text-slate-500 mr-1">
                  {focusedIndex + 1}/{CHARACTER_LIST.length}
                </span>
                <button
                  type="button"
                  aria-label="Previous story"
                  onClick={() => swiperRef.current?.slidePrev()}
                  className="story-prev-btn win-btn p-1.5 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="Next story"
                  onClick={() => swiperRef.current?.slideNext()}
                  className="story-next-btn win-btn p-1.5 cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <Swiper
              className="story-swiper"
              modules={[Navigation, Pagination, Keyboard, A11y]}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              centeredSlides
              grabCursor
              keyboard={{ enabled: true }}
              pagination={{ clickable: true }}
              spaceBetween={16}
              slidesPerView={1.15}
              breakpoints={{
                640: { slidesPerView: 2.1 },
                1024: { slidesPerView: 3 },
              }}
              onSlideChange={(swiper) => {
                const next = CHARACTER_LIST[swiper.activeIndex];
                if (next && next.id !== focusedChar) {
                  handleFocusChar(next.id);
                }
              }}
            >
              {CHARACTER_LIST.map((baseChar, idx) => {
                const char = getCharLocalized(baseChar.id, lang);
                const loc = getLocationLocalized(char.startingLocation, lang);
                const isFocused = char.id === focusedChar;
                return (
                  <SwiperSlide key={char.id} className="h-auto">
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => handleOpenDetail(char.id, idx)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleOpenDetail(char.id, idx);
                        }
                      }}
                      className={`w-full h-full text-left p-4 rounded-2xl cursor-pointer transition-all duration-200 border flex flex-col justify-between min-h-[218px] ${
                        isFocused
                          ? 'bg-white border-rose-500 ring-2 ring-rose-500/20 shadow-lg'
                          : 'bg-slate-50/90 border-slate-200 opacity-80 hover:opacity-100 hover:bg-white hover:shadow-md'
                      }`}
                    >
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full text-white"
                            style={{ backgroundColor: char.badgeColor }}
                          >
                            {char.passType}
                          </span>
                          <span className="text-xs text-slate-500 font-medium">{loc.name}</span>
                        </div>
                        <div className="font-bold text-base text-slate-900 leading-snug">
                          {char.title}
                        </div>
                        <p className="text-xs text-slate-600 leading-relaxed">{char.subtitle}</p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 space-y-2.5">
                        <div className="flex justify-between text-xs font-mono-num">
                          <span className="text-emerald-600 font-semibold">
                            {t.startingCash} ${char.startingCash}
                          </span>
                          <span className="text-rose-600 font-semibold">-${char.startingDebt}</span>
                        </div>
                        <div
                          className={`w-full py-2 rounded-xl text-center text-xs font-semibold transition ${
                            isFocused
                              ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white shadow-sm'
                              : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                          }`}
                        >
                          {t.viewDetailsBtn}
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      </div>

      {/* Popup 1: Character Detail Card Modal */}
      {modalStage === 'detail' && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3">
          <div className="w-full max-w-2xl max-h-[92vh] overflow-y-auto win-panel shadow-2xl">
            <div className="win-titlebar px-5 py-3 flex items-center justify-between sticky top-0 z-10">
              <div className="font-bold text-sm sm:text-base truncate">{activePreset.title}</div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setModalStage('none')}
                className="bg-white/10 hover:bg-white/20 text-white rounded-lg p-1 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span
                    className="text-xs font-bold uppercase px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: activePreset.badgeColor }}
                  >
                    {activePreset.passType}
                  </span>
                  <span className="text-xs text-slate-500">
                    {t.arrivesIn} <strong className="text-slate-900">{startLoc.name}</strong>
                  </span>
                </div>
                <div className="flex gap-3 text-xs font-mono-num">
                  <span className="text-emerald-600 font-bold">${activePreset.startingCash}</span>
                  <span className="text-rose-600 font-bold">-${activePreset.startingDebt}</span>
                </div>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed win-panel-inset p-3.5">
                {activePreset.backstory}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-3.5">
                  <div className="font-bold text-emerald-900 flex items-center gap-1.5 mb-1.5">
                    <Sparkles className="w-3.5 h-3.5" /> {t.startingAdvantages}
                  </div>
                  <ul className="space-y-1 text-emerald-900 list-disc pl-4">
                    {activePreset.strengths.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="bg-amber-50/80 border border-amber-200 rounded-xl p-3.5">
                  <div className="font-bold text-amber-900 flex items-center gap-1.5 mb-1.5">
                    <Wallet className="w-3.5 h-3.5" /> {t.realLifePressures}
                  </div>
                  <ul className="space-y-1 text-amber-900 list-disc pl-4">
                    {activePreset.challenges.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="text-xs bg-sky-50 border border-sky-200 rounded-xl p-3.5 text-sky-900 flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                <span>{activePreset.passRulesNote}</span>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalStage('none')}
                  className="win-btn px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.backBtn}
                </button>
                <button
                  type="button"
                  onClick={() => setModalStage('difficulty')}
                  className="win-btn-primary flex-1 px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  {t.selectThisStory}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Popup 2: Difficulty Selection & Launch Modal */}
      {modalStage === 'difficulty' && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3">
          <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto win-panel shadow-2xl">
            <div className="win-titlebar-teal px-5 py-3 flex items-center justify-between sticky top-0 z-10">
              <div className="font-bold text-sm sm:text-base">{t.selectDifficulty}</div>
              <button
                type="button"
                aria-label="Close"
                onClick={() => setModalStage('none')}
                className="bg-white/10 hover:bg-white/20 text-white rounded-lg p-1 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="win-panel-inset p-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] text-slate-500">{t.selectedStoryLabel}</div>
                  <div className="font-bold text-sm text-slate-900">{activePreset.title}</div>
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-xs font-medium text-slate-500">{t.nameLabel}</label>
                  <input
                    type="text"
                    maxLength={20}
                    value={customName}
                    onChange={(e) => {
                      setNameEdited(true);
                      setCustomName(e.target.value);
                    }}
                    className="bg-white border border-slate-300 rounded-lg px-2.5 py-1 text-sm font-semibold w-36 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                  />
                </div>
              </div>

              <div className="space-y-2.5">
                {(Object.keys(DIFFICULTIES) as DifficultyId[]).map((dKey) => {
                  const d = getDifficultyLocalized(dKey, lang);
                  const active = difficulty === dKey;
                  return (
                    <button
                      key={dKey}
                      type="button"
                      onClick={() => setDifficulty(dKey)}
                      className={`w-full text-left p-3.5 rounded-xl border cursor-pointer transition ${
                        active
                          ? 'bg-rose-50/70 border-rose-500 ring-2 ring-rose-500/20'
                          : 'bg-slate-50 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <div className="font-bold text-sm text-slate-900">{d.label}</div>
                      <div className="text-xs text-slate-600 mt-0.5">{d.tagline}</div>
                    </button>
                  );
                })}
              </div>

              <div className="win-panel-inset p-3.5 space-y-1.5 text-xs font-mono-num">
                <div className="flex justify-between">
                  <span className="text-slate-600">{t.startingCash}</span>
                  <span className="font-bold text-emerald-600">${startCash.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{t.outstandingDebt}</span>
                  <span className="font-bold text-rose-600">${startDebt.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-600">{t.dailyRemittanceTarget}</span>
                  <span className="font-bold text-slate-900">
                    ${activePreset.dailyRemittanceObligation}
                    {t.perDay}
                  </span>
                </div>
              </div>

              <div className="flex flex-col-reverse sm:flex-row gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalStage('detail')}
                  className="win-btn px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                  {t.backBtn}
                </button>
                <button
                  type="button"
                  onClick={() => onStartNew(focusedChar, difficulty, customName)}
                  className="win-btn-primary flex-1 py-2.5 font-semibold text-base flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Play className="w-4 h-4 fill-current" />
                  {t.startDay1}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
