import React, { useState } from 'react';
import { MARKET_ITEMS } from '../data/items';
import { LOCATION_LIST } from '../data/locations';
import { getEffectiveBuyPrice, getEffectiveSellPrice } from '../engine/economyEngine';
import { getMaxStorageCapacity, getUsedStorage } from '../engine/inventoryEngine';
import { getItemLocalized, getLocationLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { AlertTriangle, ArrowDownRight, ArrowUpRight, Globe, ShoppingBag } from 'lucide-react';

interface MarketViewProps {
  lang: Language;
  state: GameState;
  onBuy: (itemId: string, qty: number) => void;
  onSell: (itemId: string, qty: number) => void;
}

export const MarketView: React.FC<MarketViewProps> = ({ lang, state, onBuy, onSell }) => {
  const [showScanner, setShowScanner] = useState(false);

  const t = UI_STRINGS[lang];
  const loc = getLocationLocalized(state.currentLocation, lang);
  const localMarket = state.marketsByLocation[state.currentLocation];
  const maxStorage = getMaxStorageCapacity(state);
  const usedStorage = getUsedStorage(state);
  const freeStorage = maxStorage - usedStorage;
  const tradedHereToday = state.actionsDoneToday.includes(`trade_${state.currentLocation}`);

  return (
    <div className="space-y-4">
      <div className="win-panel overflow-hidden">
        <div className="win-titlebar px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-rose-400" />
            <span>
              {loc.name} {t.marketSuffix}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono-num">
            <span className="bg-white/15 px-2.5 py-0.5 rounded-full">
              {t.storageLabel} {usedStorage}/{maxStorage} {t.slots}
            </span>
            <button
              type="button"
              onClick={() => setShowScanner((v) => !v)}
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-2.5 py-1 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{showScanner ? t.backToLocal : t.islandCompare}</span>
            </button>
          </div>
        </div>

        <div className="p-4 space-y-3.5">
          <div className="text-xs text-slate-600 win-panel-inset px-3.5 py-2.5 flex flex-wrap justify-between gap-2">
            <span>{t.marketTip}</span>
            <span className="font-semibold text-slate-900">
              {tradedHereToday ? t.boothOpen : t.firstTradeCost}
            </span>
          </div>

          <div className="rounded-xl border border-amber-300 bg-amber-50/90 px-3.5 py-2 text-xs text-amber-950 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>{t.tradingLawWarning}</span>
          </div>

          {!showScanner ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MARKET_ITEMS.map((rawItem) => {
                const item = getItemLocalized(rawItem.id, lang)!;
                const listing = localMarket[item.id];
                const owned = state.inventory[item.id];
                const ownedQty = owned?.quantity ?? 0;

                const effectiveBuy = getEffectiveBuyPrice(state.characterId, listing.buyPrice);
                const effectiveSell = getEffectiveSellPrice(state.characterId, listing.sellPrice);
                const maxAfford = Math.floor(state.cash / effectiveBuy);
                const maxFit =
                  item.storageUnit === 0
                    ? listing.stock
                    : Math.floor(freeStorage / item.storageUnit);
                const maxBuyable = Math.max(0, Math.min(listing.stock, maxAfford, maxFit));
                const canSpendAp = tradedHereToday || state.timeRemaining >= 1;

                const profitPerUnit = owned ? effectiveSell - Math.round(owned.avgBuyPrice) : 0;

                return (
                  <div
                    key={item.id}
                    className={`p-3.5 rounded-2xl border flex flex-col justify-between gap-3 transition ${
                      ownedQty > 0
                        ? 'bg-white border-teal-400/70 ring-1 ring-teal-500/15 shadow-sm'
                        : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                    }`}
                  >
                    {/* Card Header */}
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-xl shrink-0">
                          {item.icon}
                        </div>
                        <div className="min-w-0">
                          <div className="font-bold text-sm text-slate-900 truncate">{item.name}</div>
                          <div className="text-[11px] text-slate-500">
                            {item.storageUnit} {t.slotPerUnit} • {t.avgLabel} ${item.basePrice}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`inline-flex items-center gap-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          listing.demand === 'Hot!'
                            ? 'bg-rose-600 text-white'
                            : listing.demand === 'High'
                            ? 'bg-amber-100 text-amber-800'
                            : listing.demand === 'Low'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {listing.priceTrend === 'up' && <ArrowUpRight className="w-3 h-3" />}
                        {listing.priceTrend === 'down' && <ArrowDownRight className="w-3 h-3" />}
                        {t.demandLabels[listing.demand]}
                      </span>
                    </div>

                    {/* 4-Metric Strip */}
                    <div className="grid grid-cols-4 gap-1.5 font-mono-num text-center">
                      <div className="bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-1">
                        <div className="text-[10px] text-slate-500">{t.buyCol}</div>
                        <div className="font-bold text-xs sm:text-sm text-slate-900">
                          ${effectiveBuy}
                        </div>
                        <div
                          className={`text-[10px] font-semibold ${
                            listing.vsBasePct <= -15
                              ? 'text-emerald-600'
                              : listing.vsBasePct >= 15
                              ? 'text-rose-600'
                              : 'text-slate-400'
                          }`}
                        >
                          {listing.vsBasePct >= 0 ? `+${listing.vsBasePct}%` : `${listing.vsBasePct}%`}
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-1">
                        <div className="text-[10px] text-slate-500">{t.sellCol}</div>
                        <div className="font-bold text-xs sm:text-sm text-teal-700">
                          ${effectiveSell}
                        </div>
                        <div
                          className={`text-[10px] font-semibold ${
                            ownedQty === 0
                              ? 'text-slate-300'
                              : profitPerUnit >= 0
                              ? 'text-emerald-600'
                              : 'text-rose-600'
                          }`}
                        >
                          {ownedQty > 0
                            ? `${profitPerUnit >= 0 ? '+' : '-'}$${Math.abs(profitPerUnit)}`
                            : '—'}
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-1">
                        <div className="text-[10px] text-slate-500">{t.stockCol}</div>
                        <div className="font-bold text-xs sm:text-sm text-slate-800">
                          {listing.stock}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {listing.sellCap !== undefined
                            ? lang === 'zh'
                              ? `可收 ${Math.max(0, listing.sellCap - (listing.soldToday ?? 0))}`
                              : `cap ${Math.max(0, listing.sellCap - (listing.soldToday ?? 0))}`
                            : lang === 'zh'
                            ? '库存'
                            : 'avail'}
                        </div>
                      </div>

                      <div className="bg-slate-50 border border-slate-200/80 rounded-xl py-1.5 px-1">
                        <div className="text-[10px] text-slate-500">{t.ownedCol}</div>
                        <div
                          className={`font-bold text-xs sm:text-sm ${
                            ownedQty > 0 ? 'text-slate-900' : 'text-slate-300'
                          }`}
                        >
                          {ownedQty}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {ownedQty > 0 ? `@$${Math.round(owned.avgBuyPrice)}` : '—'}
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-1">
                      <button
                        type="button"
                        disabled={listing.stock < 1}
                        onClick={() => onBuy(item.id, 1)}
                        className={`win-btn flex-1 min-w-[68px] py-1.5 px-2 text-xs font-semibold cursor-pointer ${
                          listing.stock >= 1 && (!canSpendAp || maxBuyable < 1) ? 'opacity-60' : ''
                        }`}
                      >
                        {t.buy1}
                      </button>
                      <button
                        type="button"
                        disabled={maxBuyable < 2}
                        onClick={() => onBuy(item.id, maxBuyable)}
                        className={`win-btn flex-1 min-w-[78px] py-1.5 px-2 text-xs font-semibold cursor-pointer ${
                          maxBuyable >= 2 && !canSpendAp ? 'opacity-60' : ''
                        }`}
                      >
                        {t.maxBtn} ({maxBuyable})
                      </button>

                      {ownedQty > 0 && (
                        <>
                          <button
                            type="button"
                            onClick={() => onSell(item.id, 1)}
                            className={`win-btn-primary flex-1 min-w-[68px] py-1.5 px-2 text-xs font-semibold cursor-pointer ${
                              !canSpendAp ? 'opacity-60' : ''
                            }`}
                          >
                            {t.sell1}
                          </button>
                          {ownedQty > 1 && (
                            <button
                              type="button"
                              onClick={() => onSell(item.id, ownedQty)}
                              className={`win-btn-primary flex-1 min-w-[72px] py-1.5 px-2 text-xs font-semibold cursor-pointer ${
                                !canSpendAp ? 'opacity-60' : ''
                              }`}
                            >
                              {t.allBtn} ({ownedQty})
                            </button>
                          )}
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="text-xs font-semibold text-teal-700">{t.compareHeader}</div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {MARKET_ITEMS.map((rawItem) => {
                  const item = getItemLocalized(rawItem.id, lang)!;
                  let bestBuyLoc = getLocationLocalized(LOCATION_LIST[0].id, lang);
                  let bestBuyPrice = Infinity;
                  let bestSellLoc = getLocationLocalized(LOCATION_LIST[0].id, lang);
                  let bestSellPrice = -Infinity;

                  for (const l of LOCATION_LIST) {
                    const m = state.marketsByLocation[l.id]?.[item.id];
                    if (!m) continue;
                    const effBuy = getEffectiveBuyPrice(state.characterId, m.buyPrice);
                    const effSell = getEffectiveSellPrice(state.characterId, m.sellPrice);
                    if (effBuy < bestBuyPrice && m.stock > 0) {
                      bestBuyPrice = effBuy;
                      bestBuyLoc = getLocationLocalized(l.id, lang);
                    }
                    if (effSell > bestSellPrice) {
                      bestSellPrice = effSell;
                      bestSellLoc = getLocationLocalized(l.id, lang);
                    }
                  }
                  const spread = bestSellPrice - bestBuyPrice;

                  return (
                    <div key={item.id} className="win-panel-inset p-3.5 text-xs flex justify-between items-center gap-2">
                      <div>
                        <div className="font-bold text-sm text-slate-900">
                          {item.icon} {item.name}
                        </div>
                        <div className="text-emerald-700 mt-1">
                          {t.buyLowLabel} <span className="font-bold">{bestBuyLoc.name}</span> (${bestBuyPrice})
                        </div>
                        <div className="text-rose-700">
                          {t.sellHighLabel} <span className="font-bold">{bestSellLoc.name}</span> (${bestSellPrice})
                        </div>
                      </div>
                      <div className="text-right font-mono-num">
                        <div className="text-[10px] text-slate-500">{t.maxMargin}</div>
                        <div className={`font-bold text-sm ${spread > 0 ? 'text-emerald-600' : 'text-slate-500'}`}>
                          {spread > 0 ? `+$${spread}` : `$${spread}`}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
