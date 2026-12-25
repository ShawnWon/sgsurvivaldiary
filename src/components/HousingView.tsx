import React, { useEffect, useState } from 'react';
import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import { HOUSING_ORDER, ROOM_GEAR } from '../data/items';
import { LOCATIONS } from '../data/locations';
import { getDailyExpensesBreakdown } from '../engine/economyEngine';
import { getGearLocalized, getHousingLocalized, getLifestyleLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState, HousingTierId, MealTier, MobilePlanTier, TransportTier } from '../types/game';
import { Check, Home, ShoppingCart, Sliders } from 'lucide-react';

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
  const t = UI_STRINGS[lang];
  const expenses = getDailyExpensesBreakdown(state);
  const diff = DIFFICULTIES[state.difficulty];
  const currentLocRentMod = LOCATIONS[state.currentLocation]?.rentModifier ?? 1;
  const homeLocRentMod = LOCATIONS[state.homeLocation]?.rentModifier ?? 1;
  const life = getLifestyleLocalized(lang);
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
        <div className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Meals */}
          <div className="win-panel-inset p-3.5 space-y-2">
            <div className="font-bold text-xs uppercase tracking-wider text-slate-500">
              {t.dailyMeals}
            </div>
            {(Object.keys(life.meal) as MealTier[]).map((mKey) => {
              const m = life.meal[mKey];
              const active = state.lifestyle.meal === mKey;
              return (
                <button
                  key={mKey}
                  type="button"
                  onClick={() => onUpdateLifestyle({ meal: mKey })}
                  className={`w-full text-left p-2.5 rounded-xl border text-xs cursor-pointer transition flex items-start gap-2.5 ${
                    active
                      ? 'bg-rose-50/80 border-rose-500 ring-1 ring-rose-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-16 sm:w-20 aspect-[16/9] shrink-0 rounded-lg bg-slate-200 overflow-hidden border border-slate-200/80">
                    <img
                      src={`/lifestyle/${mKey}.jpg`}
                      alt={m.label}
                      onError={(e) => {
                        const parent = e.currentTarget.parentElement;
                        if (parent) parent.style.display = 'none';
                      }}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-1 font-bold text-slate-900">
                      <span className="truncate">{m.label}</span>
                      <span className="font-mono-num shrink-0">
                        ${m.dailyCost}
                        {t.perDay}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{m.description}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Transport */}
          <div className="win-panel-inset p-3.5 space-y-2">
            <div className="font-bold text-xs uppercase tracking-wider text-slate-500">
              {t.commuteMode}
            </div>
            {(Object.keys(life.transport) as TransportTier[]).map((tKey) => {
              const tr = life.transport[tKey];
              const active = state.lifestyle.transport === tKey;
              return (
                <button
                  key={tKey}
                  type="button"
                  onClick={() => onUpdateLifestyle({ transport: tKey })}
                  className={`w-full text-left p-2.5 rounded-xl border text-xs cursor-pointer transition flex items-start gap-2.5 ${
                    active
                      ? 'bg-rose-50/80 border-rose-500 ring-1 ring-rose-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-16 sm:w-20 aspect-[16/9] shrink-0 rounded-lg bg-slate-200 overflow-hidden border border-slate-200/80">
                    <img
                      src={`/lifestyle/${tKey}.jpg`}
                      alt={tr.label}
                      onError={(e) => {
                        const parent = e.currentTarget.parentElement;
                        if (parent) parent.style.display = 'none';
                      }}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-1 font-bold text-slate-900">
                      <span className="truncate">{tr.label}</span>
                      <span className="font-mono-num shrink-0">
                        ${tr.tripCost}
                        {t.perTrip}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{tr.description}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Mobile & Remittance */}
          <div className="win-panel-inset p-3.5 space-y-2.5">
            <div className="font-bold text-xs uppercase tracking-wider text-slate-500">
              {t.mobileRemittance}
            </div>
            {(Object.keys(life.mobile) as MobilePlanTier[]).map((pKey) => {
              const p = life.mobile[pKey];
              const active = state.lifestyle.mobile === pKey;
              return (
                <button
                  key={pKey}
                  type="button"
                  onClick={() => onUpdateLifestyle({ mobile: pKey })}
                  className={`w-full text-left p-2.5 rounded-xl border text-xs cursor-pointer transition flex items-start gap-2.5 ${
                    active
                      ? 'bg-rose-50/80 border-rose-500 ring-1 ring-rose-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="w-16 sm:w-20 aspect-[16/9] shrink-0 rounded-lg bg-slate-200 overflow-hidden border border-slate-200/80">
                    <img
                      src={`/lifestyle/${pKey}.jpg`}
                      alt={p.label}
                      onError={(e) => {
                        const parent = e.currentTarget.parentElement;
                        if (parent) parent.style.display = 'none';
                      }}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between gap-1 font-bold text-slate-900">
                      <span className="truncate">{p.label}</span>
                      <span className="font-mono-num shrink-0">
                        ${p.dailyCost}
                        {t.perDay}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 line-clamp-2">{p.description}</div>
                  </div>
                </button>
              );
            })}

            <div className="pt-2.5 border-t border-slate-200">
              <div className="flex justify-between text-xs font-bold mb-1.5 text-slate-800">
                <span>{t.dailyFamilyRemittance}</span>
                <span className="font-mono-num text-teal-700">
                  ${state.lifestyle.dailyRemittance}
                  {t.perDay}
                </span>
              </div>
              <input
                type="range"
                min={minRemittance}
                max={80}
                step={5}
                value={Math.max(minRemittance, state.lifestyle.dailyRemittance)}
                onChange={(e) => onUpdateLifestyle({ dailyRemittance: Number(e.target.value) })}
                className="w-full accent-rose-600 cursor-pointer"
              />
              {minRemittance > 0 && (
                <div className="text-[11px] text-amber-700 font-medium mt-1">
                  {lang === 'zh'
                    ? `最低需每日汇款 $${minRemittance} 补贴家用。`
                    : `Minimum $${minRemittance}/day required to support family back home.`}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Housing Progression */}
      {subTab === 'housing' && (
        <div>
          <div className="px-4 py-2.5 bg-teal-50/60 border-b border-slate-100 text-xs text-teal-900 font-medium">
            {t.upgradeNote}
          </div>
          <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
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
                <div
                  key={hId}
                  className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 ${
                    isCurrent
                      ? 'bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500/30'
                      : isRestricted
                      ? 'bg-slate-50 border-slate-200 opacity-70'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex items-start gap-3">
                      <div className="w-24 sm:w-28 aspect-[16/9] shrink-0 rounded-lg bg-slate-200 overflow-hidden border border-slate-200/80 shadow-xs">
                        <img
                          src={`/housing/${hId}.jpg`}
                          alt={tier.name}
                          onError={(e) => {
                            const parent = e.currentTarget.parentElement;
                            if (parent) parent.style.display = 'none';
                          }}
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex justify-between items-start gap-1.5">
                          <div className="font-bold text-sm text-slate-900 leading-tight">{tier.name}</div>
                          <span className="font-mono-num text-xs font-bold text-rose-600 shrink-0">
                            ${effectiveRent}
                            {t.perDay}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1 line-clamp-2">{tier.description}</p>
                      </div>
                    </div>
                    <ul className="mt-2.5 space-y-1 text-xs text-slate-700 list-disc pl-4">
                      {tier.perks.map((perk) => (
                        <li key={perk}>{perk}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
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
              );
            })}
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
