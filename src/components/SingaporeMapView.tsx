import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, FreeMode, Navigation } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import { LOCATION_LIST, LOCATIONS, MRT_LINE_COLORS } from '../data/locations';
import { NPCS } from '../data/npcs';
import {
  getItemLocalized,
  getLifestyleLocalized,
  getLocationLocalized,
  getNpcLocalized,
} from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState, LocationId } from '../types/game';
import {
  ChevronLeft,
  ChevronRight,
  Compass,
  MapPin,
  Maximize2,
  Minimize2,
  Navigation as NavIcon,
  Sparkles,
  Users,
} from 'lucide-react';

interface SingaporeMapViewProps {
  lang: Language;
  state: GameState;
  onTravel: (locId: LocationId) => void;
  onLocationAction: (actionId: string) => void;
  onHelpMysteryUncle: () => void;
  onIgnoreMysteryUncle: () => void;
  onJumpToSocial: () => void;
  onJumpToMarket: () => void;
}

const MRT_PATHS: { color: string; points: [LocationId, LocationId][] }[] = [
  {
    color: '#009645',
    points: [
      ['jurong_east', 'clementi'],
      ['clementi', 'raffles_place'],
      ['raffles_place', 'bugis'],
      ['bugis', 'geylang'],
      ['geylang', 'paya_lebar'],
      ['paya_lebar', 'tampines'],
    ],
  },
  {
    color: '#d42e12',
    points: [
      ['jurong_east', 'woodlands'],
      ['woodlands', 'orchard'],
      ['orchard', 'raffles_place'],
      ['raffles_place', 'marina_bay'],
    ],
  },
  {
    color: '#9900aa',
    points: [
      ['chinatown', 'little_india'],
      ['little_india', 'bugis'],
      ['bugis', 'tampines'],
    ],
  },
  {
    color: '#fa9e0d',
    points: [
      ['paya_lebar', 'marina_bay'],
      ['chinatown', 'raffles_place'],
    ],
  },
];

