import React from 'react';
import { ROOM_GEAR } from '../data/items';
import { calculateInventoryValue, getEffectiveSellPrice } from '../engine/economyEngine';
import { getMaxStorageCapacity, getUsedStorage } from '../engine/inventoryEngine';
import { getGearLocalized, getItemLocalized, getLocationLocalized } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { Package, Sparkles } from 'lucide-react';

interface InventoryViewProps {
  lang: Language;
  state: GameState;
  onJumpToMarket: () => void;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ lang, state, onJumpToMarket }) => {
  const t = UI_STRINGS[lang];
  const used = getUsedStorage(state);
  const max = getMaxStorageCapacity(state);
  const loc = getLocationLocalized(state.currentLocation, lang);
  const localMarket = state.marketsByLocation[state.currentLocation];
  const invValue = calculateInventoryValue(state);
  const entries = Object.values(state.inventory).filter((e) => e.quantity > 0);
  const ownedGear = ROOM_GEAR.filter((g) => state.ownedGearIds.includes(g.id)).map(
    (g) => getGearLocalized(g.id, lang)!
  );

  return (
    <div className="space-y-4">
      <div className="win-panel overflow-hidden">
        <div className="win-titlebar px-4 py-2.5 flex items-center justify-between">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <Package className="w-4 h-4 text-rose-400" />
            <span>{t.roomStorageTitle}</span>
          </div>
          <div className="text-xs font-mono-num bg-white/15 px-2.5 py-0.5 rounded-full">
            {used}/{max} {t.slots} • {t.estValueIn} {loc.name}: ${invValue.toLocaleString()}
          </div>
        </div>

        <div className="p-4 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1.5 font-mono-num text-slate-600">
              <span>{t.capacityUsed}</span>
              <span className="font-semibold">{Math.round((used / Math.max(1, max)) * 100)}%</span>
            </div>
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-teal-600 rounded-full transition-all"
                style={{ width: `${Math.min(100, (used / Math.max(1, max)) * 100)}%` }}
              />
            </div>
          </div>

          {entries.length === 0 ? (
            <div className="win-panel-inset p-6 text-center space-y-2.5">
              <div className="text-sm font-bold text-slate-900">{t.shelfEmpty}</div>
              <p className="text-xs text-slate-600 max-w-md mx-auto">{t.shelfEmptyHint}</p>
              <button
                type="button"
                onClick={onJumpToMarket}
                className="win-btn-primary px-4 py-2 text-xs font-semibold cursor-pointer"
              >
                {t.browseMarket} ({loc.name})
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {entries.map((entry) => {
                const def = getItemLocalized(entry.itemId, lang)!;
                const rawSellHere = localMarket[entry.itemId]?.sellPrice ?? def.basePrice;
                const sellHere = getEffectiveSellPrice(state.characterId, rawSellHere);
                const diffPerUnit = sellHere - Math.round(entry.avgBuyPrice);
                const totalHere = sellHere * entry.quantity;

                return (
                  <div key={entry.itemId} className="win-panel-inset p-3.5 flex justify-between items-center gap-2">
                    <div>
                      <div className="font-bold text-sm text-slate-900">
                        {def.icon} {def.name} × {entry.quantity}
                      </div>
                      <div className="text-xs text-slate-500 font-mono-num mt-0.5">
                        {t.avgCost} ${Math.round(entry.avgBuyPrice)} • {t.storageLabel}{' '}
                        {entry.quantity * def.storageUnit} {t.slots}
                      </div>
                    </div>
                    <div className="text-right font-mono-num">
                      <div className="font-bold text-sm text-teal-700">
                        ${totalHere} ({t.hereLabel})
                      </div>
                      <div
                        className={`text-xs font-bold ${
                          diffPerUnit >= 0 ? 'text-emerald-600' : 'text-rose-600'
                        }`}
                      >
                        {diffPerUnit >= 0 ? `+$${diffPerUnit}` : `-$${Math.abs(diffPerUnit)}`}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <div className="win-panel overflow-hidden">
        <div className="win-titlebar-teal px-4 py-2.5 flex items-center justify-between">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4" />
            <span>
              {t.ownedGearTitle} ({ownedGear.length}/{ROOM_GEAR.length})
            </span>
          </div>
        </div>
        <div className="p-4">
          {ownedGear.length === 0 ? (
            <p className="text-xs text-slate-500 win-panel-inset p-3.5">{t.noGearYet}</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {ownedGear.map((g) => (
                <div key={g.id} className="win-panel-inset p-3.5">
                  <div className="font-bold text-sm text-slate-900">
                    {g.icon} {g.name}
                  </div>
                  <p className="text-xs text-slate-600 mt-1">{g.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
