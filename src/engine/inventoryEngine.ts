import { HOUSING_TIERS, MARKET_ITEMS_BY_ID, ROOM_GEAR } from '../data/items';
import { getGearLocalized, getItemLocalized } from '../i18n/localize';
import type { Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { applyStatsDelta, getStatCaps } from './characterEngine';
import { getEffectiveBuyPrice, getEffectiveSellPrice } from './economyEngine';

export function getMaxStorageCapacity(state: GameState): number {
  const base = HOUSING_TIERS[state.housingId].storageCapacity;
  const gearBonus = state.ownedGearIds.reduce((sum, gid) => {
    const g = ROOM_GEAR.find((x) => x.id === gid);
    return sum + (g?.storageBonus ?? 0);
  }, 0);
  return base + gearBonus;
}

export function getUsedStorage(state: GameState): number {
  let used = 0;
  for (const entry of Object.values(state.inventory)) {
    const item = MARKET_ITEMS_BY_ID[entry.itemId];
    if (!item || entry.quantity <= 0) continue;
    used += entry.quantity * item.storageUnit;
  }
  return used;
}

export const BULK_TRADE_RAID_MIN_VOLUME = 8000;
export const BULK_TRADE_RAID_COOLDOWN_VOLUME = 8000;

export function computeBulkTradingRaidChance(state: GameState): number {
  const totalTradeAmount =
    state.lifetimeStats.totalTradingSpent + state.lifetimeStats.totalEarnedTrading;
  const volumeSinceLastRaid = totalTradeAmount - (state.lastBulkRaidTradeVolume ?? 0);
  if (
    totalTradeAmount < BULK_TRADE_RAID_MIN_VOLUME ||
    volumeSinceLastRaid < BULK_TRADE_RAID_COOLDOWN_VOLUME ||
    state.cash <= 0
  ) {
    return 0;
  }

  const tradeFactor = Math.min(
    0.12,
    ((volumeSinceLastRaid - BULK_TRADE_RAID_COOLDOWN_VOLUME) / 7000) * 0.12
  );
  const cashFactor = Math.min(0.08, (state.cash / 2500) * 0.08);
  return Math.min(0.2, tradeFactor + cashFactor);
}

export function buyMarketItem(
  state: GameState,
  itemId: string,
  quantity: number,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  if ((state.tradeBlockedDays ?? 0) > 0) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `受管控措施影响，未来 ${state.tradeBlockedDays} 天内暂停市集交易。`
          : `Market trading suspended for ${state.tradeBlockedDays} more day(s).`,
    };
  }
  const qty = Math.floor(quantity);
  if (qty <= 0) {
    return { state, ok: false, message: lang === 'zh' ? '无效数量。' : 'Invalid quantity.' };
  }

  const item = getItemLocalized(itemId, lang);
  const listing = state.marketsByLocation[state.currentLocation]?.[itemId];
  if (!item || !listing) {
    return { state, ok: false, message: lang === 'zh' ? '此货品当前地区暂无供应。' : 'Item unavailable here.' };
  }

  if (qty > listing.stock) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `当地仅剩 ${listing.stock} 件库存。`
          : `Only ${listing.stock} units available here.`,
    };
  }

  const effectiveBuyPrice = getEffectiveBuyPrice(state.characterId, listing.buyPrice);
  const totalCost = effectiveBuyPrice * qty;
  if (totalCost > state.cash) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `现金不足（需要 $${totalCost}）。`
          : `Not enough cash ($${totalCost} needed).`,
    };
  }

  const freeSpace = getMaxStorageCapacity(state) - getUsedStorage(state);
  const spaceNeeded = item.storageUnit * qty;
  if (spaceNeeded > freeSpace) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `房间储物空间不足！需要 ${spaceNeeded} 格，仅剩 ${freeSpace} 格。`
          : `Not enough room storage! Need ${spaceNeeded} slots, have ${freeSpace}.`,
    };
  }

  const tradeActionKey = `trade_${state.currentLocation}`;
  const costsTime = !state.actionsDoneToday.includes(tradeActionKey);
  if (costsTime && state.timeRemaining < 1) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '今天剩余行动力不足，无法再谈交易。' : 'No time left today to negotiate deals.',
    };
  }

  const existing = state.inventory[itemId];
  const prevQty = existing?.quantity ?? 0;
  const prevTotalCost = prevQty * (existing?.avgBuyPrice ?? 0);
  const newQty = prevQty + qty;
  const newAvg = Math.round(((prevTotalCost + totalCost) / newQty) * 100) / 100;

  const updatedState: GameState = {
    ...state,
    cash: state.cash - totalCost,
    timeRemaining: costsTime ? state.timeRemaining - 1 : state.timeRemaining,
    actionsDoneToday: costsTime ? [...state.actionsDoneToday, tradeActionKey] : state.actionsDoneToday,
    inventory: {
      ...state.inventory,
      [itemId]: {
        itemId,
        quantity: newQty,
        avgBuyPrice: newAvg,
      },
    },
    marketsByLocation: {
      ...state.marketsByLocation,
      [state.currentLocation]: {
        ...state.marketsByLocation[state.currentLocation],
        [itemId]: {
          ...listing,
          stock: listing.stock - qty,
        },
      },
    },
    lifetimeStats: {
      ...state.lifetimeStats,
      totalTradingSpent: state.lifetimeStats.totalTradingSpent + totalCost,
      itemTradeCounts: {
        ...(state.lifetimeStats.itemTradeCounts ?? {}),
        [itemId]: ((state.lifetimeStats.itemTradeCounts ?? {})[itemId] ?? 0) + qty,
      },
    },
  };

  return {
    state: updatedState,
    ok: true,
    message:
      lang === 'zh'
        ? `以 $${totalCost} 购入 ${qty} 件 ${item.name}。`
        : `Bought ${qty}x ${item.name} for $${totalCost}.`,
  };
}

