import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import { GAME_EVENTS } from '../data/events';
import {
  HOUSING_TIERS,
  MARKET_ITEMS_BY_ID,
  MEAL_OPTIONS,
  MOBILE_OPTIONS,
  ROOM_GEAR,
  TRANSPORT_OPTIONS,
} from '../data/items';
import { JOBS_BY_ID, SIDE_GIGS } from '../data/jobs';
import { LOCATIONS } from '../data/locations';
import { NEWS_TICKER_HEADLINES } from '../data/news';
import { NPCS_BY_ID } from '../data/npcs';
import type {
  CharacterId,
  DifficultyId,
  HousingTierId,
  LocationId,
  MealTier,
} from '../types/game';
import {
  CHARACTERS_ZH,
  DIFFICULTIES_ZH,
  EVENTS_ZH,
  GEAR_ZH,
  HOUSING_ZH,
  ITEMS_ZH,
  JOBS_ZH,
  LIFESTYLE_ZH,
  LOCATIONS_ZH,
  NEWS_ZH,
  NPCS_ZH,
  SIDE_GIGS_ZH,
} from './dataZh';
import type { Language } from './ui';

export function getCharLocalized(id: CharacterId, lang: Language) {
  const en = CHARACTERS[id];
  if (lang === 'en') return en;
  const zh = CHARACTERS_ZH[id];
  return { ...en, ...zh };
}

export function getDifficultyLocalized(id: DifficultyId, lang: Language) {
  const en = DIFFICULTIES[id];
  if (lang === 'en') return en;
  return { ...en, ...DIFFICULTIES_ZH[id] };
}

export function getLocationLocalized(id: LocationId, lang: Language) {
  const en = LOCATIONS[id];
  if (lang === 'en') return en;
  const zh = LOCATIONS_ZH[id];
  return {
    ...en,
    name: zh.name,
    tagline: zh.tagline,
    description: zh.description,
    actions: en.actions.map((a) => ({
      ...a,
      label: zh.actions[a.id]?.label ?? a.label,
      description: zh.actions[a.id]?.description ?? a.description,
    })),
  };
}

export function getItemLocalized(itemId: string, lang: Language) {
  const en = MARKET_ITEMS_BY_ID[itemId];
  if (!en) return null;
  if (lang === 'en') return en;
  const zh = ITEMS_ZH[itemId];
  return zh ? { ...en, ...zh } : en;
}

export function getHousingLocalized(id: HousingTierId, lang: Language) {
  const en = HOUSING_TIERS[id];
  if (lang === 'en') return en;
  return { ...en, ...HOUSING_ZH[id] };
}

export function getGearLocalized(gearId: string, lang: Language) {
  const en = ROOM_GEAR.find((g) => g.id === gearId);
  if (!en) return null;
  if (lang === 'en') return en;
  const zh = GEAR_ZH[gearId];
  return zh ? { ...en, ...zh } : en;
}

export function getLifestyleLocalized(lang: Language) {
  if (lang === 'en') {
    return {
      meal: MEAL_OPTIONS,
      transport: TRANSPORT_OPTIONS,
      mobile: MOBILE_OPTIONS,
    };
  }
  return {
    meal: {
      hawker: { ...MEAL_OPTIONS.hawker, ...LIFESTYLE_ZH.meal.hawker },
      food_court: { ...MEAL_OPTIONS.food_court, ...LIFESTYLE_ZH.meal.food_court },
      restaurant: { ...MEAL_OPTIONS.restaurant, ...LIFESTYLE_ZH.meal.restaurant },
    } as typeof MEAL_OPTIONS,
    transport: {
      mrt_bus: { ...TRANSPORT_OPTIONS.mrt_bus, ...LIFESTYLE_ZH.transport.mrt_bus },
      grab_taxi: { ...TRANSPORT_OPTIONS.grab_taxi, ...LIFESTYLE_ZH.transport.grab_taxi },
    } as typeof TRANSPORT_OPTIONS,
    mobile: {
      sim_only: { ...MOBILE_OPTIONS.sim_only, ...LIFESTYLE_ZH.mobile.sim_only },
      standard_5g: { ...MOBILE_OPTIONS.standard_5g, ...LIFESTYLE_ZH.mobile.standard_5g },
    } as typeof MOBILE_OPTIONS,
  };
}

export function getMealLabel(tier: MealTier, lang: Language): string {
  return lang === 'zh' ? LIFESTYLE_ZH.meal[tier].label : MEAL_OPTIONS[tier].label;
}

export function getJobLocalized(jobId: string, lang: Language) {
  const en = JOBS_BY_ID[jobId];
  if (!en) return null;
  if (lang === 'en') return en;
  const zh = JOBS_ZH[jobId];
  return zh ? { ...en, ...zh } : en;
}

export function getSideGigLocalized(gigId: string, lang: Language) {
  const en = SIDE_GIGS.find((g) => g.id === gigId);
  if (!en) return null;
  if (lang === 'en') return en;
  const zh = SIDE_GIGS_ZH[gigId];
  return zh ? { ...en, ...zh } : en;
}

export function getNpcLocalized(npcId: string, lang: Language) {
  const en = NPCS_BY_ID[npcId];
  if (!en) return null;
  if (lang === 'en') return en;
  const zh = NPCS_ZH[npcId];
  return zh ? { ...en, ...zh } : en;
}

export function getEventLocalized(eventId: string, lang: Language) {
  const en = GAME_EVENTS.find((e) => e.id === eventId);
  if (!en) return null;
  if (lang === 'en') return en;
  const zh = EVENTS_ZH[eventId];
  if (!zh) return en;
  return {
    ...en,
    title: zh.title,
    description: zh.description,
    choices: en.choices.map((c) => ({
      ...c,
      label: zh.choices[c.id]?.label ?? c.label,
      hint: zh.choices[c.id]?.hint ?? c.hint,
    })),
  };
}

export function getEventChoiceNarrative(
  eventId: string,
  choiceId: string,
  fallbackEn: string,
  lang: Language
): string {
  if (lang === 'en') return fallbackEn;
  return EVENTS_ZH[eventId]?.choices[choiceId]?.narrative ?? fallbackEn;
}

export function getNewsHeadlines(lang: Language): string[] {
  return lang === 'zh' ? NEWS_ZH : NEWS_TICKER_HEADLINES;
}
