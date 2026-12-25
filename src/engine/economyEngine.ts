import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import {
  HOUSING_TIERS,
  MARKET_ITEMS,
  MARKET_ITEMS_BY_ID,
  MEAL_OPTIONS,
  MOBILE_OPTIONS,
  ROOM_GEAR,
  TRANSPORT_OPTIONS,
} from '../data/items';
import { LOCATION_LIST, LOCATIONS } from '../data/locations';
import type { DemandLevel, GameState, LocationId, LocationMarketListing } from '../types/game';

/** Deterministic-friendly RNG wrapper so tests can inject a custom rng if desired */
export type RngFn = () => number;

export function generateDailyMarkets(
  prevMarkets: Record<LocationId, Record<string, LocationMarketListing>> | null,
  day: number,
  rng: RngFn = Math.random
): Record<LocationId, Record<string, LocationMarketListing>> {
  const result = {} as Record<LocationId, Record<string, LocationMarketListing>>;

  for (const loc of LOCATION_LIST) {
    const locMarket: Record<string, LocationMarketListing> = {};

    // Occasionally trigger a local market shock on 1-2 items per location
    const hotItemIndex = Math.floor(rng() * MARKET_ITEMS.length);
    const bargainItemIndex = Math.floor(rng() * MARKET_ITEMS.length);

    MARKET_ITEMS.forEach((item, idx) => {
      const isCheapLoc = loc.cheapItems.includes(item.id);
      const isExpensiveLoc = loc.expensiveItems.includes(item.id);

      let locBias = 1.0;
      if (isCheapLoc) locBias = 0.72;
      if (isExpensiveLoc) locBias = 1.32;

      // Daily wave + random volatility
      const wave = Math.sin((day + idx * 1.7) * 0.65) * 0.12;
      const noise = (rng() * 2 - 1) * item.volatility;
      let shock = 1.0;
      if (idx === hotItemIndex && rng() < 0.45) shock = 1.24;
      else if (idx === bargainItemIndex && rng() < 0.45) shock = 0.78;

      const rawPrice = item.basePrice * locBias * (1 + wave + noise) * shock;
      const clampedBuy = Math.round(Math.max(item.minPrice, Math.min(item.maxPrice, rawPrice)));

      // Sell price is slightly below buy price locally (~90-94%), so cross-location arbitrage is rewarding!
      const spread = isExpensiveLoc ? 0.94 : 0.89;
      const sellPrice = Math.max(Math.round(clampedBuy * spread), item.minPrice - 2);

      let demand: DemandLevel = 'Normal';
      if (clampedBuy >= item.basePrice * 1.25 || isExpensiveLoc) demand = 'Hot!';
      else if (clampedBuy >= item.basePrice * 1.08) demand = 'High';
      else if (clampedBuy <= item.basePrice * 0.82) demand = 'Low';

      const stockBase = item.storageUnit === 0 ? 12 : item.basePrice > 250 ? 4 : 8;
      const stock = isExpensiveLoc
        ? Math.max(2, Math.floor(stockBase * (0.5 + rng() * 0.6)))
        : Math.max(3, Math.floor(stockBase * (0.8 + rng() * 0.9)));

      const prevPrice = prevMarkets?.[loc.id]?.[item.id]?.buyPrice;
      let priceTrend: 'up' | 'down' | 'flat' = 'flat';
      if (prevPrice !== undefined) {
        if (clampedBuy > prevPrice + 2) priceTrend = 'up';
        else if (clampedBuy < prevPrice - 2) priceTrend = 'down';
      }

      const vsBasePct = Math.round(((clampedBuy - item.basePrice) / item.basePrice) * 100);

      const sellCap = isExpensiveLoc
        ? 4 + Math.floor(rng() * 3)
        : 5 + Math.floor(rng() * 4);

      locMarket[item.id] = {
        itemId: item.id,
        buyPrice: clampedBuy,
        sellPrice,
        stock,
        sellCap,
        soldToday: 0,
        demand,
        priceTrend,
        vsBasePct,
      };
    });

    result[loc.id] = locMarket;
  }

  return result;
}

export function getEffectiveBuyPrice(characterId: GameState['characterId'], baseBuyPrice: number): number {
  const buyDiscount = CHARACTERS[characterId]?.traits?.marketBuyDiscountPct ?? 0;
  return Math.max(1, Math.round(baseBuyPrice * (1 - buyDiscount)));
}

export function getEffectiveSellPrice(characterId: GameState['characterId'], baseSellPrice: number): number {
  const sellBonus = CHARACTERS[characterId]?.traits?.marketSellBonusPct ?? 0;
  return Math.max(1, Math.round(baseSellPrice * (1 + sellBonus)));
}

