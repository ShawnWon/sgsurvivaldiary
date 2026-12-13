import React, { useState } from 'react';
import { HOUSING_ORDER, ROOM_GEAR } from '../data/items';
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
}

type HousingSubTab = 'lifestyle' | 'housing' | 'gear';

export const HousingView: React.FC<HousingViewProps> = ({
  lang,
  state,
  onUpgradeHousing,
  onBuyGear,
  onUpdateLifestyle,
}) => {
  const [subTab, setSubTab] = useState<HousingSubTab>('lifestyle');
  const t = UI_STRINGS[lang];
  const expenses = getDailyExpensesBreakdown(state);
  const life = getLifestyleLocalized(lang);

  return (
    <div className="win-panel overflow-hidden">
      {/* Header + Tabs */}
      <div className="px-3 pt-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => setSubTab('lifestyle')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'lifestyle'
                ? 'bg-white text-rose-600 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>{t.tabLifestyle}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('housing')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'housing'
                ? 'bg-white text-teal-700 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>{t.tabAccommodation}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('gear')}
            className={`px-3.5 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-1.5 cursor-pointer transition ${
              subTab === 'gear'
                ? 'bg-white text-rose-600 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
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
                  className={`w-full text-left p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                    active
                      ? 'bg-rose-50/80 border-rose-500 ring-1 ring-rose-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{m.label}</span>
                    <span className="font-mono-num">
                      ${m.dailyCost}
                      {t.perDay}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{m.description}</div>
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
                  className={`w-full text-left p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                    active
                      ? 'bg-rose-50/80 border-rose-500 ring-1 ring-rose-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{tr.label}</span>
                    <span className="font-mono-num">
                      ${tr.tripCost}
                      {t.perTrip}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{tr.description}</div>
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
                  className={`w-full text-left p-2.5 rounded-xl border text-xs cursor-pointer transition ${
                    active
                      ? 'bg-rose-50/80 border-rose-500 ring-1 ring-rose-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{p.label}</span>
                    <span className="font-mono-num">
                      ${p.dailyCost}
                      {t.perDay}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{p.description}</div>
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
                min={0}
                max={80}
                step={5}
                value={state.lifestyle.dailyRemittance}
                onChange={(e) => onUpdateLifestyle({ dailyRemittance: Number(e.target.value) })}
                className="w-full accent-rose-600 cursor-pointer"
              />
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

              return (
                <div
                  key={hId}
                  className={`p-4 rounded-xl border flex flex-col justify-between gap-2.5 ${
                    isCurrent
                      ? 'bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500/30'
                      : isRestricted
                      ? 'bg-slate-50 border-slate-200 opacity-70'
                      : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <div className="font-bold text-sm text-slate-900">{tier.name}</div>
                      <span className="font-mono-num text-xs font-bold text-rose-600 shrink-0">
                        ${tier.dailyRent}
                        {t.perDay}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{tier.description}</p>
                    <ul className="mt-2.5 space-y-1 text-xs text-slate-700 list-disc pl-4">
                      {tier.perks.map((perk) => (
                        <li key={perk}>{perk}</li>
                      ))}
                    </ul>
                  </div>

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