export const SingaporeMapView: React.FC<SingaporeMapViewProps> = ({
  lang,
  state,
  onTravel,
  onLocationAction,
  onHelpMysteryUncle,
  onIgnoreMysteryUncle,
  onJumpToSocial,
  onJumpToMarket,
}) => {
  const [expandedMap, setExpandedMap] = useState(false);
  const [subTab, setSubTab] = useState<'activities' | 'market' | 'contacts'>('activities');
  const stationsSwiperRef = useRef<SwiperInstance | null>(null);
  const t = UI_STRINGS[lang];
  const currentLoc = getLocationLocalized(state.currentLocation, lang);
  const currentLocIndex = Math.max(
    0,
    LOCATION_LIST.findIndex((l) => l.id === state.currentLocation)
  );
  const targetSlideIndex = Math.max(0, currentLocIndex - 1);

  useEffect(() => {
    stationsSwiperRef.current?.slideTo(targetSlideIndex);
  }, [targetSlideIndex]);
  const transport = getLifestyleLocalized(lang).transport[state.lifestyle.transport];
  const isNpcVisible = (n: (typeof NPCS)[number]) =>
    !n.hiddenUntilUnlocked || Boolean(state.npcs[n.id]?.unlocked);
  const localNpcs = NPCS.filter(
    (n) => n.homeLocation === state.currentLocation && isNpcVisible(n)
  );
  const apUnit = lang === 'zh' ? '行动力' : 'AP';

  return (
    <div className="space-y-4">
      <div className="win-panel overflow-hidden">
        <div className="win-titlebar-teal px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <Compass className="w-4 h-4" />
            <span>{t.mapHeader}</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-xs font-mono-num bg-white/15 px-2.5 py-0.5 rounded-full">
              {t.modeLabel} {transport.label} (${transport.tripCost}
              {t.tripUnit}, {transport.tripTime} {apUnit})
            </div>
            <button
              type="button"
              onClick={() => setExpandedMap((v) => !v)}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-2 py-1 text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              title={expandedMap ? 'Compact map' : 'Expand map'}
            >
              {expandedMap ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">
                {expandedMap
                  ? lang === 'zh'
                    ? '缩小地图'
                    : 'Compact'
                  : lang === 'zh'
                  ? '放大地图'
                  : 'Expand'}
              </span>
            </button>
          </div>
        </div>

        <div className="p-3 bg-slate-50">
          <div className="w-full">
            <svg
              viewBox="0 0 1000 540"
              className={`w-full mx-auto block rounded-xl border border-slate-200 bg-gradient-to-b from-sky-100 to-cyan-50 select-none shadow-inner transition-all ${
                expandedMap ? 'max-w-full max-h-[460px]' : 'max-w-2xl max-h-[220px] sm:max-h-[255px]'
              }`}
              aria-label="Interactive Singapore Map"
            >
              <path
                d="M 75,275 Q 115,175 245,95 Q 340,55 460,92 Q 585,95 720,165 Q 875,205 935,255 Q 920,335 795,385 Q 690,465 595,492 Q 490,480 410,442 Q 290,395 165,365 Q 85,335 75,275 Z"
                fill="#f8fafc"
                stroke="#94a3b8"
                strokeWidth="2.5"
              />
              <text x="500" y="38" textAnchor="middle" className="fill-slate-500 text-[12px] font-semibold tracking-widest">
                {t.straitNorth}
              </text>
              <text x="520" y="525" textAnchor="middle" className="fill-slate-500 text-[12px] font-semibold tracking-widest">
                {t.straitSouth}
              </text>

              {MRT_PATHS.map((line, i) =>
                line.points.map(([fromId, toId], j) => {
                  const a = LOCATIONS[fromId];
                  const b = LOCATIONS[toId];
                  return (
                    <line
                      key={`${i}_${j}`}
                      x1={a.mapX}
                      y1={a.mapY}
                      x2={b.mapX}
                      y2={b.mapY}
                      stroke={line.color}
                      strokeWidth="5"
                      strokeOpacity="0.6"
                      strokeLinecap="round"
                    />
                  );
                })
              )}

              {LOCATION_LIST.map((rawLoc) => {
                const loc = getLocationLocalized(rawLoc.id, lang);
                const isHere = loc.id === state.currentLocation;
                const isHome = loc.id === state.homeLocation;
                const hasNpc = NPCS.some((n) => n.homeLocation === loc.id && isNpcVisible(n));
                const canAfford = state.cash >= transport.tripCost && state.timeRemaining >= transport.tripTime;

                return (
                  <g
                    key={loc.id}
                    transform={`translate(${loc.mapX}, ${loc.mapY})`}
                    onClick={() => {
                      if (!isHere) onTravel(loc.id);
                    }}
                    className={isHere ? 'cursor-default' : canAfford ? 'cursor-pointer' : 'cursor-not-allowed opacity-75'}
                  >
                    {isHere && (
                      <circle r="23" fill="none" stroke="#e11d48" strokeWidth="3.5" strokeDasharray="4 3" />
                    )}
                    <circle
                      r="14"
                      fill={isHere ? '#e11d48' : '#ffffff'}
                      stroke="#0f172a"
                      strokeWidth="3"
                    />
                    {isHome && (
                      <text x="15" y="-12" fontSize="15">
                        🏠
                      </text>
                    )}
                    {hasNpc && !isHome && (
                      <text x="15" y="-12" fontSize="14">
                        💬
                      </text>
                    )}

                    <rect
                      x="-60"
                      y="18"
                      width="120"
                      height="25"
                      rx="6"
                      fill={isHere ? '#0f172a' : '#ffffff'}
                      stroke={isHere ? '#0f172a' : '#cbd5e1'}
                      strokeWidth="1.5"
                    />
                    <text
                      x="0"
                      y="35"
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill={isHere ? '#f8fafc' : '#0f172a'}
                    >
                      {loc.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              aria-label="Scroll stations left"
              onClick={() => stationsSwiperRef.current?.slidePrev()}
              className="win-btn p-1.5 shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <Swiper
              className="flex-1 min-w-0"
              modules={[FreeMode, Navigation, A11y]}
              onSwiper={(swiper) => {
                stationsSwiperRef.current = swiper;
                swiper.slideTo(targetSlideIndex, 0);
              }}
              initialSlide={targetSlideIndex}
              freeMode
              grabCursor
              slidesPerView="auto"
              spaceBetween={8}
            >
              {LOCATION_LIST.map((rawLoc) => {
                const loc = getLocationLocalized(rawLoc.id, lang);
                const isHere = loc.id === state.currentLocation;
                const canAfford = state.cash >= transport.tripCost && state.timeRemaining >= transport.tripTime;
                return (
                  <SwiperSlide key={loc.id} className="!w-auto">
                    <button
                      type="button"
                      disabled={isHere}
                      onClick={() => onTravel(loc.id)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border whitespace-nowrap transition cursor-pointer ${
                        isHere
                          ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white border-rose-600 shadow-sm'
                          : !canAfford
                          ? 'bg-white text-slate-400 border-slate-200 opacity-65'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                      }`}
                    >
                      {isHere ? '📍 ' : '🚇 '}
                      {loc.name}
                    </button>
                  </SwiperSlide>
                );
              })}
            </Swiper>

            <button
              type="button"
              aria-label="Scroll stations right"
              onClick={() => stationsSwiperRef.current?.slideNext()}
              className="win-btn p-1.5 shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Current District Card + 3 Tabs */}
      <div className="win-panel overflow-hidden">
        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <MapPin className="w-5 h-5 text-rose-500 shrink-0" />
                <h2 className="text-xl font-bold text-slate-900">{currentLoc.name}</h2>
                <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 border border-rose-200">
                  {lang === 'zh' ? '当前所在位置' : 'Current Location'}
                </span>
                {state.currentLocation === state.homeLocation && (
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800 border border-teal-200">
                    🏠 {lang === 'zh' ? '居住地' : 'Home Base'}
                  </span>
                )}
              </div>
              <p className="text-xs font-semibold text-teal-700 mt-1">{currentLoc.tagline}</p>
            </div>
            <div className="flex gap-1.5">
              {currentLoc.mrtLines.map((line) => (
                <span
                  key={line}
                  className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: MRT_LINE_COLORS[line].bg,
                    color: MRT_LINE_COLORS[line].text,
                  }}
                >
                  {line}
                </span>
              ))}
            </div>
          </div>

          <p className="text-sm text-slate-700 win-panel-inset p-3.5">{currentLoc.description}</p>

          {!state.npcs.uncle_ah_hock?.unlocked &&
            state.wanderingNpcLocation === state.currentLocation &&
            !state.actionsDoneToday.includes('ignore_mystery_uncle') && (
              <div className="rounded-2xl border-2 border-dashed border-amber-400 bg-gradient-to-r from-amber-50 via-orange-50/70 to-amber-50 p-3.5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-start gap-2.5 min-w-0 flex-1">
                  <span className="text-2xl select-none shrink-0">👴</span>
                  <div className="min-w-0">
                    <div className="font-extrabold text-xs sm:text-sm text-amber-950">
                      {lang === 'zh'
                        ? '街头偶遇：迷路的老安哥'
                        : 'Street Encounter: Lost Old Uncle'}
                    </div>
                    <p className="text-xs text-amber-900/90 mt-0.5 leading-snug">
                      {lang === 'zh'
                        ? '一位穿旧背心和人字拖、拎着沉重塑料袋的老人正眯着眼在路牌下张望。帮他一下似乎没有任何报酬。'
                        : 'An elderly uncle in a faded singlet and flip-flops squints confusedly at the signboard with heavy plastic bags. Helping him offers no obvious reward.'}
                    </p>
                  </div>
                </div>
                {state.actionsDoneToday.includes('help_mystery_uncle') ? (
                  <span className="px-3 py-1.5 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold shrink-0">
                    ✓ {lang === 'zh' ? '今日已帮忙' : 'Helped Today'}
                  </span>
                ) : (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      disabled={state.timeRemaining < 1 || state.stats.energy < 5}
                      onClick={onHelpMysteryUncle}
                      className="px-3.5 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-bold shadow-sm cursor-pointer transition"
                    >
                      {lang === 'zh' ? '主动上前帮忙 (1 行动力)' : 'Offer Help (1 AP)'}
                    </button>
                    <button
                      type="button"
                      onClick={onIgnoreMysteryUncle}
                      className="px-3 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-600 border border-slate-300 text-xs font-semibold cursor-pointer transition"
                    >
                      {lang === 'zh' ? '走开不管' : 'Ignore'}
                    </button>
                  </div>
                )}
              </div>
            )}
        </div>

        {/* 3 Tabs: Local Activities / District Market / Contacts Here */}
        <div className="px-3 pt-2 bg-slate-50 border-y border-slate-200 flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSubTab('activities')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'activities'
                ? 'bg-white text-rose-600 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{lang === 'zh' ? '当地活动' : 'Local Activities'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('market')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'market'
                ? 'bg-white text-teal-700 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            <NavIcon className="w-3.5 h-3.5" />
            <span>{t.districtMarketBias}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('contacts')}
            className={`px-3.5 py-2 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'contacts'
                ? 'bg-white text-rose-600 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            <Users className="w-3.5 h-3.5" />
            <span>{t.contactsBasedHere}</span>
            <span className="font-mono-num text-[11px] px-1.5 py-0.5 rounded-full bg-slate-200/80 text-slate-700">
              {localNpcs.length}
            </span>
          </button>
        </div>

        {/* Tab Body */}
        <div className="p-4 bg-white">
          {subTab === 'activities' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {currentLoc.actions.map((act) => {
                const done = act.oncePerDay && state.actionsDoneToday.includes(act.id);
                const cost =
                  act.specialEffect === 'causeway_visit' && state.characterId === 'malaysian'
                    ? Math.round(act.costCash * 0.5)
                    : act.costCash;
                const cantAfford = state.cash < cost || state.timeRemaining < act.timeCost;

                return (
                  <button
                    key={act.id}
                    type="button"
                    disabled={done}
                    onClick={() => onLocationAction(act.id)}
                    className={`win-btn p-3.5 text-left flex flex-col justify-between gap-2 cursor-pointer ${
                      !done && cantAfford ? 'opacity-60' : ''
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm text-slate-900 flex justify-between gap-1">
                        <span>{act.label}</span>
                        {done && (
                          <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">
                            {t.doneTag}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{act.description}</p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 text-[11px] font-mono-num pt-2 border-t border-slate-100">
                      <span className="font-bold text-rose-600">
                        -{act.timeCost} {apUnit}
                      </span>
                      <span className="text-slate-600">• {cost > 0 ? `$${cost}` : t.freeLabel}</span>
                      {act.energyDelta !== 0 && (
                        <span className={act.energyDelta > 0 ? 'text-emerald-600' : 'text-amber-700'}>
                          • {act.energyDelta > 0 ? '+' : ''}
                          {act.energyDelta} {t.energy}
                        </span>
                      )}
                      {act.stressDelta && (
                        <span className="text-sky-600">
                          • {act.stressDelta > 0 ? '+' : ''}
                          {act.stressDelta} {t.stressShort}
                        </span>
                      )}
                      {act.skillsDelta && (
                        <span className="text-violet-600">
                          • +{act.skillsDelta} {t.skillsShort}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {subTab === 'market' && (
            <div className="space-y-3">
              <div className="text-xs space-y-2 win-panel-inset p-3.5">
                <div>
                  <span className="font-semibold text-emerald-700">{t.oftenCheaper}</span>
                  {currentLoc.cheapItems.length > 0
                    ? currentLoc.cheapItems.map((id) => getItemLocalized(id, lang)?.name).join(', ')
                    : t.generalBaseline}
                </div>
                <div>
                  <span className="font-semibold text-rose-700">{t.highDemandPricier}</span>
                  {currentLoc.expensiveItems.length > 0
                    ? currentLoc.expensiveItems.map((id) => getItemLocalized(id, lang)?.name).join(', ')
                    : t.standardDemand}
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onJumpToMarket}
                  className="win-btn-primary px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  {t.openMarket}
                </button>
              </div>
            </div>
          )}

          {subTab === 'contacts' && (
            <div className="space-y-3">
              {localNpcs.length === 0 ? (
                <p className="text-xs text-slate-500 win-panel-inset p-3.5">{t.noContactsHere}</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {localNpcs.map((rawNpc) => {
                    const npc = getNpcLocalized(rawNpc.id, lang)!;
                    const rel = state.npcs[npc.id]?.relationship ?? 0;
                    return (
                      <div key={npc.id} className="win-panel-inset p-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-2xl">{npc.avatarEmoji}</span>
                          <div>
                            <div className="font-bold text-sm text-slate-900">{npc.name}</div>
                            <div className="text-[11px] text-slate-500">{npc.role}</div>
                          </div>
                        </div>
                        <div className="text-right font-mono-num">
                          <div className="text-xs font-bold text-teal-700">
                            {t.relLabel} {rel}/100
                          </div>
                          <button
                            type="button"
                            onClick={onJumpToSocial}
                            className="text-xs text-rose-600 hover:underline font-semibold cursor-pointer"
                          >
                            {t.interact}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onJumpToSocial}
                  className="win-btn px-4 py-2 text-xs font-semibold cursor-pointer"
                >
                  {t.socialTabBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
