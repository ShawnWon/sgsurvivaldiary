import { CHARACTER_LIST } from '../data/characters';
import { HOUSING_ORDER } from '../data/items';
import { LOCATION_LIST } from '../data/locations';
import { NPCS } from '../data/npcs';

const IMAGE_CACHE = 'sg-survival-images-v57';

const EVENT_IMAGE_IDS = [
  'eu_aircon_shock',
  'eu_first_durian_dare',
  'eu_tiong_bahru_sourdough',
  'eu_visiting_friends_chope',
  'ev_bugis_street_earbuds_haggle',
  'ev_bunk_toilet_siege',
  'ev_burnout_warning',
  'ev_cai_fan_paradise',
  'ev_caifan_fish_price',
  'ev_chinatown_peoples_park_massage',
  'ev_christmas_colleague_invite',
  'ev_cny_colleague_invite',
  'ev_deepavali_colleague_invite',
  'ev_donki_deli_clearance',
  'ev_east_coast_park_bbq',
  'ev_geylang_street_lamp',
  'ev_geylang_street_lamp_female',
  'ev_hari_raya_colleague_invite',
  'ev_indonesia_haze_smog',
  'ev_istana_open_house',
  'ev_jiahao_unexpected_friendship',
  'ev_job_fnb_milo_spill',
  'ev_job_it_arctic_aircon',
  'ev_job_it_coffee_machine_down',
  'ev_job_it_indie_sg_game',
  'ev_job_it_legacy_do_not_touch',
  'ev_job_it_priya_war_room_biryani',
  'ev_job_it_prod_drop',
  'ev_job_it_stealth_ai_recruiter',
  'ev_job_it_works_on_my_machine',
  'ev_job_warehouse_durian_plushies',
  'ev_jurong_east_imm_outlet_trap',
  'ev_kopi_order',
  'ev_landlord_cleaning_fee',
  'ev_loc_mustafa',
  'ev_loc_woodlands_jam',
  'ev_marina_bay_casino_loss',
  'ev_meet_chloe_bugis',
  'ev_meet_dr_wei_legend',
  'ev_meet_minister_tan',
  'ev_meet_yuxin_nus',
  'ev_mom_ep_salary_hike',
  'ev_mrt_signal_disruption',
  'ev_mystery_uncle_encounter',
  'ev_mystery_uncle_millionaire',
  'ev_neighbour_karaoke_disco',
  'ev_orchard_skincare_ambush',
  'ev_pandemic_circuit_breaker',
  'ev_rail_corridor_hike',
  'ev_round_island_cycling_invite',
  'ev_rp_skillsfuture_rebate',
  'ev_sg_enabling_village_volunteer',
  'ev_sg_mrt_signal_fault',
  'ev_sg_nice_indian_roomie',
  'ev_sg_sree_narayana_mission',
  'ev_shared_condo_pool_bbq',
  'ev_singapore_marathon_invite',
  'ev_singlish_walao_sotong',
  'ev_spass_to_ep_upgrade',
  'ev_stu_group_project_english',
  'ev_stu_nus_iss_capstone',
  'ev_toto_snowball',
  'ev_wrong_mrt_line',
  'in_cert_voucher',
  'in_cricket_turf',
  'in_deepavali_tiffin',
  'in_oncall_outage',
  'in_supervisor_filter_coffee',
  'lg_bto_ballot_sms_day',
  'lg_ippt_gold_window',
  'lg_roommate_chore_friction',
  'lg_sunday_family_interrogation',
  'mm_midnight_songwriting_spark',
  'mm_nostalgic_guitar_night',
  'mm_peninsula_mohinga',
  'my_bkt_lunch_debate',
  'my_coach_ticket_surge',
  'my_jb_loklok_payday',
  'ph_ecp_sunday_picnic',
  'ph_lucky_plaza_balikbayan',
  'ph_manila_family_video_call',
  'street_lady_gaga_hawker',
  'street_lhl_granddaughter',
  'street_otter_crossing',
  'stu_library_seat_wars',
  'stu_midterm_attendance_audit',
  'stu_midterm_exam',
  'stu_utown_supper_run',
];

function buildPrioritizedImageUrls(): string[] {
  const urls: string[] = [];

  // 1. Immediate Setup & Day 1 Arrival assets
  for (const c of CHARACTER_LIST) {
    urls.push(`/personas/${c.id}.jpg`);
  }
  urls.push('/arrival_changi.jpg', '/arrival_causeway.jpg', '/arrival_local_grad.jpg');

  // 2. All 12 Singapore district landmarks + 6 housing tiers
  for (const loc of LOCATION_LIST) {
    urls.push(`/locations/${loc.id}.jpg`);
  }
  for (const hId of HOUSING_ORDER) {
    urls.push(`/housing/${hId}.jpg`);
  }
  for (const lifeId of ['hawker', 'food_court', 'restaurant', 'mrt_bus', 'grab_taxi', 'standard_5g']) {
    urls.push(`/lifestyle/${lifeId}.jpg`);
  }

  // 3. All NPC portraits + favor portraits
  for (const npc of NPCS) {
    urls.push(`/npcs/${npc.id}.jpg`, `/npcs/${npc.id}_favor.jpg`);
  }

  // 4. All district activity scenes
  for (const loc of LOCATION_LIST) {
    for (const act of loc.actions) {
      urls.push(`/activities/${act.id}.jpg`);
    }
  }

  // 5. Key event illustrations
  for (const evId of EVENT_IMAGE_IDS) {
    urls.push(`/events/${evId}.jpg`);
  }

  return Array.from(new Set(urls));
}

function scheduleIdle(cb: () => void, timeoutMs = 1500) {
  if (typeof window === 'undefined') return;
  const win = window as Window & {
    requestIdleCallback?: (fn: () => void, opts?: { timeout: number }) => number;
  };
  if (typeof win.requestIdleCallback === 'function') {
    win.requestIdleCallback(cb, { timeout: timeoutMs });
  } else {
    window.setTimeout(cb, 250);
  }
}

async function prefetchInBatches(urls: string[], batchSize = 4) {
  if (typeof caches === 'undefined') return;
  let cache: Cache;
  try {
    cache = await caches.open(IMAGE_CACHE);
  } catch {
    return;
  }

  let idx = 0;

  const runNextBatch = () => {
    if (idx >= urls.length) return;
    const batch = urls.slice(idx, idx + batchSize);
    idx += batchSize;

    void Promise.all(
      batch.map(async (url) => {
        try {
          const hit = await cache.match(url);
          if (hit) return;
          const res = await fetch(url, { credentials: 'same-origin' });
          if (res.ok) {
            await cache.put(url, res);
          }
        } catch {
          // Ignore transient network errors; image will be cached on demand later
        }
      })
    ).finally(() => {
      if (idx < urls.length) {
        scheduleIdle(runNextBatch, 2000);
      }
    });
  };

  scheduleIdle(runNextBatch, 2000);
}

let started = false;

export function startBackgroundImageCaching() {
  if (started || typeof window === 'undefined') return;
  started = true;

  // Respect user's Data Saver preference
  const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (nav.connection?.saveData) return;

  // Register lightweight Cache-First Service Worker for images
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      void navigator.serviceWorker.register('/sw.js').catch(() => {
        // SW registration optional (e.g. insecure context); Cache API prefetch still works
      });
    });
  }

  // Start gentle idle-time background caching after initial paint settles
  window.setTimeout(() => {
    const urls = buildPrioritizedImageUrls();
    void prefetchInBatches(urls, 4);
  }, 1500);
}
