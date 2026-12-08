import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, Keyboard, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { NPCS } from '../data/npcs';
import { calculateSocialNetworkScore } from '../engine/characterEngine';
import { getLocationLocalized, getNpcLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState, LocationId } from '../types/game';
import {
  ChevronLeft,
  ChevronRight,
  Coffee,
  Gift,
  MapPin,
  MessageCircle,
  Users,
} from 'lucide-react';

interface SocialViewProps {
  lang: Language;
  state: GameState;
  onMeetNpc: (npcId: string, treatCoffee: boolean) => string | null;
  onAskFavor: (npcId: string) => void;
  onTravelTo: (locId: LocationId) => void;
}

export const SocialView: React.FC<SocialViewProps> = ({
  lang,
  state,
  onMeetNpc,
  onAskFavor,
  onTravelTo,
}) => {
  const [lastQuote, setLastQuote] = useState<{ name: string; quote: string } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const targetNpcIdRef = useRef<string | null>(null);

  const t = UI_STRINGS[lang];
  const socialScore = calculateSocialNetworkScore(state);

  // Show only unlocked contacts (hidden NPCs appear once discovered), placing current-location contacts first
  const visibleNpcs = NPCS.filter(
    (n) => !n.hiddenUntilUnlocked || Boolean(state.npcs[n.id]?.unlocked)
  );
  const orderedNpcs = [...visibleNpcs].sort((a, b) => {
    const aHere = a.homeLocation === state.currentLocation ? 1 : 0;
    const bHere = b.homeLocation === state.currentLocation ? 1 : 0;
    return bHere - aHere;
  });

  useEffect(() => {
    const targetId = targetNpcIdRef.current;
    const targetIdx = targetId ? orderedNpcs.findIndex((n) => n.id === targetId) : 0;
    const nextIdx = targetIdx >= 0 ? targetIdx : 0;
    swiperRef.current?.slideTo(nextIdx, 250);
    setActiveIndex(nextIdx);
    targetNpcIdRef.current = null;
  }, [state.currentLocation]);

  return (
    <div className="space-y-4">
      <div className="win-panel overflow-hidden">
        <div className="win-titlebar px-4 py-2.5 flex items-center justify-between">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <Users className="w-4 h-4 text-rose-400" />
            <span>{t.contactsTitle}</span>
          </div>
          <span className="font-mono-num text-xs bg-white/15 px-2.5 py-0.5 rounded-full">
            {t.socialScoreLabel} {socialScore}/100
          </span>
        </div>

        <div className="p-4 space-y-3">
          {lastQuote && (
            <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-3.5 text-sm">
              <div className="font-bold text-amber-900">
                {lastQuote.name} {t.saysLabel}
              </div>
              <div className="italic text-slate-700 mt-0.5">{lastQuote.quote}</div>
            </div>
          )}

          {/* Carousel Controls */}
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500">
              {lang === 'zh'
                ? '左右滑动浏览不同人物卡片与好感度'
                : 'Swipe or use arrows to browse contacts'}
            </span>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-mono-num text-slate-500 mr-1">
                {activeIndex + 1}/{orderedNpcs.length}
              </span>
              <button
                type="button"
                aria-label="Previous contact"
                onClick={() => swiperRef.current?.slidePrev()}
                className="win-btn p-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next contact"
                onClick={() => swiperRef.current?.slideNext()}
                className="win-btn p-1.5 cursor-pointer"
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
            onSlideChange={(swiper) => setActiveIndex(swiper.activeIndex)}
            grabCursor
            keyboard={{ enabled: true }}
            pagination={{ clickable: true }}
            spaceBetween={14}
            slidesPerView={1.12}
            breakpoints={{
              640: { slidesPerView: 2.1 },
              1024: { slidesPerView: 3 },
            }}
          >
            {orderedNpcs.map((rawNpc) => {
              const npc = getNpcLocalized(rawNpc.id, lang)!;
              const relState = state.npcs[npc.id];
              const rel = relState?.relationship ?? 0;
              const isHere = state.currentLocation === npc.homeLocation;
              const metToday = relState?.lastMetDay === state.day;
              const daysSinceFavor = relState?.lastFavorDay ? state.day - relState.lastFavorDay : 99;
              const favorReady = rel >= npc.favorThreshold && daysSinceFavor >= npc.favorCooldownDays;
              const homeLocName = getLocationLocalized(npc.homeLocation, lang).name;

              return (
                <SwiperSlide key={npc.id} className="!h-auto flex">
                  <div
                    className={`w-full p-4 rounded-2xl border flex flex-col justify-between gap-3 ${
                      isHere
                        ? 'bg-white border-teal-500 ring-2 ring-teal-500/15 shadow-md'
                        : 'bg-slate-50 border-slate-200'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <span className="text-3xl">{npc.avatarEmoji}</span>
                          <div>
                            <div className="font-bold text-sm text-slate-900">{npc.name}</div>
                            <div className="text-[11px] font-medium text-slate-500">{npc.role}</div>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded-full flex items-center gap-1 shrink-0 ${
                            isHere ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                          }`}
                        >
                          <MapPin className="w-3 h-3" />
                          {homeLocName}
                        </span>
                      </div>

                      <p className="text-xs text-slate-700">{npc.personality}</p>
                      <p className="text-[11px] text-slate-500 italic">{npc.background}</p>

                      <div>
                        <div className="flex justify-between text-[11px] font-mono-num font-bold mb-1 text-slate-700">
                          <span>{t.relationshipLabel}</span>
                          <span>{rel}/100</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              rel >= npc.favorThreshold ? 'bg-emerald-500' : 'bg-sky-500'
                            }`}
                            style={{ width: `${Math.max(0, rel)}%` }}
                          />
                        </div>
                      </div>

                      <div className="text-[11px] bg-white border border-slate-200 rounded-xl p-2.5 text-slate-600">
                        <span className="font-bold text-teal-700">
                          {t.favorPrefix} ({npc.favorThreshold}+ {t.relShort}):{' '}
                        </span>
                        {npc.favorDescription}
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 space-y-2">
                      {isHere ? (
                        <div className="flex flex-wrap gap-1.5">
                          <button
                            type="button"
                            disabled={metToday}
                            onClick={() => {
                              const q = onMeetNpc(npc.id, false);
                              if (q) setLastQuote({ name: npc.name, quote: q });
                            }}
                            className={`win-btn flex-1 px-2.5 py-2 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer ${
                              !metToday && state.timeRemaining < 1 ? 'opacity-60' : ''
                            }`}
                          >
                            <MessageCircle className="w-3.5 h-3.5" />
                            {metToday ? t.metToday : t.chatBtn}
                          </button>
                          <button
                            type="button"
                            disabled={metToday}
                            onClick={() => {
                              const q = onMeetNpc(npc.id, true);
                              if (q) setLastQuote({ name: npc.name, quote: q });
                            }}
                            className={`win-btn flex-1 px-2.5 py-2 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer ${
                              !metToday && (state.timeRemaining < 1 || state.cash < 6) ? 'opacity-60' : ''
                            }`}
                          >
                            <Coffee className="w-3.5 h-3.5" />
                            {t.kopiBtn}
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            targetNpcIdRef.current = npc.id;
                            onTravelTo(npc.homeLocation);
                          }}
                          className="win-btn w-full px-2.5 py-2 text-[11px] font-semibold cursor-pointer"
                        >
                          {t.goToMeet} ({homeLocName})
                        </button>
                      )}

                      <button
                        type="button"
                        disabled={!favorReady}
                        onClick={() => onAskFavor(npc.id)}
                        className={`w-full px-2.5 py-2 text-[11px] font-semibold flex items-center justify-center gap-1 cursor-pointer ${
                          favorReady ? 'win-btn-primary' : 'win-btn'
                        }`}
                      >
                        <Gift className="w-3.5 h-3.5" />
                        {rel < npc.favorThreshold
                          ? `${t.unlockAt} ${npc.favorThreshold}`
                          : daysSinceFavor < npc.favorCooldownDays
                          ? `${t.cooldownPrefix} (${npc.favorCooldownDays - daysSinceFavor}d)`
                          : npc.favorTitle}
                      </button>
                    </div>
                  </div>
                </SwiperSlide>
              );
            })}
          </Swiper>
        </div>
      </div>
    </div>
  );
};