export function calculateInventoryValue(state: GameState): number {
  let total = 0;
  const localMarket = state.marketsByLocation[state.currentLocation];
  for (const entry of Object.values(state.inventory)) {
    if (entry.quantity <= 0) continue;
    const rawSellPrice =
      localMarket?.[entry.itemId]?.sellPrice ?? MARKET_ITEMS_BY_ID[entry.itemId]?.basePrice ?? 0;
    const sellPrice = rawSellPrice > 0 ? getEffectiveSellPrice(state.characterId, rawSellPrice) : 0;
    total += entry.quantity * sellPrice;
  }
  return total;
}

export function calculateGearResaleValue(state: GameState): number {
  let total = 0;
  for (const gearId of state.ownedGearIds) {
    const gear = ROOM_GEAR.find((g) => g.id === gearId);
    if (gear) total += Math.round(gear.price * 0.6);
  }
  return total;
}

export function calculateNetWorth(state: GameState): number {
  return (
    Math.round(state.cash) +
    Math.round(state.bankSavings) +
    calculateInventoryValue(state) +
    calculateGearResaleValue(state) -
    Math.round(state.debt)
  );
}

export function getDailyExpensesBreakdown(state: GameState): {
  rent: number;
  food: number;
  transport: number;
  bills: number;
  remittance: number;
  total: number;
} {
  const diff = DIFFICULTIES[state.difficulty];
  const housing = HOUSING_TIERS[state.housingId];
  const homeLoc = LOCATIONS[state.homeLocation];

  // Gear food savings (e.g. rice cooker) and utility costs (e.g. portable air-con)
  const foodSavings = state.ownedGearIds.reduce((sum, gid) => {
    const g = ROOM_GEAR.find((x) => x.id === gid);
    return sum + (g?.dailyFoodSavings ?? 0);
  }, 0);
  const gearUtilityCost = state.ownedGearIds.reduce((sum, gid) => {
    const g = ROOM_GEAR.find((x) => x.id === gid);
    return sum + (g?.dailyUtilityCost ?? 0);
  }, 0);

  const rawRent = housing.dailyRent * (0.7 + 0.3 * homeLoc.rentModifier) + (state.tempRentSurchargeDays > 0 ? state.tempRentSurcharge : 0);
  const rent = Math.round(rawRent * diff.expenseMultiplier);

  const mealCost = Math.max(4, MEAL_OPTIONS[state.lifestyle.meal].dailyCost - foodSavings);
  const food = Math.round(mealCost * diff.expenseMultiplier);

  const transport = Math.round(TRANSPORT_OPTIONS[state.lifestyle.transport].dailyBaseCost * diff.expenseMultiplier);
  const bills = Math.round((MOBILE_OPTIONS[state.lifestyle.mobile].dailyCost + gearUtilityCost) * diff.expenseMultiplier);
  const remittance = Math.max(0, Math.round(state.lifestyle.dailyRemittance));

  return {
    rent,
    food,
    transport,
    bills,
    remittance,
    total: rent + food + transport + bills + remittance,
  };
}

export function depositToBank(state: GameState, amount: number): GameState {
  const clean = Math.floor(amount);
  if (clean <= 0 || clean > state.cash) return state;
  return {
    ...state,
    cash: state.cash - clean,
    bankSavings: state.bankSavings + clean,
  };
}

export function withdrawFromBank(state: GameState, amount: number): GameState {
  const clean = Math.floor(amount);
  if (clean <= 0 || clean > state.bankSavings) return state;
  return {
    ...state,
    bankSavings: state.bankSavings - clean,
    cash: state.cash + clean,
  };
}

export function repayDebt(state: GameState, amount: number, source: 'cash' | 'bank' = 'cash'): GameState {
  const clean = Math.min(Math.floor(amount), state.debt);
  if (clean <= 0) return state;
  if (source === 'cash' && clean > state.cash) return state;
  if (source === 'bank' && clean > state.bankSavings) return state;

  return {
    ...state,
    cash: source === 'cash' ? state.cash - clean : state.cash,
    bankSavings: source === 'bank' ? state.bankSavings - clean : state.bankSavings,
    debt: state.debt - clean,
    todayLedger: {
      ...state.todayLedger,
      expenseDebtPaid: state.todayLedger.expenseDebtPaid + clean,
    },
    lifetimeStats: {
      ...state.lifetimeStats,
      totalDebtPaid: state.lifetimeStats.totalDebtPaid + clean,
    },
  };
}
