import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectCoverflow, Keyboard, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { CHARACTER_LIST, DIFFICULTIES } from '../data/characters';
import {
  fetchLeaderboardPage,
  findBestRankByEntryIds,
  type PlayerRankLookup,
} from '../engine/supabaseLeaderboard';
import { getCharLocalized, getDifficultyLocalized, getLocationLocalized } from '../i18n/localize';
import { trackFunnelEvent } from '../engine/analytics';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { CharacterId, DifficultyId, LeaderboardEntry } from '../types/game';
import { PersonaAvatar } from './PersonaAvatar';
import {
  ArrowLeft,
  ArrowUpToLine,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Languages,
  Pencil,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Target,
  Trophy,
  Wallet,
  X,
} from 'lucide-react';

interface SetupScreenProps {
  lang: Language;
  onToggleLang: () => void;
  hasSavedGame: boolean;
  savedSummary?: { playerName: string; day: number; cash: number; netWorth: number } | null;
  ownEntryIds?: string[];
  leaderboard: LeaderboardEntry[];
  onStartNew: (characterId: CharacterId, difficulty: DifficultyId, playerName: string) => void;
  onContinueSaved: () => void;
  onMockEnding?: () => void;
}

type SetupModalStage = 'none' | 'detail' | 'difficulty' | 'leaderboard';

