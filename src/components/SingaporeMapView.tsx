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
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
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
  onResolveStreetEncounter: (choiceId: string) => void;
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
  onResolveStreetEncounter,
  onJumpToSocial,
  onJumpToMarket,
}) => {
  const [mapFolded, setMapFolded] = useState<boolean>(() => {
    try {
      return localStorage.getItem('sg_map_folded_v1') !== '0';
    } catch {
      return true;
    }
  });
  const [expandedMap, setExpandedMap] = useState(false);

  const toggleMapFolded = () => {
    setMapFolded((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('sg_map_folded_v1', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };
  const [subTab, setSubTab] = useState<'activities' | 'market' | 'contacts'>('activities');
  const [showEncounterModal, setShowEncounterModal] = useState(false);
  const [encounterImgHidden, setEncounterImgHidden] = useState(false);
  const [landmarkImgHidden, setLandmarkImgHidden] = useState(false);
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

  useEffect(() => {
    setLandmarkImgHidden(false);
  }, [state.currentLocation]);
  const transport = getLifestyleLocalized(lang).transport[state.lifestyle.transport];
  const isNpcVisible = (n: (typeof NPCS)[number]) => Boolean(state.npcs[n.id]?.unlocked);
  const localNpcs = NPCS.filter(
    (n) => n.homeLocation === state.currentLocation && isNpcVisible(n)
  );
  const apUnit = lang === 'zh' ? '行动力' : 'AP';
  const hasUncleHere =
    !state.npcs.uncle_ah_hock?.unlocked &&
    state.wanderingNpcLocation === state.currentLocation &&
    !state.actionsDoneToday.includes('ignore_mystery_uncle') &&
    !state.actionsDoneToday.includes('help_mystery_uncle');
  const activeSpecialEncounter =
    !hasUncleHere &&
    state.dailyStreetEncounter &&
    state.dailyStreetEncounter.location === state.currentLocation &&
    !state.actionsDoneToday.includes('resolved_street_encounter')
      ? state.dailyStreetEncounter
      : null;
  const hasEncounterHere = hasUncleHere || Boolean(activeSpecialEncounter);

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
            {!mapFolded && (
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
            )}
            <button
              type="button"
              onClick={toggleMapFolded}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-2 py-1 text-xs font-semibold flex items-center gap-1 transition cursor-pointer"
              title={
                mapFolded
                  ? lang === 'zh'
                    ? '展开地图'
                    : 'Show map'
                  : lang === 'zh'
                  ? '收起地图'
                  : 'Fold map'
              }
            >
              {mapFolded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
              <span>
                {mapFolded
                  ? lang === 'zh'
                    ? '展开地图'
                    : 'Show Map'
                  : lang === 'zh'
                  ? '收起地图'
                  : 'Fold Map'}
              </span>
            </button>
          </div>
        </div>

        <div className="p-3 bg-slate-50">
          {!mapFolded && (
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
          )}

          <div className={`${mapFolded ? '' : 'mt-3'} flex items-center gap-2`}>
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

          {!landmarkImgHidden && (
            <div className="relative h-36 sm:h-44 rounded-xl overflow-hidden border border-slate-200 shadow-xs bg-slate-900">
              <img
                src={`/locations/${state.currentLocation}.jpg`}
                alt={currentLoc.name}
                onError={() => setLandmarkImgHidden(true)}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />
            </div>
          )}

          <p className="text-sm text-slate-700 win-panel-inset p-3.5">{currentLoc.description}</p>

          {hasEncounterHere && (
            <div className="flex items-center">
              <button
                type="button"
                onClick={() => {
                  setEncounterImgHidden(false);
                  setShowEncounterModal(true);
                }}
                className="win-btn px-3.5 py-2 text-xs sm:text-sm font-bold text-slate-800 inline-flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span>{lang === 'zh' ? '街头偶遇' : 'Street Encounter'}</span>
              </button>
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
                const done = state.actionsDoneToday.includes(act.id);
                const cost =
                  act.specialEffect === 'causeway_visit' && state.characterId === 'malaysian'
                    ? Math.round(act.costCash * 0.5)
                    : act.costCash;
                const energyNeeded = act.energyDelta < 0 ? Math.abs(act.energyDelta) : 0;
                const cantAfford =
                  state.cash < cost ||
                  state.timeRemaining < act.timeCost ||
                  state.stats.energy < energyNeeded;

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
      {showEncounterModal && hasEncounterHere && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3"
          onClick={() => {
            const isMandatoryTrap =
              !hasUncleHere && activeSpecialEncounter?.id === 'street_kopi_uncle_chess';
            if (!isMandatoryTrap) setShowEncounterModal(false);
          }}
        >
          <div
            className="w-full max-w-lg max-h-[92vh] overflow-y-auto win-panel shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {(() => {
              const encId = hasUncleHere
                ? 'ev_mystery_uncle_encounter'
                : activeSpecialEncounter!.id;
              const meta =
                encId === 'ev_mystery_uncle_encounter'
                  ? {
                      title:
                        lang === 'zh'
                          ? '街头偶遇 — 迷路的老安哥'
                          : 'Street Encounter — Lost Old Uncle',
                      img: '/events/ev_mystery_uncle_encounter.jpg',
                      fallbackEmoji: '👴',
                      desc:
                        lang === 'zh'
                          ? '一位穿着褪色白背心和橡胶人字拖、双手拎着沉重塑料袋的老人正眯着眼在路牌下四处张望，看起来一时分不清方向。'
                          : 'An elderly uncle in a faded white singlet and rubber flip-flops stands squinting at the street signboard with heavy plastic bags in both hands, looking a bit lost.',
                    }
                  : encId === 'street_lhl_granddaughter'
                  ? {
                      title:
                        lang === 'zh'
                          ? '街头偶遇 — 与孙女散步的李显龙'
                          : 'Street Encounter — Lee Hsien Loong & Granddaughter',
                      img: '/events/street_lhl_granddaughter.jpg',
                      fallbackEmoji: '👨‍👧',
                      desc:
                        lang === 'zh'
                          ? '微风和煦的树荫步道上，你竟认出迎面走来的正是李显龙——他正牵着小孙女的手悠闲散步，神情温和而放松。'
                          : 'Along the shaded walkway, you spot Senior Minister Lee Hsien Loong strolling hand-in-hand with his young granddaughter, smiling warmly in the afternoon breeze.',
                    }
                  : encId === 'street_lady_gaga_hawker'
                  ? {
                      title:
                        lang === 'zh'
                          ? '街头偶遇 — 熟食中心的 Lady Gaga'
                          : 'Street Encounter — Lady Gaga at the Hawker Centre',
                      img: '/events/street_lady_gaga_hawker.jpg',
                      fallbackEmoji: '🕶️',
                      desc:
                        lang === 'zh'
                          ? '热闹的熟食中心塑料桌旁，一位戴着超大黑墨镜的铂金发巨星正一脸认真地研究桌上的海南鸡饭——竟然真的是 Lady Gaga！'
                          : 'At a bustling hawker centre plastic table, a platinum-blonde pop icon in oversized sunglasses is intently studying a plate of Hainanese chicken rice—it is actually Lady Gaga!',
                    }
                  : encId === 'street_otter_crossing'
                  ? {
                      title:
                        lang === 'zh'
                          ? '街头偶遇 — 新加坡野水獭家族'
                          : 'Street Encounter — Wild Otter Family Crossing',
                      img: '/events/street_otter_crossing.jpg',
                      fallbackEmoji: '🦦',
                      desc:
                        lang === 'zh'
                          ? '一大家子本地野水獭排着队摇摇摆摆地横穿步道，几名路人纷纷放慢脚步举起手机。'
                          : 'A whole family of wild Singapore otters waddles single-file across the path while passersby pause in delight.',
                    }
                  : {
                      title:
                        lang === 'zh'
                          ? '街头偶遇 — 组屋楼下的象棋阿叔'
                          : 'Street Encounter — Void Deck Chess Uncles',
                      img: '/events/street_kopi_uncle_chess.jpg',
                      fallbackEmoji: '♟️',
                      desc:
                        lang === 'zh'
                          ? '组屋楼下石桌旁，两位阿叔正端着冰咖啡下象棋，其中一位抬头招呼你：“年轻人，要不要来杀一盘？”'
                          : 'At a stone table under the void deck, two uncles with kopi-O peng wave you over: "Eh young friend, come play one round lah!"',
                    };

              return (
                <>
                  <div className="win-titlebar px-5 py-3 flex items-center justify-between sticky top-0 z-10">
                    <div className="font-bold text-sm flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>{meta.title}</span>
                    </div>
                    {encId !== 'street_kopi_uncle_chess' && (
                      <button
                        type="button"
                        onClick={() => setShowEncounterModal(false)}
                        className="text-xs text-slate-300 hover:text-white cursor-pointer"
                      >
                        {t.closeBtn}
                      </button>
                    )}
                  </div>

                  <div className="p-5 space-y-4">
                    {!encounterImgHidden ? (
                      <div className="relative h-40 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900">
                        <img
                          src={meta.img}
                          alt={meta.title}
                          onError={() => setEncounterImgHidden(true)}
                          className="w-full h-full object-cover animate-marina-kenburns"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />
                      </div>
                    ) : (
                      <div className="h-32 rounded-2xl border border-amber-200 bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 flex flex-col items-center justify-center gap-1.5 select-none">
                        <span className="text-5xl">{meta.fallbackEmoji}</span>
                        <span className="text-[11px] font-semibold text-amber-800">
                          {currentLoc.name}
                        </span>
                      </div>
                    )}

                    <p className="text-sm text-slate-700 leading-relaxed win-panel-inset p-3.5">
                      {meta.desc}
                    </p>

                    <div className="space-y-2.5">
                      <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        {t.howRespond}
                      </div>

                      {hasUncleHere && (
                        <>
                          <button
                            type="button"
                            disabled={state.timeRemaining < 1 || state.stats.energy < 5}
                            onClick={() => {
                              setShowEncounterModal(false);
                              onHelpMysteryUncle();
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '主动上前帮忙拎袋子并指路'
                                : 'Offer help and carry his bags to the bus stop'}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {state.timeRemaining < 1 || state.stats.energy < 5
                                ? lang === 'zh'
                                  ? '需要 1 点行动力和至少 5 点精力'
                                  : 'Requires 1 AP and at least 5 Energy'
                                : lang === 'zh'
                                ? `-1 ${apUnit}，-4 ${t.energy}，+2 心情`
                                : `-1 ${apUnit}, -4 ${t.energy}, +2 Happiness`}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setShowEncounterModal(false);
                              onIgnoreMysteryUncle();
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '正忙着赶时间，实在抽不出空停下来'
                                : "I'm busy rushing for errands and can't stop right now"}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {lang === 'zh'
                                ? '不消耗行动力，继续忙自己的事'
                                : '0 AP cost, keep heading to your errands'}
                            </div>
                          </button>
                        </>
                      )}

                      {!hasUncleHere && encId === 'street_lhl_granddaughter' && (
                        <>
                          <button
                            type="button"
                            disabled={state.timeRemaining < 1 || state.stats.energy < 3}
                            onClick={() => {
                              setShowEncounterModal(false);
                              onResolveStreetEncounter('greet_wefie');
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '微笑上前礼貌问好，简单聊几句'
                                : 'Smile, greet him politely, and chat for a moment'}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {state.timeRemaining < 1 || state.stats.energy < 3
                                ? lang === 'zh'
                                  ? '需要 1 点行动力和至少 3 点精力'
                                  : 'Requires 1 AP and at least 3 Energy'
                                : lang === 'zh'
                                ? `-1 ${apUnit}，-2 ${t.energy}，+5 心情，+5 声望，-6 压力`
                                : `-1 ${apUnit}, -2 ${t.energy}, +5 Happiness, +5 Reputation, -6 Stress`}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setShowEncounterModal(false);
                              onResolveStreetEncounter('respectful_nod');
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '远远微笑点头致意，不打扰他和孙女散步'
                                : 'Give a respectful nod and let him enjoy quiet family time'}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {lang === 'zh'
                                ? '不消耗行动力，+2 心情，+2 声望，-3 压力'
                                : '0 AP cost, +2 Happiness, +2 Reputation, -3 Stress'}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setShowEncounterModal(false);
                              onResolveStreetEncounter('busy_errands');
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '正忙着赶时间，实在抽不出空停下来'
                                : "I'm busy rushing for errands and can't stop right now"}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {lang === 'zh'
                                ? '不消耗行动力，继续忙自己的事'
                                : '0 AP cost, keep heading to your errands'}
                            </div>
                          </button>
                        </>
                      )}

                      {!hasUncleHere && encId === 'street_lady_gaga_hawker' && (
                        <>
                          <button
                            type="button"
                            disabled={
                              state.timeRemaining < 1 ||
                              state.stats.energy < 3 ||
                              state.cash < 5
                            }
                            onClick={() => {
                              setShowEncounterModal(false);
                              onResolveStreetEncounter('treat_chicken_rice');
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '请她吃一盘海南鸡饭并顺便合个影'
                                : 'Treat her to a $5 plate of chicken rice & chat'}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {state.timeRemaining < 1 || state.stats.energy < 3 || state.cash < 5
                                ? lang === 'zh'
                                  ? '需要 1 点行动力、3 点精力和 $5 现金'
                                  : 'Requires 1 AP, 3 Energy, and $5 cash'
                                : lang === 'zh'
                                ? `-1 ${apUnit}，-$5，-2 ${t.energy}，+6 心情，+5 声望，-8 压力`
                                : `-1 ${apUnit}, -$5, -2 ${t.energy}, +6 Happiness, +5 Reputation, -8 Stress`}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setShowEncounterModal(false);
                              onResolveStreetEncounter('respectful_wave');
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '酷酷地微笑挥手，让她安心吃顿小贩美食'
                                : 'Give a cool wave and let her enjoy her hawker meal'}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {lang === 'zh'
                                ? '不消耗行动力，+2 心情，+2 声望，-4 压力'
                                : '0 AP cost, +2 Happiness, +2 Reputation, -4 Stress'}
                            </div>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setShowEncounterModal(false);
                              onResolveStreetEncounter('busy_errands');
                            }}
                            className="win-btn w-full p-3.5 text-left cursor-pointer block"
                          >
                            <div className="font-semibold text-sm text-slate-900">
                              {lang === 'zh'
                                ? '正忙着赶时间，实在抽不出空停下来'
                                : "I'm busy rushing for errands and can't stop right now"}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5">
                              {lang === 'zh'
                                ? '不消耗行动力，继续忙自己的事'
                                : '0 AP cost, keep heading to your errands'}
                            </div>
                          </button>
                        </>
                      )}

                      {!hasUncleHere &&
                        (encId === 'street_otter_crossing' ||
                          encId === 'street_kopi_uncle_chess') && (
                          <>
                            <button
                              type="button"
                              disabled={
                                encId === 'street_otter_crossing' && state.timeRemaining < 1
                              }
                              onClick={() => {
                                setShowEncounterModal(false);
                                onResolveStreetEncounter(
                                  encId === 'street_otter_crossing'
                                    ? 'watch_otters'
                                    : 'play_chess'
                                );
                              }}
                              className="win-btn w-full p-3.5 text-left cursor-pointer block"
                            >
                              <div className="font-semibold text-sm text-slate-900">
                                {encId === 'street_otter_crossing'
                                  ? lang === 'zh'
                                    ? '停下脚步看看可爱的水獭家族'
                                    : 'Pause to watch the otter family cross'
                                  : lang === 'zh'
                                  ? '坐下来陪阿叔们杀一盘象棋'
                                  : 'Sit down for a quick round of chess with the uncles'}
                              </div>
                              <div className="text-xs text-slate-500 mt-0.5">
                                {encId === 'street_otter_crossing'
                                  ? lang === 'zh'
                                    ? `-1 ${apUnit}，-1 ${t.energy}，+3 心情，-6 压力`
                                    : `-1 ${apUnit}, -1 ${t.energy}, +3 Happiness, -6 Stress`
                                  : lang === 'zh'
                                  ? `0 ${apUnit}`
                                  : `0 ${apUnit}`}
                              </div>
                            </button>

                            {encId === 'street_otter_crossing' && (
                              <button
                                type="button"
                                onClick={() => {
                                  setShowEncounterModal(false);
                                  onResolveStreetEncounter('busy_errands');
                                }}
                                className="win-btn w-full p-3.5 text-left cursor-pointer block"
                              >
                                <div className="font-semibold text-sm text-slate-900">
                                  {lang === 'zh'
                                    ? '正忙着赶时间，实在抽不出空停下来'
                                    : "I'm busy rushing for errands and can't stop right now"}
                                </div>
                                <div className="text-xs text-slate-500 mt-0.5">
                                  {lang === 'zh'
                                    ? '不消耗行动力，继续忙自己的事'
                                    : '0 AP cost, keep heading to your errands'}
                                </div>
                              </button>
                            )}
                          </>
                        )}
                    </div>
                  </div>
                </>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
