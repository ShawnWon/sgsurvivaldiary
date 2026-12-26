import React, { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { A11y, EffectCoverflow, Keyboard, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import { HOUSING_ORDER, ROOM_GEAR } from '../data/items';
import { LOCATIONS } from '../data/locations';
import { getDailyExpensesBreakdown } from '../engine/economyEngine';
import { getGearLocalized, getHousingLocalized, getLifestyleLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState, HousingTierId, MealTier, MobilePlanTier, TransportTier } from '../types/game';
import { Check, ChevronLeft, ChevronRight, Home, Send, ShoppingCart, Sliders, Smartphone, TrainFront, Utensils } from 'lucide-react';

interface HousingViewProps {
  lang: Language;
  state: GameState;
  onUpgradeHousing: (id: HousingTierId) => void;
  onBuyGear: (gearId: string) => void;
  onUpdateLifestyle: (patch: {
    meal?: MealTier;
    transport?: TransportTier;
    mobile?: MobilePlanTier;
    dailyRemittance?: number;
  }) => void;
  guideStep?: 0 | 1 | 2 | 3 | null;
  onChangeGuideStep?: (step: 0 | 1 | 2 | 3 | null) => void;
}

type HousingSubTab = 'lifestyle' | 'housing' | 'gear';

export const HousingView: React.FC<HousingViewProps> = ({
  lang,
  state,
  onUpgradeHousing,
  onBuyGear,
  onUpdateLifestyle,
  guideStep = null,
  onChangeGuideStep,
}) => {
  const [subTab, setSubTab] = useState<HousingSubTab>('lifestyle');
  const [missingLifestyleImgs, setMissingLifestyleImgs] = useState<Record<string, boolean>>({});
  const mealSwiperRef = useRef<SwiperInstance | null>(null);
  const commuteSwiperRef = useRef<SwiperInstance | null>(null);
  const mobileSwiperRef = useRef<SwiperInstance | null>(null);
  const housingSwiperRef = useRef<SwiperInstance | null>(null);
  const t = UI_STRINGS[lang];
  const expenses = getDailyExpensesBreakdown(state);
  const diff = DIFFICULTIES[state.difficulty];
  const currentLocRentMod = LOCATIONS[state.currentLocation]?.rentModifier ?? 1;
  const homeLocRentMod = LOCATIONS[state.homeLocation]?.rentModifier ?? 1;
  const life = getLifestyleLocalized(lang);
  const mealKeys = Object.keys(life.meal) as MealTier[];
  const transportKeys = Object.keys(life.transport) as TransportTier[];
  const mobileKeys = Object.keys(life.mobile) as MobilePlanTier[];
  const minRemittance = CHARACTERS[state.characterId]?.dailyRemittanceObligation ?? 0;

  useEffect(() => {
    if (guideStep === 0) setSubTab('lifestyle');
    else if (guideStep === 1) setSubTab('housing');
    else if (guideStep === 2) setSubTab('gear');
  }, [guideStep]);

  const guideMessages: Record<0 | 1 | 2, string> = {
    0:
      lang === 'zh'
        ? '在这里调整每日餐饮、通勤方式与话费/汇款预算，平衡开销与状态。'
        : 'Adjust your daily meals, commute mode, and mobile/remittance budget here.',
    1:
      lang === 'zh'
        ? '查看或切换住宿档次：更便宜的房源能省下大量每日房租，升级房源则提升精力恢复与储物格。'
        : 'Review or switch your housing tier—cheaper rooms save daily rent, while upgrades boost recovery & storage.',
    2:
      lang === 'zh'
        ? '添置风扇、电饭煲、储物架等房间装备，长期省钱并改善每晚睡眠恢复。'
        : 'Buy room gear like fans, rice cookers, or racks for extra storage and better nightly recovery.',
  };

  return (
    <div className="win-panel overflow-hidden">
      {/* Header + Tabs */}
      <div className="px-3 pt-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSubTab('lifestyle')}
            className={`relative px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'lifestyle'
                ? 'bg-white text-rose-600 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            } ${guideStep === 0 ? 'guide-target-flash' : ''}`}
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
            <Sliders className="w-4 h-4" />
            <span>{t.tabLifestyle}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('housing')}
            className={`relative px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'housing'
                ? 'bg-white text-teal-700 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            } ${guideStep === 1 ? 'guide-target-flash' : ''}`}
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
            <Home className="w-4 h-4" />
            <span>{t.tabAccommodation}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('gear')}
            className={`relative px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'gear'
                ? 'bg-white text-rose-600 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            } ${guideStep === 2 ? 'guide-target-flash' : ''}`}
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
            <ShoppingCart className="w-4 h-4" />
            <span>{t.tabRoomGear}</span>
            <span className="font-mono-num text-[11px] px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700">
              {state.ownedGearIds.length}/{ROOM_GEAR.length}
            </span>
          </button>
        </div>

        <span className="font-mono-num text-xs font-semibold bg-slate-900 text-white px-3 py-1 rounded-full mb-2 sm:mb-1.5">
          {t.estNightlyBill} ${expenses.total}
          {t.perDay}
        </span>
      </div>

      {/* Inline Speech-Bubble Guide Banner (never overflows any screen width) */}
      {(guideStep === 0 || guideStep === 1 || guideStep === 2) && onChangeGuideStep && (
        <div className="px-4 pt-3">
          <div className="rounded-2xl bg-slate-900 text-white border-2 border-amber-400 shadow-lg px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 animate-toast-pop">
            <div className="space-y-0.5 min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300">
                {lang === 'zh' ? `新手引导 (${guideStep + 1}/4)` : `Quick Guide (${guideStep + 1}/4)`}
              </div>
              <p className="text-xs leading-relaxed text-slate-100">{guideMessages[guideStep]}</p>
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
                onClick={() => onChangeGuideStep((guideStep + 1) as 1 | 2 | 3)}
                className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-xs font-bold cursor-pointer"
              >
                {lang === 'zh' ? '下一步 →' : 'Next →'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 1: Daily Lifestyle */}
      {subTab === 'lifestyle' && (
        <div className="p-4 space-y-4">
          {/* Live Nightly Bill Breakdown */}
          <div className="rounded-xl bg-slate-50 border border-slate-200 px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
              {lang === 'zh' ? '每日固定开销构成' : 'Nightly Bill Breakdown'}
            </span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-num text-slate-600">
              <span>
                🏠 {lang === 'zh' ? '房租' : 'Rent'}{' '}
                <strong className="text-slate-900">${expenses.rent}</strong>
              </span>
              <span>
                🍜 {lang === 'zh' ? '餐饮' : 'Meals'}{' '}
                <strong className="text-slate-900">${expenses.food}</strong>
              </span>
              <span>
                🚇 {lang === 'zh' ? '通勤' : 'Commute'}{' '}
                <strong className="text-slate-900">${expenses.transport}</strong>
              </span>
              <span>
                📱 {lang === 'zh' ? '杂费' : 'Bills'}{' '}
                <strong className="text-slate-900">${expenses.bills}</strong>
              </span>
              {expenses.remittance > 0 && (
                <span>
                  💸 {lang === 'zh' ? '汇款' : 'Remit'}{' '}
                  <strong className="text-teal-700">${expenses.remittance}</strong>
                </span>
              )}
            </div>
          </div>

          {/* Section 1: Daily Meals (Coverflow Swiper) */}
          <div className="win-panel-inset p-3.5 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                <Utensils className="w-3.5 h-3.5 text-rose-500" />
                <span>{t.dailyMeals}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono-num text-slate-500">
                  {lang === 'zh' ? `当前：$${expenses.food}/天` : `Active: $${expenses.food}/day`}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label={lang === 'zh' ? '上一餐标' : 'Previous meal option'}
                    onClick={() => mealSwiperRef.current?.slidePrev()}
                    className="win-btn p-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label={lang === 'zh' ? '下一餐标' : 'Next meal option'}
                    onClick={() => mealSwiperRef.current?.slideNext()}
                    className="win-btn p-1 cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>

            <Swiper
              className="story-swiper"
              modules={[EffectCoverflow, Navigation, Pagination, Keyboard, A11y]}
              effect="coverflow"
              coverflowEffect={{
                rotate: 20,
                stretch: 0,
                depth: 100,
                modifier: 1,
                slideShadows: false,
              }}
              onSwiper={(swiper) => {
                mealSwiperRef.current = swiper;
              }}
              initialSlide={Math.max(0, mealKeys.indexOf(state.lifestyle.meal))}
              centeredSlides
              slideToClickedSlide
              grabCursor
              keyboard={{ enabled: true }}
              pagination={{ clickable: true }}
              slidesPerView="auto"
              spaceBetween={14}
            >
              {mealKeys.map((mKey) => {
                const m = life.meal[mKey];
                const active = state.lifestyle.meal === mKey;
                const imgMissing = Boolean(missingLifestyleImgs[mKey]);
                return (
                  <SwiperSlide key={mKey} className="!w-[250px] sm:!w-[290px] !h-auto flex">
                    <button
                      type="button"
                      onClick={() => onUpdateLifestyle({ meal: mKey })}
                      className={`w-full h-full text-left rounded-xl border overflow-hidden cursor-pointer transition flex flex-col justify-between ${
                        active
                          ? 'bg-rose-50/70 border-rose-500 ring-2 ring-rose-500/20 shadow-sm'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                      }`}
                    >
                      <div>
                        <div className="relative aspect-[16/9] w-full bg-slate-200 overflow-hidden border-b border-slate-200/70">
                          {!imgMissing ? (
                            <img
                              src={`/lifestyle/${mKey}.jpg`}
                              alt={m.label}
                              onError={() =>
                                setMissingLifestyleImgs((prev) => ({ ...prev, [mKey]: true }))
                              }
                              className="w-full h-full object-cover object-center"
                            />
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-amber-50 to-rose-100 flex items-center justify-center">
                              <Utensils className="w-7 h-7 text-rose-400" />
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                          {active && (
                            <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white shadow-xs flex items-center gap-1">
                              <Check className="w-3 h-3" /> {lang === 'zh' ? '已选' : 'Active'}
                            </span>
                          )}
                          <span className="absolute bottom-2 right-2 font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-950/80 text-white backdrop-blur-xs">
                            ${m.dailyCost}
                            {t.perDay}
                          </span>
                        </div>

                        <div className="p-3 pb-2">
                          <div className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                            {m.label}
                          </div>
                          <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                            {m.description}
                          </p>
                        </div>
                      </div>

                      <div className="px-3 pb-3 pt-1 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                        {m.healthDelta > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                            +{m.healthDelta} {t.health}
                          </span>
                        )}
                        {m.happinessDelta > 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                            +{m.happinessDelta} {t.happyShort}
                          </span>
                        )}
                        {m.healthDelta === 0 && m.happinessDelta === 0 && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                            {lang === 'zh' ? '经济实惠' : 'Budget baseline'}
                          </span>
                        )}
                      </div>
                    </button>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>

          {/* Section 2: Commute Mode & Mobile Plan (Balanced 2 + 2 Coverflow Swipers) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Commute Mode */}
            <div className="win-panel-inset p-3.5 space-y-2 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <TrainFront className="w-3.5 h-3.5 text-teal-600" />
                  <span>{t.commuteMode}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono-num text-slate-500">
                    {lang === 'zh'
                      ? `基础费：$${expenses.transport}/天`
                      : `Base: $${expenses.transport}/day`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={lang === 'zh' ? '上一通勤方式' : 'Previous commute mode'}
                      onClick={() => commuteSwiperRef.current?.slidePrev()}
                      className="win-btn p-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={lang === 'zh' ? '下一通勤方式' : 'Next commute mode'}
                      onClick={() => commuteSwiperRef.current?.slideNext()}
                      className="win-btn p-1 cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <Swiper
                className="story-swiper"
                modules={[EffectCoverflow, Navigation, Pagination, Keyboard, A11y]}
                effect="coverflow"
                coverflowEffect={{
                  rotate: 18,
                  stretch: 0,
                  depth: 90,
                  modifier: 1,
                  slideShadows: false,
                }}
                onSwiper={(swiper) => {
                  commuteSwiperRef.current = swiper;
                }}
                initialSlide={Math.max(0, transportKeys.indexOf(state.lifestyle.transport))}
                centeredSlides
                slideToClickedSlide
                grabCursor
                keyboard={{ enabled: true }}
                pagination={{ clickable: true }}
                slidesPerView="auto"
                spaceBetween={14}
              >
                {transportKeys.map((tKey) => {
                  const tr = life.transport[tKey];
                  const active = state.lifestyle.transport === tKey;
                  const imgMissing = Boolean(missingLifestyleImgs[tKey]);
                  return (
                    <SwiperSlide key={tKey} className="!w-[235px] sm:!w-[260px] !h-auto flex">
                      <button
                        type="button"
                        onClick={() => onUpdateLifestyle({ transport: tKey })}
                        className={`w-full h-full text-left rounded-xl border overflow-hidden cursor-pointer transition flex flex-col justify-between ${
                          active
                            ? 'bg-rose-50/70 border-rose-500 ring-2 ring-rose-500/20 shadow-sm'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div>
                          <div className="relative aspect-[16/9] w-full bg-slate-200 overflow-hidden border-b border-slate-200/70">
                            {!imgMissing ? (
                              <img
                                src={`/lifestyle/${tKey}.jpg`}
                                alt={tr.label}
                                onError={() =>
                                  setMissingLifestyleImgs((prev) => ({ ...prev, [tKey]: true }))
                                }
                                className="w-full h-full object-cover object-center"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-teal-50 to-sky-100 flex items-center justify-center">
                                <TrainFront className="w-7 h-7 text-teal-500" />
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                            {active && (
                              <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white shadow-xs flex items-center gap-1">
                                <Check className="w-3 h-3" /> {lang === 'zh' ? '已选' : 'Active'}
                              </span>
                            )}
                            <span className="absolute bottom-2 right-2 font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-950/80 text-white backdrop-blur-xs">
                              ${tr.tripCost}
                              {t.perTrip}
                            </span>
                          </div>

                          <div className="p-3 pb-2">
                            <div className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                              {tr.label}
                            </div>
                            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                              {tr.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-3 pb-3 pt-1 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 font-mono-num">
                            ${tr.dailyBaseCost}
                            {t.perDay} {lang === 'zh' ? '基础' : 'base'}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full ${
                              tr.stressDelta < 0
                                ? 'bg-emerald-100 text-emerald-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {tr.stressDelta > 0 ? `+${tr.stressDelta}` : tr.stressDelta}{' '}
                            {t.stressShort}
                            {t.perTrip}
                          </span>
                        </div>
                      </button>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>

            {/* Mobile Plan */}
            <div className="win-panel-inset p-3.5 space-y-2 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <div className="font-bold text-xs uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-indigo-600" />
                  <span>{lang === 'zh' ? '手机通讯套餐' : 'Mobile & Data Plan'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono-num text-slate-500">
                    {lang === 'zh'
                      ? `水电通讯：$${expenses.bills}/天`
                      : `Bills: $${expenses.bills}/day`}
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      aria-label={lang === 'zh' ? '上一通讯套餐' : 'Previous mobile plan'}
                      onClick={() => mobileSwiperRef.current?.slidePrev()}
                      className="win-btn p-1 cursor-pointer"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      aria-label={lang === 'zh' ? '下一通讯套餐' : 'Next mobile plan'}
                      onClick={() => mobileSwiperRef.current?.slideNext()}
                      className="win-btn p-1 cursor-pointer"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>

              <Swiper
                className="story-swiper"
                modules={[EffectCoverflow, Navigation, Pagination, Keyboard, A11y]}
                effect="coverflow"
                coverflowEffect={{
                  rotate: 18,
                  stretch: 0,
                  depth: 90,
                  modifier: 1,
                  slideShadows: false,
                }}
                onSwiper={(swiper) => {
                  mobileSwiperRef.current = swiper;
                }}
                initialSlide={Math.max(0, mobileKeys.indexOf(state.lifestyle.mobile))}
                centeredSlides
                slideToClickedSlide
                grabCursor
                keyboard={{ enabled: true }}
                pagination={{ clickable: true }}
                slidesPerView="auto"
                spaceBetween={14}
              >
                {mobileKeys.map((pKey) => {
                  const p = life.mobile[pKey];
                  const active = state.lifestyle.mobile === pKey;
                  const imgMissing = Boolean(missingLifestyleImgs[pKey]);
                  return (
                    <SwiperSlide key={pKey} className="!w-[235px] sm:!w-[260px] !h-auto flex">
                      <button
                        type="button"
                        onClick={() => onUpdateLifestyle({ mobile: pKey })}
                        className={`w-full h-full text-left rounded-xl border overflow-hidden cursor-pointer transition flex flex-col justify-between ${
                          active
                            ? 'bg-rose-50/70 border-rose-500 ring-2 ring-rose-500/20 shadow-sm'
                            : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-xs'
                        }`}
                      >
                        <div>
                          <div className="relative aspect-[16/9] w-full bg-slate-200 overflow-hidden border-b border-slate-200/70">
                            {!imgMissing ? (
                              <img
                                src={`/lifestyle/${pKey}.jpg`}
                                alt={p.label}
                                onError={() =>
                                  setMissingLifestyleImgs((prev) => ({ ...prev, [pKey]: true }))
                                }
                                className="w-full h-full object-cover object-center"
                              />
                            ) : (
                              <div className="w-full h-full bg-gradient-to-br from-slate-100 via-indigo-50 to-slate-200 flex flex-col items-center justify-center gap-1">
                                <Smartphone className="w-7 h-7 text-indigo-500" />
                                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700/80">
                                  4G SIM-Only
                                </span>
                              </div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent pointer-events-none" />
                            {active && (
                              <span className="absolute top-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded-full bg-rose-600 text-white shadow-xs flex items-center gap-1">
                                <Check className="w-3 h-3" /> {lang === 'zh' ? '已选' : 'Active'}
                              </span>
                            )}
                            <span className="absolute bottom-2 right-2 font-mono-num text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-950/80 text-white backdrop-blur-xs">
                              ${p.dailyCost}
                              {t.perDay}
                            </span>
                          </div>

                          <div className="p-3 pb-2">
                            <div className="font-bold text-xs sm:text-sm text-slate-900 leading-snug">
                              {p.label}
                            </div>
                            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">
                              {p.description}
                            </p>
                          </div>
                        </div>

                        <div className="px-3 pb-3 pt-1 flex flex-wrap gap-1.5 text-[10px] font-semibold">
                          {p.happinessDelta > 0 ? (
                            <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800">
                              +{p.happinessDelta} {t.happyShort}
                              {t.perDay}
                            </span>
                          ) : (
                            <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                              {lang === 'zh' ? '省钱实用' : 'Budget essentials'}
                            </span>
                          )}
                        </div>
                      </button>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>

          {/* Section 3: Daily Family Remittance (Dedicated Horizontal Bar) */}
          <div className="win-panel-inset p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5 min-w-0">
              <div className="font-bold text-xs uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <Send className="w-3.5 h-3.5 text-teal-600" />
                <span>{t.dailyFamilyRemittance}</span>
                <span className="font-mono-num text-sm font-extrabold text-teal-700 ml-1">
                  ${state.lifestyle.dailyRemittance}
                  {t.perDay}
                </span>
              </div>
              {minRemittance > 0 ? (
                <div className="text-[11px] text-amber-700 font-medium">
                  {lang === 'zh'
                    ? `最低需每日汇款 $${minRemittance} 补贴家用，若现金不足未能汇出将增加压力并降低心情。`
                    : `Minimum $${minRemittance}/day required for family support; missing it increases Stress and lowers Happiness.`}
                </div>
              ) : (
                <div className="text-[11px] text-slate-500">
                  {lang === 'zh'
                    ? '可自由设置每日汇回老家的金额（0–80 新元/天）。'
                    : 'Optionally remit money home each night ($0–$80/day).'}
                </div>
              )}
            </div>

            <div className="flex flex-col sm:items-end gap-2 sm:w-72 shrink-0">
              <input
                type="range"
                min={minRemittance}
                max={80}
                step={5}
                value={Math.max(minRemittance, state.lifestyle.dailyRemittance)}
                onChange={(e) => onUpdateLifestyle({ dailyRemittance: Number(e.target.value) })}
                className="w-full accent-rose-600 cursor-pointer"
              />
              <div className="flex items-center gap-1.5 flex-wrap">
                {Array.from(new Set([minRemittance, 20, 40, 60].filter((v) => v >= minRemittance))).map(
                  (preset) => {
                    const isPresetActive = state.lifestyle.dailyRemittance === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onUpdateLifestyle({ dailyRemittance: preset })}
                        className={`px-2 py-0.5 rounded-lg text-[11px] font-mono-num font-bold border cursor-pointer transition ${
                          isPresetActive
                            ? 'bg-teal-600 text-white border-teal-600'
                            : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        {preset === minRemittance && minRemittance > 0
                          ? lang === 'zh'
                            ? `最低 $${preset}`
                            : `Min $${preset}`
                          : `$${preset}`}
                      </button>
                    );
                  }
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Housing Progression */}
      {subTab === 'housing' && (
        <div>
          <div className="px-4 py-2.5 bg-teal-50/60 border-b border-slate-100 flex items-center justify-between gap-2">
            <span className="text-xs text-teal-900 font-medium">{t.upgradeNote}</span>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label={lang === 'zh' ? '上一个房源' : 'Previous housing tier'}
                onClick={() => housingSwiperRef.current?.slidePrev()}
                className="win-btn p-1.5 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label={lang === 'zh' ? '下一个房源' : 'Next housing tier'}
                onClick={() => housingSwiperRef.current?.slideNext()}
                className="win-btn p-1.5 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="p-4">
            <Swiper
              className="story-swiper"
              modules={[EffectCoverflow, Navigation, Pagination, Keyboard, A11y]}
              effect="coverflow"
              coverflowEffect={{
                rotate: 22,
                stretch: 0,
                depth: 120,
                modifier: 1,
                slideShadows: false,
              }}
              onSwiper={(swiper) => {
                housingSwiperRef.current = swiper;
              }}
              initialSlide={Math.max(0, HOUSING_ORDER.indexOf(state.housingId))}
              centeredSlides
              slideToClickedSlide
              grabCursor
              keyboard={{ enabled: true }}
              pagination={{ clickable: true }}
              slidesPerView="auto"
              spaceBetween={16}
            >
              {HOUSING_ORDER.map((hId) => {
                const tier = getHousingLocalized(hId, lang);
                const isCurrent = state.housingId === hId;
                const currentIdx = HOUSING_ORDER.indexOf(state.housingId);
                const targetIdx = HOUSING_ORDER.indexOf(hId);
                const isUpgrade = targetIdx > currentIdx;
                const deposit = isUpgrade ? tier.depositCost : 0;
                const isRestricted = Boolean(
                  tier.allowedCharacters && !tier.allowedCharacters.includes(state.characterId)
                );
                const rentMod = isCurrent ? homeLocRentMod : currentLocRentMod;
                const effectiveRent = Math.round(
                  tier.dailyRent * (0.7 + 0.3 * rentMod) * diff.expenseMultiplier
                );

                return (
                  <SwiperSlide key={hId} className="!w-[280px] sm:!w-[330px] !h-auto flex">
                    <div
                      className={`w-full h-full rounded-2xl border overflow-hidden flex flex-col justify-between shadow-xs transition ${
                        isCurrent
                          ? 'bg-emerald-50/70 border-emerald-500 ring-2 ring-emerald-500/25'
                          : isRestricted
                          ? 'bg-slate-50 border-slate-200 opacity-75'
                          : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-md'
                      }`}
                    >
                      <div>
                        <div className="relative aspect-[16/9] w-full bg-slate-200 overflow-hidden border-b border-slate-200/80">
                          <img
                            src={`/housing/${hId}.jpg`}
                            alt={tier.name}
                            onError={(e) => {
                              const parent = e.currentTarget.parentElement;
                              if (parent) parent.style.display = 'none';
                            }}
                            className="w-full h-full object-cover object-center"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent pointer-events-none" />
                          {isCurrent && (
                            <span className="absolute top-2.5 left-2.5 text-[10px] font-bold uppercase tracking-wide px-2.5 py-0.5 rounded-full bg-emerald-600 text-white shadow-sm flex items-center gap-1">
                              <Check className="w-3 h-3" /> {t.currentHome}
                            </span>
                          )}
                          <span className="absolute bottom-2.5 right-2.5 font-mono-num text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-950/80 text-white backdrop-blur-xs shadow-sm">
                            ${effectiveRent}
                            {t.perDay}
                          </span>
                        </div>

                        <div className="p-4 pb-2">
                          <div className="font-bold text-sm sm:text-base text-slate-900 leading-snug">
                            {tier.name}
                          </div>
                          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                            {tier.description}
                          </p>
                          <ul className="mt-2.5 space-y-1 text-xs text-slate-700 list-disc pl-4">
                            {tier.perks.map((perk) => (
                              <li key={perk}>{perk}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="p-4 pt-2">
                        {isCurrent ? (
                          <div className="text-xs font-bold text-emerald-700 flex items-center gap-1 pt-2.5 border-t border-emerald-200">
                            <Check className="w-4 h-4" /> {t.currentHome}
                          </div>
                        ) : isRestricted ? (
                          <div className="text-[11px] font-semibold text-slate-500 pt-2.5 border-t border-slate-200">
                            {lang === 'zh'
                              ? '仅限马来西亚籍与新加坡公民'
                              : 'Malaysian & Singaporean only'}
                          </div>
                        ) : (
                          <button
                            type="button"
                            disabled={state.cash < deposit}
                            onClick={() => onUpgradeHousing(hId)}
                            className="win-btn w-full py-2 text-xs font-semibold cursor-pointer mt-1"
                          >
                            {isUpgrade ? `${t.upgradeDeposit} ($${deposit})` : t.downsizeFree}
                          </button>
                        )}
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        </div>
      )}

      {/* Tab 3: Room Gear Shop */}
      {subTab === 'gear' && (
        <div>
          <div className="px-4 py-2.5 bg-slate-50/70 border-b border-slate-100 text-xs text-slate-600 font-medium">
            {t.gearShopTitle}
          </div>
          <div className="p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ROOM_GEAR.map((rawGear) => {
              const gear = getGearLocalized(rawGear.id, lang)!;
              const owned = state.ownedGearIds.includes(gear.id);
              return (
                <div
                  key={gear.id}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-2.5 ${
                    owned
                      ? 'bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500/30'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <div className="font-bold text-sm text-slate-900">
                        {gear.icon} {gear.name}
                      </div>
                      <span className="font-mono-num text-xs font-bold text-slate-800">
                        ${gear.price}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{gear.description}</p>
                  </div>
                  {owned ? (
                    <div className="text-xs font-bold text-emerald-700">✓ {t.installedInRoom}</div>
                  ) : (
                    <button
                      type="button"
                      disabled={state.cash < gear.price}
                      onClick={() => onBuyGear(gear.id)}
                      className="win-btn w-full py-2 text-xs font-semibold cursor-pointer"
                    >
                      {t.buyFor} ${gear.price}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