export const SetupScreen: React.FC<SetupScreenProps> = ({
  lang,
  onToggleLang,
  hasSavedGame,
  savedSummary,
  ownEntryIds = [],
  leaderboard,
  onStartNew,
  onContinueSaved,
  onMockEnding,
}) => {
  const PAGE_SIZE = 10;
  const [focusedChar, setFocusedChar] = useState<CharacterId>('malaysian');
  const [modalStage, setModalStage] = useState<SetupModalStage>('none');
  const [difficulty, setDifficulty] = useState<DifficultyId>('normal');
  const [customName, setCustomName] = useState<string>(() =>
    getCharLocalized(CHARACTER_LIST[0].id, lang).defaultName
  );
  const [nameEdited, setNameEdited] = useState(false);
  const swiperRef = useRef<SwiperInstance | null>(null);

  const [lbEntries, setLbEntries] = useState<LeaderboardEntry[]>(leaderboard);
  const [lbOffset, setLbOffset] = useState(0);
  const [lbTotal, setLbTotal] = useState(leaderboard.length);
  const [lbLoading, setLbLoading] = useState(false);
  const [myRankInfo, setMyRankInfo] = useState<PlayerRankLookup | null>(null);
  const lbRequestIdRef = useRef(0);

  const loadPage = async (offset: number) => {
    const reqId = ++lbRequestIdRef.current;
    const safeOffset = Math.max(0, offset);
    setLbLoading(true);
    const remote = await fetchLeaderboardPage(safeOffset, PAGE_SIZE);
    if (reqId !== lbRequestIdRef.current) return;
    if (remote) {
      setLbEntries(remote.entries);
      setLbOffset(remote.offset);
      setLbTotal(remote.totalCount);
    } else {
      setLbEntries(leaderboard.slice(safeOffset, safeOffset + PAGE_SIZE));
      setLbOffset(safeOffset);
      setLbTotal(leaderboard.length);
    }
    setLbLoading(false);
  };

  const ownIdSet = new Set(ownEntryIds);

  useEffect(() => {
    if (modalStage !== 'leaderboard') return;
    let active = true;
    const initLeaderboard = async () => {
      setLbLoading(true);
      const rankInfo =
        ownEntryIds.length > 0
          ? await findBestRankByEntryIds(ownEntryIds, PAGE_SIZE)
          : null;
      if (!active) return;

      if (rankInfo) {
        setMyRankInfo(rankInfo);
        await loadPage(rankInfo.pageOffset);
      } else {
        // Check local fallback strictly against runs completed on this browser
        const localOwnedSet = new Set(ownEntryIds);
        const localIdx =
          ownEntryIds.length > 0
            ? leaderboard.findIndex((e) => localOwnedSet.has(e.id))
            : -1;
        if (localIdx >= 0) {
          const localOffset = Math.floor(localIdx / PAGE_SIZE) * PAGE_SIZE;
          setMyRankInfo({
            rank: localIdx + 1,
            pageOffset: localOffset,
            entryId: leaderboard[localIdx].id,
          });
          await loadPage(localOffset);
        } else {
          setMyRankInfo(null);
          await loadPage(0);
        }
      }
    };
    void initLeaderboard();
    return () => {
      active = false;
      lbRequestIdRef.current += 1;
    };
  }, [modalStage, ownEntryIds, leaderboard]);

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
    trackFunnelEvent('story_inspected', { character_id: id, lang });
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
          {((hasSavedGame && savedSummary) || (import.meta.env.DEV && onMockEnding)) && (
            <div className="flex flex-wrap items-center justify-end gap-2.5">
              {import.meta.env.DEV && onMockEnding && (
                <button
                  type="button"
                  onClick={onMockEnding}
                  className="px-3 py-2 rounded-xl border border-dashed border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-bold shrink-0 cursor-pointer transition"
                >
                  🧪 {lang === 'zh' ? '模拟结局总结 (Dev)' : 'Mock Ending (Dev)'}
                </button>
              )}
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
          )}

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
              effect="coverflow"
              modules={[EffectCoverflow, Navigation, Pagination, Keyboard, A11y]}
              centeredSlides
              spaceBetween={18}
              slidesPerView={1.2}
              breakpoints={{
                640: { slidesPerView: 1.8, spaceBetween: 20 },
                1024: { slidesPerView: 2.35, spaceBetween: 24 },
              }}
              coverflowEffect={{
                rotate: 18,
                stretch: 0,
                depth: 120,
                modifier: 1,
                slideShadows: false,
              }}
              onSwiper={(swiper) => {
                swiperRef.current = swiper;
              }}
              grabCursor
              keyboard={{ enabled: true }}
              pagination={{ clickable: true }}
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
                  <SwiperSlide key={char.id} className="!h-auto flex rounded-2xl">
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
                      className={`w-full h-full min-h-[240px] text-left p-5 rounded-2xl cursor-pointer transition-all duration-200 border flex flex-col justify-between ${
                        isFocused
                          ? 'bg-white border-rose-500 ring-2 ring-rose-500/20 shadow-lg'
                          : 'bg-white/95 border-slate-200 hover:border-rose-300 hover:bg-white hover:shadow-md'
                      }`}
                    >
                      <div className="space-y-3">
                        {/* Row 1: Pass badge + Starting district */}
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="inline-block text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full text-white truncate max-w-[65%]"
                            style={{ backgroundColor: char.badgeColor }}
                            title={char.passType}
                          >
                            {char.passType}
                          </span>
                          <span className="text-[11px] text-slate-500 font-medium shrink-0">
                            📍 {loc.name}
                          </span>
                        </div>

                        {/* Row 2: Avatar + Title & Subtitle */}
                        <div className="flex items-center gap-3.5">
                          <PersonaAvatar
                            characterId={char.id}
                            alt={char.title}
                            size="lg"
                            className="shrink-0 shadow-sm"
                          />
                          <div className="min-w-0 space-y-1">
                            <div className="font-bold text-base sm:text-lg text-slate-900 leading-snug">
                              {char.title}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">{char.subtitle}</p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 space-y-2.5">
                        <div className="grid grid-cols-2 gap-2 text-xs font-mono-num">
                          <div className="rounded-xl bg-emerald-50/80 border border-emerald-200/70 px-2.5 py-1.5">
                            <div className="text-[10px] font-sans font-medium text-emerald-700">
                              {t.startingCash}
                            </div>
                            <div className="text-emerald-700 font-bold">
                              ${char.startingCash.toLocaleString()}
                            </div>
                          </div>
                          <div className="rounded-xl bg-rose-50/80 border border-rose-200/70 px-2.5 py-1.5">
                            <div className="text-[10px] font-sans font-medium text-rose-700">
                              {lang === 'zh' ? '初始债务' : 'Starting Debt'}
                            </div>
                            <div className="text-rose-700 font-bold">
                              -${char.startingDebt.toLocaleString()}
                            </div>
                          </div>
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

          {/* Bottom Leaderboard Trigger */}
          <div className="flex items-center justify-center sm:justify-end pt-1">
            <button
              type="button"
              onClick={() => setModalStage('leaderboard')}
              className="win-btn px-4 py-2 text-xs sm:text-sm font-semibold flex items-center gap-2 bg-amber-50 hover:bg-amber-100 border-amber-300 text-amber-900 cursor-pointer"
            >
              <Trophy className="w-4 h-4 text-amber-500" />
              <span>{t.leaderboardTitle}</span>
              {leaderboard.length > 0 && (
                <span className="font-mono-num text-[11px] bg-amber-200/80 text-amber-950 px-1.5 py-0.5 rounded-full">
                  {leaderboard.length}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Popup 0: Top 10 Survivors Leaderboard Modal */}
      {modalStage === 'leaderboard' && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3"
          onClick={() => setModalStage('none')}
        >
          <div
            className="w-full max-w-2xl max-h-[88vh] overflow-y-auto win-panel shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="win-titlebar px-5 py-3 flex items-center justify-between sticky top-0 z-10">
              <div className="font-bold text-sm sm:text-base flex items-center gap-2">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>{t.leaderboardTitle}</span>
              </div>
              <button
                type="button"
                aria-label="Close leaderboard"
                onClick={() => setModalStage('none')}
                className="bg-white/10 hover:bg-white/20 text-white rounded-lg p-1 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-slate-600">{t.leaderboardSubtitle}</p>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {myRankInfo && (
                    <button
                      type="button"
                      onClick={() => void loadPage(myRankInfo.pageOffset)}
                      className="text-[11px] font-mono-num font-bold px-2.5 py-1 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-900 border border-emerald-300 flex items-center gap-1 cursor-pointer transition"
                    >
                      <Target className="w-3 h-3" />
                      <span>
                        {lang === 'zh'
                          ? `我的最高排名 #${myRankInfo.rank}`
                          : `My Best #${myRankInfo.rank}`}
                      </span>
                    </button>
                  )}
                  <span className="text-[11px] font-mono-num font-semibold px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-200 shrink-0">
                    {lbTotal > 0
                      ? lang === 'zh'
                        ? `第 ${lbOffset + 1}-${Math.min(lbOffset + lbEntries.length, lbTotal)} / 共 ${lbTotal} 名`
                        : `#${lbOffset + 1}-${Math.min(lbOffset + lbEntries.length, lbTotal)} of ${lbTotal}`
                      : 'TOP'}
                  </span>
                </div>
              </div>

              {lbLoading ? (
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 text-center text-xs text-slate-500">
                  {lang === 'zh' ? '正在加载排行榜…' : 'Loading leaderboard…'}
                </div>
              ) : lbEntries.length === 0 ? (
                <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-6 text-center text-xs text-slate-500">
                  {t.leaderboardEmpty}
                </div>
              ) : (
                <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 border-b border-slate-200 text-slate-600">
                      <tr>
                        <th className="py-2.5 px-3 font-semibold">{t.leaderboardCols.rank}</th>
                        <th className="py-2.5 px-3 font-semibold">{t.leaderboardCols.player}</th>
                        <th className="py-2.5 px-3 font-semibold hidden sm:table-cell">{t.leaderboardCols.mode}</th>
                        <th className="py-2.5 px-3 font-semibold text-right">{t.leaderboardCols.netWorth}</th>
                        <th className="py-2.5 px-3 font-semibold text-right">{t.leaderboardCols.score}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {lbEntries.map((entry, idx) => {
                        const entryChar = getCharLocalized(entry.characterId, lang);
                        const entryDiff = getDifficultyLocalized(entry.difficulty, lang);
                        const absRank = lbOffset + idx + 1;
                        const rankLabel =
                          absRank === 1 ? '🥇' : absRank === 2 ? '🥈' : absRank === 3 ? '🥉' : `#${absRank}`;
                        const isMe = ownIdSet.has(entry.id) || myRankInfo?.entryId === entry.id;
                        return (
                          <tr
                            key={entry.id}
                            className={
                              isMe
                                ? 'bg-emerald-50/90 hover:bg-emerald-100/70'
                                : 'hover:bg-slate-50/70'
                            }
                          >
                            <td className="py-2.5 px-3 font-mono-num font-bold text-slate-800 whitespace-nowrap">
                              {rankLabel}
                            </td>
                            <td className="py-2.5 px-3">
                              <div className="font-bold text-slate-900 flex items-center gap-1.5">
                                <span>{entry.playerName}</span>
                                {isMe && (
                                  <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-emerald-600 text-white">
                                    {lang === 'zh' ? '你' : 'You'}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] text-slate-500">{entryChar.title}</div>
                            </td>
                            <td className="py-2.5 px-3 hidden sm:table-cell text-slate-600">
                              {entryDiff.label.split(' ')[0]}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num font-semibold text-emerald-700">
                              ${entry.finalNetWorth.toLocaleString()}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-num font-extrabold text-slate-900">
                              {entry.score.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Up / Down / Top 1 Pagination */}
              {lbTotal > PAGE_SIZE && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={lbOffset === 0 || lbLoading}
                      onClick={() => void loadPage(0)}
                      className="win-btn px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                    >
                      <ArrowUpToLine className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '直达第1名' : 'Top 1'}</span>
                    </button>
                    <button
                      type="button"
                      disabled={lbOffset === 0 || lbLoading}
                      onClick={() => void loadPage(lbOffset - PAGE_SIZE)}
                      className="win-btn px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                    >
                      <ChevronUp className="w-3.5 h-3.5" />
                      <span>{lang === 'zh' ? '向上翻页' : 'Up'}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={lbOffset + PAGE_SIZE >= lbTotal || lbLoading}
                    onClick={() => void loadPage(lbOffset + PAGE_SIZE)}
                    className="win-btn px-2.5 py-1.5 text-xs font-semibold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                  >
                    <span>{lang === 'zh' ? '向下翻页' : 'Down'}</span>
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Popup 1: Character Detail Card Modal */}
      {modalStage === 'detail' && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3">
          <div className="w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden win-panel shadow-2xl">
            <div className="win-titlebar px-5 py-3 flex items-center justify-between shrink-0 z-10">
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

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <PersonaAvatar characterId={activePreset.id} alt={activePreset.title} size="xl" />
                  <div className="flex flex-col gap-1 min-w-0">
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
                    <div className="text-xs text-slate-600 line-clamp-2">{activePreset.subtitle}</div>
                  </div>
                </div>
                <div className="flex gap-3 text-xs font-mono-num shrink-0">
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
            </div>

            <div className="shrink-0 px-5 py-3.5 bg-white/95 backdrop-blur-sm border-t border-slate-200 flex flex-col-reverse sm:flex-row gap-2.5">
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
      )}

      {/* Popup 2: Difficulty Selection & Launch Modal */}
      {modalStage === 'difficulty' && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3">
          <div className="w-full max-w-lg max-h-[90vh] flex flex-col overflow-hidden win-panel shadow-2xl">
            <div className="win-titlebar-teal px-5 py-3 flex items-center justify-between shrink-0 z-10">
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

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="win-panel-inset p-3.5 flex items-center justify-between gap-2">
                <div>
                  <div className="text-[11px] text-slate-500">{t.selectedStoryLabel}</div>
                  <div className="font-bold text-sm text-slate-900">{activePreset.title}</div>
                </div>
              </div>

              {/* Big Obvious Player Name Guide */}
              <div
                className={`rounded-2xl border-2 p-4 space-y-2.5 transition ${
                  nameEdited
                    ? 'border-emerald-400 bg-emerald-50/70'
                    : 'border-rose-500 bg-gradient-to-br from-amber-50 via-rose-50 to-amber-50 ring-4 ring-rose-500/20 shadow-md'
                }`}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label
                    htmlFor="setup-player-name"
                    className="font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2"
                  >
                    <Pencil className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>
                      {lang === 'zh'
                        ? '第一步：输入你的专属名字！'
                        : 'Step 1: Enter Your Survivor Name!'}
                    </span>
                  </label>
                  {!nameEdited && (
                    <span className="animate-pulse text-[11px] font-bold uppercase tracking-wide bg-rose-600 text-white px-2.5 py-0.5 rounded-full">
                      {lang === 'zh' ? '请填写' : 'Type Here'}
                    </span>
                  )}
                </div>
                <p className="text-xs text-slate-700 leading-snug">
                  {lang === 'zh'
                    ? '你的名字将用于游戏日记，并在通关后登上「十大幸存者排行榜」。'
                    : 'Your name appears in your daily diary and on the Top 10 Survivors Leaderboard.'}
                </p>
                <input
                  id="setup-player-name"
                  type="text"
                  maxLength={20}
                  value={customName}
                  placeholder={lang === 'zh' ? '点击输入你的名字…' : 'Tap to type your name…'}
                  onChange={(e) => {
                    setNameEdited(true);
                    setCustomName(e.target.value);
                  }}
                  className="w-full bg-white border-2 border-rose-300 rounded-xl px-3.5 py-2.5 text-base font-bold text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-rose-600 focus:ring-4 focus:ring-rose-500/20"
                />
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
            </div>

            <div className="shrink-0 px-5 py-3.5 bg-white/95 backdrop-blur-sm border-t border-slate-200 flex flex-col-reverse sm:flex-row gap-2.5">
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
                className="win-btn-primary flex-1 px-4 py-2.5 font-semibold text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                {t.startDay1}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