export function sellMarketItem(
  state: GameState,
  itemId: string,
  quantity: number,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string; profit: number } {
  const qty = Math.floor(quantity);
  if ((state.tradeBlockedDays ?? 0) > 0) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `受管控措施影响，未来 ${state.tradeBlockedDays} 天内暂停市集交易。`
          : `Market trading suspended for ${state.tradeBlockedDays} more day(s).`,
      profit: 0,
    };
  }
  if (qty <= 0) {
    return { state, ok: false, message: lang === 'zh' ? '无效数量。' : 'Invalid quantity.', profit: 0 };
  }

  const item = getItemLocalized(itemId, lang);
  const listing = state.marketsByLocation[state.currentLocation]?.[itemId];
  const owned = state.inventory[itemId];
  if (!item || !listing || !owned || owned.quantity < qty) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '持有库存不足，无法卖出。' : 'Insufficient inventory to sell.',
      profit: 0,
    };
  }

  if (listing.sellCap !== undefined) {
    const remainingBuyers = Math.max(0, listing.sellCap - (listing.soldToday ?? 0));
    if (qty > remainingBuyers) {
      return {
        state,
        ok: false,
        message:
          lang === 'zh'
            ? `该区今日买家最多只能再收 ${remainingBuyers} 件，换个街区卖吧！`
            : `Local buyers here can only take ${remainingBuyers} more unit(s) today — try another district!`,
        profit: 0,
      };
    }
  }

  const tradeActionKey = `trade_${state.currentLocation}`;
  const costsTime = !state.actionsDoneToday.includes(tradeActionKey);
  if (costsTime && state.timeRemaining < 1) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '今天剩余行动力不足，无法成交。' : 'No time left today to close a sale.',
      profit: 0,
    };
  }

  const effectiveSellPrice = getEffectiveSellPrice(state.characterId, listing.sellPrice);
  const revenue = effectiveSellPrice * qty;
  const costBasis = Math.round(owned.avgBuyPrice * qty);
  const profit = revenue - costBasis;
  const remainingQty = owned.quantity - qty;

  const nextInventory = { ...state.inventory };
  if (remainingQty <= 0) {
    delete nextInventory[itemId];
  } else {
    nextInventory[itemId] = { ...owned, quantity: remainingQty };
  }

  const updatedState: GameState = {
    ...state,
    cash: state.cash + revenue,
    timeRemaining: costsTime ? state.timeRemaining - 1 : state.timeRemaining,
    actionsDoneToday: costsTime ? [...state.actionsDoneToday, tradeActionKey] : state.actionsDoneToday,
    inventory: nextInventory,
    marketsByLocation: {
      ...state.marketsByLocation,
      [state.currentLocation]: {
        ...state.marketsByLocation[state.currentLocation],
        [itemId]: {
          ...listing,
          stock: listing.stock + qty,
          soldToday: (listing.soldToday ?? 0) + qty,
        },
      },
    },
    todayLedger: {
      ...state.todayLedger,
      incomeTrading: state.todayLedger.incomeTrading + revenue,
    },
    lifetimeStats: {
      ...state.lifetimeStats,
      totalEarnedTrading: state.lifetimeStats.totalEarnedTrading + revenue,
      itemTradeCounts: {
        ...(state.lifetimeStats.itemTradeCounts ?? {}),
        [itemId]: ((state.lifetimeStats.itemTradeCounts ?? {})[itemId] ?? 0) + qty,
      },
    },
  };

  return {
    state: updatedState,
    ok: true,
    profit,
    message:
      lang === 'zh'
        ? `卖出 ${qty} 件 ${item.name}，进账 $${revenue}（对比成本 ${profit >= 0 ? '+' : ''}$${profit}）。`
        : `Sold ${qty}x ${item.name} for $${revenue} (${profit >= 0 ? '+' : ''}$${profit} vs cost).`,
  };
}

export function buyRoomGear(
  state: GameState,
  gearId: string,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  const gear = getGearLocalized(gearId, lang);
  if (!gear) return { state, ok: false, message: lang === 'zh' ? '未找到该装备。' : 'Gear not found.' };
  if (state.ownedGearIds.includes(gearId)) {
    return { state, ok: false, message: lang === 'zh' ? '你已经拥有这件物品了。' : 'You already own this item.' };
  }
  if (state.cash < gear.price) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `需要 $${gear.price} 现金才能购买 ${gear.name}。`
          : `Need $${gear.price} cash to buy ${gear.name}.`,
    };
  }

  return {
    state: {
      ...state,
      cash: state.cash - gear.price,
      ownedGearIds: [...state.ownedGearIds, gearId],
      stats: applyStatsDelta(state.stats, { happiness: 4 }, getStatCaps(state)),
      todayLedger: {
        ...state.todayLedger,
        expenseOther: state.todayLedger.expenseOther + gear.price,
      },
    },
    ok: true,
    message:
      lang === 'zh'
        ? `花费 $${gear.price} 购入 ${gear.name}！已安装在房间内。`
        : `Purchased ${gear.name} for $${gear.price}! Installed in your room.`,
  };
}
