import { AlertTriangle, CheckCircle2, Trophy, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { AchievementsView } from './components/AchievementsView';
import { BankView } from './components/BankView';
import { Day40FinaleSequence } from './components/Day40FinaleSequence';
import { DevAdminConsole } from './components/DevAdminConsole';
import { DiaryView } from './components/DiaryView';
import { EmploymentView } from './components/EmploymentView';
import { EndingScreen } from './components/EndingScreen';
import { HousingView } from './components/HousingView';
import { InventoryView } from './components/InventoryView';
import { LocationActivity3DModal } from './components/LocationActivity3DModal';
import { MarketView } from './components/MarketView';
import { EventModal, InterviewModal, NightSummaryModal } from './components/Modals';
import { NewsTicker } from './components/NewsTicker';
import { PersonaAvatar } from './components/PersonaAvatar';
import { SetupScreen } from './components/SetupScreen';
import { SidebarNav } from './components/SidebarNav';
import { SingaporeMapView } from './components/SingaporeMapView';
import { SocialView } from './components/SocialView';
import { TopDashboard } from './components/TopDashboard';
import { applyStatsDelta, getStatCaps, restInRoom } from './engine/characterEngine';
import {
  calculateNetWorth,
  depositToBank,
  getDailyExpensesBreakdown,
  repayDebt,
  withdrawFromBank,
} from './engine/economyEngine';
import { evaluateDay40Ending, checkEarlyGameOver } from './engine/endingEngine';
import { evaluateAchievements, type UnlockedAchievementInfo } from './engine/achievementEngine';
import { askNpcFavor, evaluateNpcUnlocks, meetNpc, resolveEventChoice, buildEventModal } from './engine/eventEngine';
import {
  advanceToNextDay,
  appendDiaryLog,
  createNewGame,
  updateLifestyle,
  upgradeHousing,
} from './engine/gameController';
import {
  buyMarketItem,
  buyRoomGear,
  getMaxStorageCapacity,
  getUsedStorage,
  sellMarketItem,
} from './engine/inventoryEngine';
import {
  buildIllegalWorkEnding,
  finalizeInterviewOffer,
  performSideGig,
  quitCurrentJob,
  resolveInterviewAnswer,
  startJobInterview,
  workJobShift,
} from './engine/jobEngine';
import {
  helpMysteryUncle,
  ignoreMysteryUncle,
  performLocationAction,
  resolveStreetEncounterChoice,
  travelToLocation,
} from './engine/locationEngine';
import {
  isSoundMuted,
  playSfx,
  startBgm,
  stopBgm,
  toggleSoundMute,
} from './engine/soundEngine';
import {
  buildLeaderboardEntry,
  clearSavedGame,
  loadGameFromStorage,
  loadLeaderboard,
  loadOwnLeaderboardEntryIds,
  recordVictoryToLeaderboard,
  saveGameToStorage,
  saveLastPlayerName,
} from './engine/saveSystem';
import {
  SEED_LEADERBOARD_ENTRIES,
  fetchRemoteLeaderboard,
  submitVictoryToRemoteLeaderboard,
} from './engine/supabaseLeaderboard';
import { generateSessionId, syncSessionToSupabase } from './engine/supabaseSessions';
import { trackFunnelEvent } from './engine/analytics';
import { GAME_EVENTS } from './data/events';
import { LOCATIONS } from './data/locations';
import { NPCS } from './data/npcs';
import {
  getEventChoiceNarrative,
  getHousingLocalized,
  getLifestyleLocalized,
  getLocationLocalized,
  getNpcLocalized,
} from './i18n/localize';
import {
  detectSystemLanguage,
  getSavedLanguage,
  hasSavedLanguageOverride,
  saveLanguage,
  UI_STRINGS,
  type Language,
} from './i18n/ui';
import type {
  CharacterId,
  DifficultyId,
  GameState,
  HousingTierId,
  LocationId,
  MealTier,
  MobilePlanTier,
  NavTab,
  TransportTier,
} from './types/game';

export default function App() {
  const [lang, setLang] = useState<Language>(() => getSavedLanguage());
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [savedSnapshot, setSavedSnapshot] = useState<GameState | null>(() => loadGameFromStorage());
  const [leaderboard, setLeaderboard] = useState(() => {
    const local = loadLeaderboard();
    return local.length > 0 ? local : SEED_LEADERBOARD_ENTRIES;
  });
  const [ownEntryIds, setOwnEntryIds] = useState<string[]>(() => loadOwnLeaderboardEntryIds());
  const [soundMuted, setSoundMuted] = useState(() => isSoundMuted());
  const [activeTab, setActiveTab] = useState<NavTab | null>(null);
  const [statusMessage, setStatusMessage] = useState<{
    id: number;
    text: string;
    tone: 'ok' | 'warn';
  } | null>(null);
  const [welcomeToast, setWelcomeToast] = useState(false);
  const [welcomeToastLeaving, setWelcomeToastLeaving] = useState(false);
  const welcomeReadyAtRef = useRef(0);
  const [saveFeedback, setSaveFeedback] = useState<string | null>(null);
  const [showNightModal, setShowNightModal] = useState(false);
  const [showFullApEndConfirm, setShowFullApEndConfirm] = useState(false);
  const [housingGuideStep, setHousingGuideStep] = useState<0 | 1 | 2 | 3 | null>(null);
  const [mainGuideStep, setMainGuideStep] = useState<0 | 1 | 2 | 3 | 4 | 5 | null>(null);
  const [mainGuidePending, setMainGuidePending] = useState(false);
  const [sunriseAnim, setSunriseAnim] = useState<{ id: number; day: number } | null>(null);
  const [achievementQueue, setAchievementQueue] = useState<UnlockedAchievementInfo[]>([]);
  const [workAnim, setWorkAnim] = useState<{ id: number; text: string } | null>(null);
  const [travelAnim, setTravelAnim] = useState<{
    id: number;
    fromName: string;
    toName: string;
    isGrab: boolean;
    text: string;
  } | null>(null);
  const [npcAnim, setNpcAnim] = useState<{
    id: number;
    npcId: string;
    imgSrc: string | null;
    emoji: string;
    avatar: string;
    name: string;
    title: string;
    text: string;
    isFavor: boolean;
  } | null>(null);
  const [napAnim, setNapAnim] = useState<{ id: number; text: string } | null>(null);
  const [arrivalAnim, setArrivalAnim] = useState<{
    id: number;
    characterId: CharacterId;
    playerName: string;
  } | null>(null);
  const [showDay40Finale, setShowDay40Finale] = useState(false);
  const [activityAnim, setActivityAnim] = useState<{
    id: number;
    actionId: string;
    title: string;
    districtName: string;
    text: string;
  } | null>(null);

  const t = UI_STRINGS[lang];

  useEffect(() => {
    document.title = t.appTitle;
  }, [t.appTitle]);

  useEffect(() => {
    const onSystemLangChange = () => {
      if (!hasSavedLanguageOverride()) {
        setLang(detectSystemLanguage());
      }
    };
    window.addEventListener('languagechange', onSystemLangChange);
    return () => window.removeEventListener('languagechange', onSystemLangChange);
  }, []);

  useEffect(() => {
    let active = true;
    void fetchRemoteLeaderboard(10).then((remote) => {
      if (active && remote && remote.length > 0) {
        setLeaderboard(remote);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const bootAudio = () => {
      if (!isSoundMuted()) startBgm();
    };
    window.addEventListener('pointerdown', bootAudio, { once: true });
    window.addEventListener('keydown', bootAudio, { once: true });
    return () => {
      window.removeEventListener('pointerdown', bootAudio);
      window.removeEventListener('keydown', bootAudio);
      stopBgm();
    };
  }, []);

  const handleToggleLang = () => {
    const nextLang: Language = lang === 'en' ? 'zh' : 'en';
    setLang(nextLang);
    saveLanguage(nextLang);

    // Re-localize any open modal/ending cleanly so switching mid-modal never leaves mixed text
    if (gameState) {
      let updated = { ...gameState };
      if (updated.pendingEvent) {
        const ev = GAME_EVENTS.find((e) => e.id === updated.pendingEvent?.eventId);
        if (ev) {
          const prevResolved = updated.pendingEvent.resolvedOutcome;
          const prevChoiceId = updated.pendingEvent.resolvedChoiceId;
          const rebuilt = buildEventModal(updated, ev, nextLang);
          if (prevResolved) {
            const relocalizedNarrative =
              nextLang === 'zh' && prevResolved.narrativeZh
                ? prevResolved.narrativeZh
                : nextLang === 'en' && prevResolved.narrativeEn
                ? prevResolved.narrativeEn
                : prevChoiceId
                ? getEventChoiceNarrative(
                    ev.id,
                    prevChoiceId,
                    prevResolved.narrativeEn ?? prevResolved.narrative,
                    nextLang
                  )
                : prevResolved.narrative;
            updated = {
              ...updated,
              pendingEvent: {
                ...rebuilt,
                resolvedChoiceId: prevChoiceId,
                resolvedOutcome: {
                  ...prevResolved,
                  narrative: relocalizedNarrative,
                },
              },
            };
          } else {
            updated = { ...updated, pendingEvent: rebuilt };
          }
        }
      }
      if ((updated.queuedEvents?.length ?? 0) > 0) {
        updated = {
          ...updated,
          queuedEvents: updated.queuedEvents!.map((q) => {
            const ev = GAME_EVENTS.find((e) => e.id === q.eventId);
            return ev ? buildEventModal(updated, ev, nextLang) : q;
          }),
        };
      }
      if (updated.phase === 'ended' && updated.ending) {
        const refreshedEnding = updated.ending.earlyReason
          ? buildIllegalWorkEnding(updated, updated.ending.earlyReason, nextLang)
          : updated.ending.isEarlyGameOver
          ? checkEarlyGameOver(updated, nextLang)
          : evaluateDay40Ending(updated, nextLang);
        if (refreshedEnding) updated = { ...updated, ending: refreshedEnding };
      }
      setGameState(updated);
    }
    setStatusMessage(null);
  };

  const notify = (text: string, tone: 'ok' | 'warn' = 'ok') => {
    setStatusMessage({ id: Date.now() + Math.random(), text, tone });
  };

  useEffect(() => {
    const onLoaderDismissed = () => {
      welcomeReadyAtRef.current = Date.now() + 350;
      setWelcomeToastLeaving(false);
      setWelcomeToast(true);
      trackFunnelEvent('loader_dismissed');
    };
    window.addEventListener('sg-loader-dismissed', onLoaderDismissed);
    return () => window.removeEventListener('sg-loader-dismissed', onLoaderDismissed);
  }, []);

  const dismissWelcomeToast = useCallback(() => {
    if (welcomeToastLeaving || Date.now() < welcomeReadyAtRef.current) return;
    trackFunnelEvent('welcome_dismissed');
    setWelcomeToastLeaving(true);
    window.setTimeout(() => {
      setWelcomeToast(false);
      setWelcomeToastLeaving(false);
    }, 450);
  }, [welcomeToastLeaving]);

  useEffect(() => {
    if (!welcomeToast || welcomeToastLeaving) return;
    const onKeyDown = () => dismissWelcomeToast();
    const attachTimer = setTimeout(() => {
      window.addEventListener('keydown', onKeyDown, true);
    }, 0);
    return () => {
      clearTimeout(attachTimer);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [welcomeToast, welcomeToastLeaving, dismissWelcomeToast]);

  useEffect(() => {
    if (!statusMessage) return;
    const timer = setTimeout(() => setStatusMessage(null), 2800);
    const dismissOnPointerDown = () => setStatusMessage(null);
    const attachTimer = setTimeout(() => {
      window.addEventListener('pointerdown', dismissOnPointerDown, true);
    }, 0);
    return () => {
      clearTimeout(timer);
      clearTimeout(attachTimer);
      window.removeEventListener('pointerdown', dismissOnPointerDown, true);
    };
  }, [statusMessage]);

  useEffect(() => {
    if (!saveFeedback) return;
    const timer = setTimeout(() => setSaveFeedback(null), 2200);
    return () => clearTimeout(timer);
  }, [saveFeedback]);

  useEffect(() => {
    if (!gameState) return;
    const loc = LOCATIONS[gameState.currentLocation];
    const urls: string[] = [];
    if (loc) {
      for (const act of loc.actions) {
        urls.push(`/activities/${act.id}.jpg`);
      }
    }
    for (const npc of NPCS) {
      if (npc.homeLocation === gameState.currentLocation) {
        urls.push(`/npcs/${npc.id}.jpg`, `/npcs/${npc.id}_favor.jpg`);
      }
    }
    for (const src of urls) {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
    }
  }, [gameState?.currentLocation]);

  useEffect(() => {
    if (achievementQueue.length === 0) return;
    const timer = setTimeout(() => {
      setAchievementQueue((prev) => prev.slice(1));
    }, 4200);
    const dismissOnPointerDown = (e: PointerEvent) => {
      if (e.target instanceof Element && e.target.closest('[data-achievement-close]')) return;
      setAchievementQueue((prev) => prev.slice(1));
    };
    const attachTimer = setTimeout(() => {
      window.addEventListener('pointerdown', dismissOnPointerDown, true);
    }, 0);
    return () => {
      clearTimeout(timer);
      clearTimeout(attachTimer);
      window.removeEventListener('pointerdown', dismissOnPointerDown, true);
    };
  }, [achievementQueue]);

  useEffect(() => {
    if (!workAnim) return;
    const timer = setTimeout(() => {
      notify(workAnim.text, 'ok');
      setWorkAnim(null);
    }, 1500);
    return () => clearTimeout(timer);
  }, [workAnim]);

  useEffect(() => {
    if (!travelAnim) return;
    const timer = setTimeout(() => {
      notify(travelAnim.text, 'ok');
      setTravelAnim(null);
    }, 1300);
    return () => clearTimeout(timer);
  }, [travelAnim]);

  useEffect(() => {
    if (!npcAnim) return;
    const timer = setTimeout(() => {
      notify(npcAnim.text, 'ok');
      setNpcAnim(null);
    }, 1350);
    return () => clearTimeout(timer);
  }, [npcAnim]);

  useEffect(() => {
    if (!napAnim) return;
    const timer = setTimeout(() => {
      notify(napAnim.text, 'ok');
      setNapAnim(null);
    }, 1350);
    return () => clearTimeout(timer);
  }, [napAnim]);

  useEffect(() => {
    if (!sunriseAnim) return;
    const timer = setTimeout(() => {
      setSunriseAnim(null);
    }, 1800);
    return () => clearTimeout(timer);
  }, [sunriseAnim]);

  useEffect(() => {
    if (!activityAnim) return;
    const timer = setTimeout(() => {
      notify(activityAnim.text, 'ok');
      setActivityAnim(null);
    }, 2200);
    return () => clearTimeout(timer);
  }, [activityAnim]);

  const latestSessionRef = useRef<{ state: GameState | null; lang: Language }>({
    state: null,
    lang: 'en',
  });
  useEffect(() => {
    latestSessionRef.current = { state: gameState, lang };
  }, [gameState, lang]);

  useEffect(() => {
    const syncIfPlaying = () => {
      const { state, lang: currentLang } = latestSessionRef.current;
      if (state && state.phase === 'playing' && state.sessionId) {
        void syncSessionToSupabase(state, currentLang, fetch, undefined, { keepalive: true });
      }
    };
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') syncIfPlaying();
    };
    window.addEventListener('pagehide', syncIfPlaying);
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => {
      window.removeEventListener('pagehide', syncIfPlaying);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  const commitState = (nextState: GameState): GameState => {
    const { state: withNpcs, newlyUnlockedIds } = evaluateNpcUnlocks(nextState);
    const { state: withAch, newlyUnlocked } = evaluateAchievements(withNpcs, lang);
    let finalState = withAch;
    if (finalState.phase === 'playing' && !finalState.pendingEvent) {
      const earlyFail = checkEarlyGameOver(finalState, lang);
      if (earlyFail) {
        finalState = { ...finalState, phase: 'ended', ending: earlyFail };
        playSfx('warning');
      }
    }
    setGameState(finalState);
    saveGameToStorage(finalState);
    if (finalState.phase === 'ended') {
      void syncSessionToSupabase(finalState, lang);
    }
    if (newlyUnlocked.length > 0) {
      setAchievementQueue((prev) => [...prev, ...newlyUnlocked]);
      playSfx('achievement');
    } else if (finalState.pendingEvent && finalState.pendingEvent.eventId !== gameState?.pendingEvent?.eventId) {
      playSfx(finalState.pendingEvent.isNegative ? 'negEvent' : 'happyEvent');
    }
    if (newlyUnlockedIds.length > 0) {
      const names = newlyUnlockedIds
        .map((id) => getNpcLocalized(id, lang)?.name ?? id)
        .join(', ');
      notify(
        lang === 'zh' ? `🤝 解锁新联系人：${names}` : `🤝 New Contact Unlocked: ${names}`,
        'ok'
      );
    }
    return finalState;
  };

  const handleStartNew = (characterId: CharacterId, difficulty: DifficultyId, playerName: string) => {
    const fresh = createNewGame(characterId, difficulty, playerName, Math.random, lang);
    saveLastPlayerName(fresh.playerName);
    setGameState(fresh);
    setActiveTab('housing');
    setHousingGuideStep(0);
    setMainGuideStep(null);
    setMainGuidePending(true);
    setShowNightModal(false);
    setArrivalAnim({ id: Date.now(), characterId, playerName: fresh.playerName });
    playSfx('happyEvent');
    notify(t.welcomeToast, 'ok');
    saveGameToStorage(fresh);
    void syncSessionToSupabase(fresh, lang);
    trackFunnelEvent('game_started', { character_id: characterId, difficulty, lang });
  };

  const handleContinueSaved = () => {
    const loaded = loadGameFromStorage();
    if (loaded) {
      const resumed = loaded.sessionId
        ? loaded
        : { ...loaded, sessionId: generateSessionId() };
      if (!loaded.sessionId) {
        saveGameToStorage(resumed);
      }
      setGameState(resumed);
      setActiveTab(null);
      notify(t.loadedToast, 'ok');
      void syncSessionToSupabase(resumed, lang);
      trackFunnelEvent('game_resumed', {
        character_id: resumed.characterId,
        day: resumed.day,
        lang,
      });
    }
  };

  const handleMockEnding = () => {
    const base = createNewGame('malaysian', 'normal', 'Wei Jie', Math.random, lang);
    const mockState: GameState = {
      ...base,
      day: 40,
      cash: 4850,
      bankSavings: 9200,
      debt: 0,
      housingId: 'shared_condo',
      upgradedToEp: true,
      stats: {
        ...base.stats,
        health: 86,
        energy: 78,
        stress: 22,
        reputation: 88,
        skills: 79,
        happiness: 84,
      },
      npcs: {
        ...base.npcs,
        mei_ling: { ...base.npcs.mei_ling, relationship: 88, metCount: 9 },
        uncle_tan: { ...base.npcs.uncle_tan, relationship: 74, metCount: 6 },
        jiahao: { ...base.npcs.jiahao, relationship: 72, metCount: 5, unlocked: true },
      },
      unlockedAchievements: [
        'zero_debt_freedom',
        'mrt_circle_tourist',
        'kampong_spirit',
        'lion_city_survivor',
      ],
      lifetimeStats: {
        ...base.lifetimeStats,
        totalEarnedWork: 6420,
        totalEarnedTrading: 5180,
        totalTradingSpent: 3420,
        totalRentPaid: 2680,
        totalRemitted: 600,
        totalDebtPaid: 2800,
        eventsResolved: 29,
        tripsTaken: 34,
        shiftsWorked: 26,
        gigsCompleted: 7,
        hawkerMealsCount: 22,
        rentHikesSurvived: 2,
        visitedLocations: [
          'woodlands',
          'jurong_east',
          'clementi',
          'bugis',
          'orchard',
          'marina_bay',
          'raffles_place',
          'tampines',
          'chinatown',
          'geylang',
        ],
        locationVisitCounts: {
          marina_bay: 11,
          raffles_place: 8,
          jurong_east: 6,
          woodlands: 5,
          tampines: 4,
        },
        activityCounts: {
          je_warehouse_temp: 6,
          tm_hub: 4,
          mb_promenade: 3,
        },
        itemTradeCounts: {
          collectibles: 18,
          imported_snacks: 12,
        },
      },
    };
    const ending = evaluateDay40Ending(mockState, lang);
    setGameState({
      ...mockState,
      phase: 'ended',
      ending,
    });
  };

  const handleSave = () => {
    if (!gameState) return;
    const ok = saveGameToStorage(gameState);
    setSaveFeedback(ok ? t.saved : t.saveFailed);
    void syncSessionToSupabase(gameState, lang);
  };

  const handleRestartToSetup = () => {
    setSavedSnapshot(loadGameFromStorage());
    setGameState(null);
    setShowNightModal(false);
    setStatusMessage(null);
  };

  if (!gameState) {
    const summary =
      savedSnapshot && savedSnapshot.phase === 'playing'
        ? {
            playerName: savedSnapshot.playerName,
            day: savedSnapshot.day,
            cash: savedSnapshot.cash,
            netWorth: calculateNetWorth(savedSnapshot),
          }
        : null;

    return (
      <>
        <SetupScreen
          lang={lang}
          onToggleLang={handleToggleLang}
          hasSavedGame={Boolean(summary)}
          savedSummary={summary}
          ownEntryIds={ownEntryIds}
          leaderboard={leaderboard}
          onStartNew={handleStartNew}
          onContinueSaved={handleContinueSaved}
          onMockEnding={import.meta.env.DEV ? handleMockEnding : undefined}
        />
        {welcomeToast && (
          <div
            onClick={dismissWelcomeToast}
            role="dialog"
            aria-modal="true"
            aria-label={t.appTitle}
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 text-slate-900 cursor-pointer select-none ${
              welcomeToastLeaving
                ? 'animate-finale-dissolve-out pointer-events-none'
                : ''
            }`}
            style={{
              backgroundColor: '#f5f3ef',
              backgroundImage:
                'radial-gradient(at 18% 15%, rgba(225, 29, 72, 0.09) 0px, transparent 50%), radial-gradient(at 84% 12%, rgba(13, 148, 136, 0.11) 0px, transparent 50%), radial-gradient(at 50% 95%, rgba(245, 158, 11, 0.11) 0px, transparent 54%)',
            }}
          >
            <div
              className={`relative overflow-hidden backdrop-blur-md rounded-3xl shadow-[0_20px_60px_-15px_rgba(15,23,42,0.16)] max-w-xl w-full text-center space-y-4 px-7 py-8 sm:px-10 sm:py-10 bg-gradient-to-b from-amber-50/65 via-stone-50/95 to-teal-50/75 border border-stone-200/90 ${
                welcomeToastLeaving
                  ? 'animate-finale-toast-out-slow'
                  : 'animate-finale-toast'
              }`}
            >
              {/* Signature Singapore sunset-to-bay top accent bar */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-rose-500 via-amber-400 to-teal-500" />

              <div className="flex justify-center">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/90 border-4 border-white shadow-lg ring-2 ring-teal-500/25 flex items-center justify-center text-4xl sm:text-5xl">
                  🇸🇬
                </div>
              </div>

              <div>
                <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[11px] font-bold uppercase tracking-[0.18em] border bg-teal-50 text-teal-700 border-teal-200/80">
                  {lang === 'zh' ? '40 天生存挑战 · 新加坡' : '40-DAY CHALLENGE · SINGAPORE'}
                </span>
              </div>

              <h2 className="text-xl sm:text-3xl font-extrabold tracking-tight leading-snug text-slate-900">
                {t.tagline}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {lang === 'zh'
                  ? '在这里，你会看到一点属于自己的故事。'
                  : 'You will see a little piece of your own story in it.'}
              </p>
            </div>

            <div className="absolute bottom-14 text-xs text-slate-500 font-medium">
              {lang === 'zh' ? '点击任意处继续' : 'Click anywhere to continue'}
            </div>
          </div>
        )}
      </>
    );
  }

  if (gameState.phase === 'ended' && gameState.ending) {
    return (
      <>
        <EndingScreen
          lang={lang}
          onToggleLang={handleToggleLang}
          state={gameState}
          leaderboard={leaderboard}
          revealChop={!showDay40Finale}
          onRestart={() => {
            clearSavedGame();
            setSavedSnapshot(null);
            setGameState(null);
          }}
        />
        {showDay40Finale && (
          <Day40FinaleSequence
            lang={lang}
            state={gameState}
            onComplete={() => setShowDay40Finale(false)}
          />
        )}
      </>
    );
  }

  const handleTravel = (locId: LocationId) => {
    const fromName = getLocationLocalized(gameState.currentLocation, lang).name;
    const toName = getLocationLocalized(locId, lang).name;
    const isGrab = gameState.lifestyle.transport === 'grab_taxi';
    const res = travelToLocation(gameState, locId, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('travel');
    commitState(res.state);
    setTravelAnim({
      id: Date.now(),
      fromName,
      toName,
      isGrab,
      text: res.message,
    });
  };

  const handleLocationAction = (actionId: string) => {
    const res = performLocationAction(gameState, actionId, Math.random, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('click');
    const logged = appendDiaryLog(res.state, 'info', res.message);
    commitState(logged);
    const loc = getLocationLocalized(gameState.currentLocation, lang);
    const actionDef = loc.actions.find((a) => a.id === actionId);
    setActivityAnim({
      id: Date.now(),
      actionId,
      title: actionDef?.label ?? loc.name,
      districtName: loc.name,
      text: res.message,
    });
  };

  const handleHelpMysteryUncle = () => {
    const res = helpMysteryUncle(gameState, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx(res.rewardCash > 0 ? 'cashIn' : 'click');
    const logged = appendDiaryLog(
      res.state,
      res.rewardCash > 0 ? 'money' : 'social',
      res.message
    );
    commitState(logged);
    if (!res.state.pendingEvent) {
      notify(res.message, 'ok');
    }
  };

  const handleIgnoreMysteryUncle = () => {
    const res = ignoreMysteryUncle(gameState, lang);
    if (!res.ok) return;
    playSfx('click');
    const logged = appendDiaryLog(res.state, 'social', res.message);
    commitState(logged);
    notify(res.message, 'ok');
  };

  const handleResolveStreetEncounter = (choiceId: string) => {
    const res = resolveStreetEncounterChoice(gameState, choiceId, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('click');
    const logged = appendDiaryLog(res.state, 'social', res.message);
    commitState(logged);
    notify(res.message, 'ok');
  };

  const handleBuyItem = (itemId: string, qty: number) => {
    const res = buyMarketItem(gameState, itemId, qty, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('cashOut');
    const logged = appendDiaryLog(res.state, 'money', res.message);
    commitState(logged);
    notify(res.message, 'ok');
  };

  const handleSellItem = (itemId: string, qty: number) => {
    const res = sellMarketItem(gameState, itemId, qty, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('cashIn');
    const logged = appendDiaryLog(res.state, 'money', res.message);
    commitState(logged);
    notify(res.message, 'ok');
  };

  const handleAttendClass = () => {
    if (!gameState || gameState.characterId !== 'intl_student') return;
    if (gameState.attendedClassToday) return;
    if (gameState.timeRemaining < 3) {
      playSfx('warning');
      notify(lang === 'zh' ? '行动力不足（上课打卡需要 3 AP）。' : 'Not enough AP (Class Check-In requires 3 AP).', 'warn');
      return;
    }
    if (gameState.stats.energy < 5) {
      playSfx('warning');
      notify(lang === 'zh' ? '精力不足（上课打卡需要至少 5 点精力）。' : 'Not enough Energy (Class Check-In requires at least 5 Energy).', 'warn');
      return;
    }
    playSfx('click');
    const nextClasses = (gameState.studentClassesAttended ?? 0) + 1;
    const updated: GameState = {
      ...gameState,
      timeRemaining: gameState.timeRemaining - 3,
      studentClassesAttended: nextClasses,
      attendedClassToday: true,
      stats: applyStatsDelta(
        gameState.stats,
        {
          skills: 1,
          energy: -5,
          stress: 4,
        },
        getStatCaps(gameState)
      ),
    };
    const msg =
      lang === 'zh'
        ? `🎓 完成今日上课打卡（累计 ${nextClasses} 次）：-3 AP，+1 技能，-5 精力，+4 压力。`
        : `🎓 Class checked in (${nextClasses} total): -3 AP, +1 Skills, -5 Energy, +4 Stress.`;
    const logged = appendDiaryLog(updated, 'info', msg);
    commitState(logged);
    notify(msg, 'ok');
  };

  const handleWorkShift = () => {
    const res = workJobShift(gameState, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('work');
    const logged = appendDiaryLog(res.state, 'job', res.message);
    commitState(logged);
    if (res.state.phase === 'playing') {
      setWorkAnim({ id: Date.now(), text: res.message });
    }
  };

  const handleQuitJob = () => {
    playSfx('cashOut');
    const next = appendDiaryLog(quitCurrentJob(gameState), 'job', t.resignedToast);
    commitState(next);
    notify(t.resignedToast, 'warn');
  };

  const handleApplyJob = (jobId: string) => {
    const res = startJobInterview(gameState, jobId, Math.random, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('click');
    commitState(res.state);
  };

  const handleDoSideGig = (gigId: string) => {
    const res = performSideGig(gameState, gigId, Math.random, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('work');
    const logged = appendDiaryLog(res.state, 'money', res.message);
    commitState(logged);
    if (res.state.phase === 'playing') {
      setWorkAnim({ id: Date.now(), text: res.message });
    }
  };

  const handleUpgradeHousing = (id: HousingTierId) => {
    const res = upgradeHousing(gameState, id, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('cashOut');
    const logged = appendDiaryLog(res.state, 'info', res.message);
    commitState(logged);
    notify(res.message, 'ok');
  };

  const handleBuyGear = (gearId: string) => {
    const res = buyRoomGear(gameState, gearId, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('cashOut');
    const logged = appendDiaryLog(res.state, 'money', res.message);
    commitState(logged);
    notify(res.message, 'ok');
  };

  const handleUpdateLifestyle = (patch: {
    meal?: MealTier;
    transport?: TransportTier;
    mobile?: MobilePlanTier;
    dailyRemittance?: number;
  }) => {
    playSfx('click');
    commitState(updateLifestyle(gameState, patch));
    notify(t.lifestyleUpdated, 'ok');
  };

  const handleDeposit = (amount: number) => {
    const next = depositToBank(gameState, amount);
    if (next === gameState) {
      playSfx('warning');
      notify(t.unableAmount, 'warn');
      return;
    }
    playSfx('cashOut');
    commitState(next);
    notify(`${t.depositedToast} ($${amount})`, 'ok');
  };

  const handleWithdraw = (amount: number) => {
    const next = withdrawFromBank(gameState, amount);
    if (next === gameState) {
      playSfx('warning');
      notify(t.unableAmount, 'warn');
      return;
    }
    playSfx('cashIn');
    commitState(next);
    notify(`${t.withdrewToast} ($${amount})`, 'ok');
  };

  const handleRepayDebt = (amount: number, source: 'cash' | 'bank') => {
    const next = repayDebt(gameState, amount, source);
    if (next === gameState) {
      playSfx('warning');
      notify(t.unableDebt, 'warn');
      return;
    }
    playSfx('cashOut');
    const logMsg =
      lang === 'zh'
        ? `偿还债务 $${amount}。`
        : `Repaid $${amount} of debt via ${source}.`;
    const logged = appendDiaryLog(next, 'money', logMsg);
    commitState(logged);
    notify(`${t.repaidToast} ($${amount})`, 'ok');
  };

  const handleMeetNpc = (npcId: string, treatCoffee: boolean): string | null => {
    const res = meetNpc(gameState, npcId, treatCoffee, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return null;
    }
    playSfx(treatCoffee ? 'cashOut' : 'click');
    const logged = appendDiaryLog(res.state, 'social', res.message);
    commitState(logged);
    const npcDef = getNpcLocalized(npcId, lang);
    setNpcAnim({
      id: Date.now(),
      npcId,
      imgSrc: `/npcs/${npcId}.jpg`,
      emoji: treatCoffee ? '☕' : '💬',
      avatar: npcDef?.avatarEmoji ?? '🙂',
      name: npcDef?.name ?? '',
      title:
        lang === 'zh'
          ? treatCoffee
            ? '请喝咖啡叙旧！'
            : '街坊寒暄交流中！'
          : treatCoffee
          ? 'KOPI CATCH-UP!'
          : 'CATCHING UP!',
      text: res.message,
      isFavor: false,
    });
    return res.quote;
  };

  const handleAskFavor = (npcId: string) => {
    const res = askNpcFavor(gameState, npcId, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('cashIn');
    const logged = appendDiaryLog(res.state, 'social', res.message);
    commitState(logged);
    const npcDef = getNpcLocalized(npcId, lang);
    setNpcAnim({
      id: Date.now(),
      npcId,
      imgSrc: `/npcs/${npcId}_favor.jpg`,
      emoji: '🤝',
      avatar: npcDef?.avatarEmoji ?? '🙂',
      name: npcDef?.name ?? '',
      title: lang === 'zh' ? '好友出手相助！' : 'FAVOR GRANTED!',
      text: res.message,
      isFavor: true,
    });
  };

  const handleRest = () => {
    const res = restInRoom(gameState, lang);
    if (!res.ok) {
      playSfx('warning');
      notify(res.message, 'warn');
      return;
    }
    playSfx('click');
    commitState(res.state);
    setNapAnim({ id: Date.now(), text: res.message });
  };

  const executeEndDay = () => {
    const next = advanceToNextDay(gameState, Math.random, lang);
    const committed = commitState(next);
    saveGameToStorage(committed);
    if (committed.phase !== 'ended') {
      void syncSessionToSupabase(committed, lang);
    }
    if (committed.phase === 'ended') {
      playSfx(committed.ending?.isVictory ? 'achievement' : 'warning');
      if (!committed.ending?.isEarlyGameOver) {
        setShowDay40Finale(true);
      }
    } else {
      playSfx('click');
    }
    if (committed.phase === 'ended' && committed.ending?.isVictory) {
      saveLastPlayerName(committed.playerName);
      const entry = buildLeaderboardEntry(committed);
      setLeaderboard(recordVictoryToLeaderboard(committed, entry));
      setOwnEntryIds(loadOwnLeaderboardEntryIds());
      if (entry) {
        void submitVictoryToRemoteLeaderboard(entry).then(async (ok) => {
          if (!ok) return;
          const remote = await fetchRemoteLeaderboard(10);
          if (remote) setLeaderboard(remote);
        });
      }
    }
    if (committed.phase === 'playing') {
      setShowNightModal(true);
    }
  };

  const handleEndDay = () => {
    if (gameState.timeRemaining >= gameState.maxTimePerDay) {
      playSfx('warning');
      setShowFullApEndConfirm(true);
      return;
    }
    executeEndDay();
  };

  const nightlyExpenses = getDailyExpensesBreakdown(gameState);
  const currentHousing = getHousingLocalized(gameState.housingId, lang);
  const lifestyleLoc = getLifestyleLocalized(lang);
  const currentMeal = lifestyleLoc.meal[gameState.lifestyle.meal];
  const currentTransport = lifestyleLoc.transport[gameState.lifestyle.transport];
  const usedStorage = getUsedStorage(gameState);
  const maxStorage = getMaxStorageCapacity(gameState);
  const dayProgressPct = Math.min(100, Math.round((gameState.day / gameState.maxDays) * 100));

  return (
    <div className="min-h-screen flex flex-col">
      <NewsTicker lang={lang} day={gameState.day} rentArrears={gameState.rentArrearsDays} />

      <div className="p-2 sm:p-4 max-w-7xl w-full mx-auto flex flex-col gap-3 flex-1">
        <TopDashboard
          lang={lang}
          onToggleLang={handleToggleLang}
          state={gameState}
          saveFeedback={saveFeedback}
          onSave={handleSave}
          onRestart={handleRestartToSetup}
          onEndDay={handleEndDay}
          soundMuted={soundMuted}
          onToggleSound={() => setSoundMuted(toggleSoundMute())}
          onOpenMap={() => {
            playSfx('click');
            setActiveTab('map');
          }}
          onOpenBank={() => {
            playSfx('click');
            setActiveTab('bank');
          }}
          onOpenSocial={() => {
            playSfx('click');
            setActiveTab('social');
          }}
          onOpenMarket={() => {
            playSfx('click');
            setActiveTab('market');
          }}
          onOpenEmployment={() => {
            playSfx('click');
            setActiveTab('employment');
          }}
          onOpenDiary={() => {
            playSfx('click');
            setActiveTab('diary');
          }}
          onWorkShift={handleWorkShift}
          onAttendClass={handleAttendClass}
          guideStep={mainGuideStep}
          onChangeGuideStep={setMainGuideStep}
          onDevJumpDay40={
            import.meta.env.DEV
              ? () => {
                  setGameState((prev) =>
                    prev
                      ? {
                          ...prev,
                          day: prev.maxDays,
                          timeRemaining: 1,
                        }
                      : prev
                  );
                  notify('DEV: Jumped to Day 40 (1 AP left) — click End Day to test finale!', 'ok');
                }
              : undefined
          }
          actionBar={
            <SidebarNav
              lang={lang}
              activeTab={activeTab}
              onSelectTab={(tab) => {
                playSfx('click');
                setActiveTab(tab);
              }}
              onRest={handleRest}
              canRest={gameState.timeRemaining >= 2}
              hasJob={Boolean(gameState.activeJob)}
              rentArrears={gameState.rentArrearsDays}
            />
          }
        />

      {statusMessage && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 pointer-events-none">
          <div
            role="status"
            aria-live="polite"
            className={`pointer-events-auto cursor-pointer animate-toast-pop w-full max-w-md px-5 py-4 rounded-2xl text-sm sm:text-base font-bold border-2 flex items-center gap-3.5 shadow-2xl backdrop-blur-md ${
              statusMessage.tone === 'warn'
                ? 'bg-rose-600/95 border-rose-200 text-white'
                : 'bg-slate-900/95 border-emerald-400 text-white'
            }`}
          >
            {statusMessage.tone === 'warn' ? (
              <AlertTriangle className="w-5 h-5 text-amber-200 shrink-0" />
            ) : (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            )}
            <span className="flex-1 leading-snug">{statusMessage.text}</span>
            <button
              type="button"
              aria-label="Dismiss notification"
              onClick={() => setStatusMessage(null)}
              className="text-xs font-bold p-1 rounded-lg bg-white/10 hover:bg-white/25 text-white cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

        {/* Compact Status Strip Directly Below Header */}
        <section className="win-panel px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2.5 text-xs">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setActiveTab('housing');
              }}
              className="win-panel-inset px-2.5 py-1 font-semibold text-slate-900 hover:border-rose-400 transition cursor-pointer"
            >
              🏠 {currentHousing.name}{' '}
              <span className="font-mono-num text-[11px] text-slate-500">
                ({usedStorage}/{maxStorage})
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setActiveTab('housing');
              }}
              title={lang === 'zh' ? '点击调整每日餐饮' : 'Click to change daily meal tier'}
              className="win-panel-inset px-2.5 py-1 font-semibold text-slate-800 hover:border-amber-400 transition cursor-pointer"
            >
              🍜 {currentMeal.label}
            </button>

            <button
              type="button"
              onClick={() => {
                playSfx('click');
                setActiveTab('housing');
              }}
              title={lang === 'zh' ? '点击调整日常通勤方式' : 'Click to change daily commute mode'}
              className="win-panel-inset px-2.5 py-1 font-semibold text-slate-800 hover:border-sky-400 transition cursor-pointer"
            >
              {gameState.lifestyle.transport === 'grab_taxi' ? '🚕' : '🚇'} {currentTransport.label}
            </button>

            <span className="win-panel-inset px-2.5 py-1 font-mono-num font-bold text-rose-600">
              -${nightlyExpenses.total}
              {t.perDay}
            </span>

            {(gameState.travelBlockedDays ?? 0) > 0 && (
              <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 border border-rose-300 font-semibold">
                🚫{' '}
                {lang === 'zh'
                  ? `禁跨区 (${gameState.travelBlockedDays}天)`
                  : `No Travel (${gameState.travelBlockedDays}d)`}
              </span>
            )}
            {(gameState.tradeBlockedDays ?? 0) > 0 && (
              <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                🚫{' '}
                {lang === 'zh'
                  ? `禁交易 (${gameState.tradeBlockedDays}天)`
                  : `No Trade (${gameState.tradeBlockedDays}d)`}
              </span>
            )}
            {gameState.activeJob &&
              gameState.characterId !== 'local_grad' &&
              (gameState.activeJob.missedShiftsStreak ?? 0) > 0 && (
                <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-900 border border-amber-300 font-semibold">
                  ⚠️{' '}
                  {lang === 'zh'
                    ? `缺勤 (${gameState.activeJob.missedShiftsStreak}/3)`
                    : `Missed Shifts (${gameState.activeJob.missedShiftsStreak}/3)`}
                </span>
              )}
            {!gameState.activeJob &&
              gameState.characterId !== 'local_grad' &&
              gameState.characterId !== 'intl_student' &&
              (gameState.unemployedDaysStreak ?? 0) > 0 && (
                <span className="px-2.5 py-1 rounded-lg bg-rose-100 text-rose-800 border border-rose-300 font-semibold">
                  🛂{' '}
                  {lang === 'zh'
                    ? `准证宽限 (${gameState.unemployedDaysStreak}/3天)`
                    : `Pass Grace (${gameState.unemployedDaysStreak}/3d)`}
                </span>
              )}
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <span className="text-[11px] font-medium text-slate-500 font-mono-num">
              {t.footerProgress} {dayProgressPct}%
            </span>
            <div className="w-24 sm:w-28 h-1.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-rose-600 to-teal-500 rounded-full transition-all"
                style={{ width: `${dayProgressPct}%` }}
              />
            </div>
          </div>
        </section>

        {/* Urgent Countdown Warnings (Pass Revocation / Rent Eviction / Missed Shifts) */}
        {((!gameState.activeJob &&
          gameState.characterId !== 'local_grad' &&
          gameState.characterId !== 'intl_student' &&
          (gameState.unemployedDaysStreak ?? 0) > 0) ||
          gameState.rentArrearsDays > 0 ||
          (gameState.activeJob &&
            gameState.characterId !== 'local_grad' &&
            (gameState.activeJob.missedShiftsStreak ?? 0) > 0)) && (
          <div className="space-y-1.5">
            {!gameState.activeJob &&
              gameState.characterId !== 'local_grad' &&
              gameState.characterId !== 'intl_student' &&
              (gameState.unemployedDaysStreak ?? 0) > 0 && (
                <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-900 flex items-center justify-between gap-2 shadow-sm">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                    <span>
                      {lang === 'zh'
                        ? `准证吊销倒计时：你已连续待业 ${gameState.unemployedDaysStreak}/3 天，还剩 ${Math.max(1, 3 - (gameState.unemployedDaysStreak ?? 0))} 天必须找到工作，否则工作准证将被吊销并遣返离境！`
                        : `Pass Revocation Countdown: Unemployed ${gameState.unemployedDaysStreak}/3 days — ${Math.max(1, 3 - (gameState.unemployedDaysStreak ?? 0))} day(s) left to get hired before your work pass is revoked & you are deported!`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('employment')}
                    className="px-2.5 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[11px] font-bold shrink-0 cursor-pointer"
                  >
                    {lang === 'zh' ? '去找工作' : 'Find Job'}
                  </button>
                </div>
              )}

            {gameState.rentArrearsDays > 0 && (
              <div className="rounded-xl border border-rose-300 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-900 flex items-center gap-2 shadow-sm">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>
                  {lang === 'zh'
                    ? `欠租退租倒计时：已连续欠租 ${gameState.rentArrearsDays}/3 天，还剩 ${Math.max(1, 3 - gameState.rentArrearsDays)} 天必须凑齐房租与日常开销，否则将被房东强制退租！`
                    : `Eviction Countdown: Rent unpaid ${gameState.rentArrearsDays}/3 days — ${Math.max(1, 3 - gameState.rentArrearsDays)} day(s) left to cover living costs before landlord eviction!`}
                </span>
              </div>
            )}

            {gameState.activeJob &&
              gameState.characterId !== 'local_grad' &&
              (gameState.activeJob.missedShiftsStreak ?? 0) > 0 && (
                <div className="rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-950 flex items-center justify-between gap-2 shadow-sm">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
                    <span>
                      {lang === 'zh'
                        ? `考勤解雇倒计时：已连续缺勤 ${gameState.activeJob.missedShiftsStreak}/3 天，再连续缺勤 ${Math.max(1, 3 - (gameState.activeJob.missedShiftsStreak ?? 0))} 天将被解雇！`
                        : `Job Dismissal Warning: Missed ${gameState.activeJob.missedShiftsStreak}/3 consecutive shifts — ${Math.max(1, 3 - (gameState.activeJob.missedShiftsStreak ?? 0))} more missed shift(s) will get you fired!`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('employment')}
                    className="px-2.5 py-1 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-[11px] font-bold shrink-0 cursor-pointer"
                  >
                    {lang === 'zh' ? '去上班' : 'Go Work'}
                  </button>
                </div>
              )}
          </div>
        )}

        {/* Selected Section Popup Modal on Top of Main Section */}
        {activeTab !== null && (
          <div
            className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-5"
            onClick={() => {
              setHousingGuideStep(null);
              if (activeTab === 'housing' && mainGuidePending) {
                setMainGuidePending(false);
                setMainGuideStep(0);
              }
              setActiveTab(null);
            }}
          >
            <div
              className="w-full max-w-6xl max-h-[90vh] win-panel overflow-hidden flex flex-col shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="win-titlebar px-5 py-3 flex items-center justify-between shrink-0 relative">
                <div className="font-bold text-sm sm:text-base">{t.nav[activeTab]}</div>
                <div className="relative">
                  {activeTab === 'housing' && housingGuideStep === 3 && (
                    <span className="guide-pointer-right" aria-hidden="true">
                      <svg className="w-8 h-8" viewBox="0 0 32 32" fill="none">
                        <path
                          d="M3 16h19m0 0l-9-9m9 9l-9 9"
                          stroke="#f59e0b"
                          strokeWidth="5.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M3 16h19m0 0l-9-9m9 9l-9 9"
                          stroke="#fef08a"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                  )}
                  <button
                    type="button"
                    aria-label={t.closeBtn}
                    onClick={() => {
                      setHousingGuideStep(null);
                      if (activeTab === 'housing' && mainGuidePending) {
                        setMainGuidePending(false);
                        setMainGuideStep(0);
                      }
                      setActiveTab(null);
                    }}
                    className={`bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-lg px-3 py-1 text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                      activeTab === 'housing' && housingGuideStep === 3
                        ? 'guide-target-flash bg-amber-400/25'
                        : ''
                    }`}
                  >
                    <X className="w-4 h-4" />
                    <span>{t.closeBtn}</span>
                  </button>

                  {activeTab === 'housing' && housingGuideStep === 3 && (
                    <div className="absolute right-0 top-full mt-2.5 z-50 w-60 sm:w-72 max-w-[calc(100vw-2.5rem)] rounded-2xl bg-slate-900 text-white border-2 border-amber-400 shadow-2xl p-3 text-left animate-toast-pop">
                      <div className="absolute -top-2 right-6 w-3.5 h-3.5 bg-slate-900 border-l-2 border-t-2 border-amber-400 rotate-45" />
                      <div className="text-[10px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                        {lang === 'zh' ? '新手引导 (4/4)' : 'Quick Guide (4/4)'}
                      </div>
                      <p className="text-xs leading-relaxed text-slate-100">
                        {lang === 'zh'
                          ? '初始设置确认完毕后，点击这里的「关闭」按钮即可正式开启你的第一天！'
                          : 'Once you finish reviewing your initial setup, click Close here to start Day 1!'}
                      </p>
                      <div className="mt-2.5 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setHousingGuideStep(null)}
                          className="px-2.5 py-1 rounded-lg bg-amber-400 hover:bg-amber-300 text-slate-950 text-[11px] font-bold cursor-pointer"
                        >
                          {lang === 'zh' ? '知道了 ✓' : 'Got it ✓'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <main className="p-3 sm:p-5 overflow-y-auto flex-1 bg-slate-50/70">
                {activeTab === 'map' && (
                  <SingaporeMapView
                    lang={lang}
                    state={gameState}
                    onTravel={handleTravel}
                    onLocationAction={handleLocationAction}
                    onHelpMysteryUncle={handleHelpMysteryUncle}
                    onIgnoreMysteryUncle={handleIgnoreMysteryUncle}
                    onResolveStreetEncounter={handleResolveStreetEncounter}
                    onJumpToSocial={() => setActiveTab('social')}
                    onJumpToMarket={() => setActiveTab('market')}
                  />
                )}
                {activeTab === 'market' && (
                  <MarketView lang={lang} state={gameState} onBuy={handleBuyItem} onSell={handleSellItem} />
                )}
                {activeTab === 'employment' && (
                  <EmploymentView
                    lang={lang}
                    state={gameState}
                    onWorkShift={handleWorkShift}
                    onQuitJob={handleQuitJob}
                    onApplyJob={handleApplyJob}
                    onDoSideGig={handleDoSideGig}
                  />
                )}
                {activeTab === 'inventory' && (
                  <InventoryView lang={lang} state={gameState} onJumpToMarket={() => setActiveTab('market')} />
                )}
                {activeTab === 'housing' && (
                  <HousingView
                    lang={lang}
                    state={gameState}
                    onUpgradeHousing={handleUpgradeHousing}
                    onBuyGear={handleBuyGear}
                    onUpdateLifestyle={handleUpdateLifestyle}
                    guideStep={housingGuideStep}
                    onChangeGuideStep={setHousingGuideStep}
                  />
                )}
                {activeTab === 'bank' && (
                  <BankView
                    lang={lang}
                    state={gameState}
                    onDeposit={handleDeposit}
                    onWithdraw={handleWithdraw}
                    onRepayDebt={handleRepayDebt}
                  />
                )}
                {activeTab === 'social' && (
                  <SocialView
                    lang={lang}
                    state={gameState}
                    onMeetNpc={handleMeetNpc}
                    onAskFavor={handleAskFavor}
                    onTravelTo={handleTravel}
                  />
                )}
                {activeTab === 'diary' && <DiaryView lang={lang} state={gameState} />}
                {activeTab === 'achievements' && <AchievementsView lang={lang} state={gameState} />}
              </main>
            </div>
          </div>
        )}
      </div>

      {showNightModal && gameState.lastNightSummary && !gameState.pendingEvent && (
        <NightSummaryModal
          lang={lang}
          summary={gameState.lastNightSummary}
          onClose={() => {
            setShowNightModal(false);
            setSunriseAnim({ id: Date.now(), day: gameState.day });
          }}
        />
      )}

      {sunriseAnim && (
        <div
          key={sunriseAnim.id}
          onClick={() => setSunriseAnim(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-slate-950/45 backdrop-blur-[2px] cursor-pointer animate-sunrise-backdrop"
        >
          <div className="relative w-full max-w-md h-64 rounded-3xl overflow-hidden border-2 border-amber-300/80 shadow-2xl animate-sunrise-sky flex flex-col items-center justify-center text-center">
            {/* Rotating anime sunbeams + rising golden sun */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center justify-center pointer-events-none">
              <div className="w-56 h-56 rounded-full animate-sun-rays opacity-35 bg-[conic-gradient(from_0deg,transparent_0deg,rgba(254,240,138,0.85)_12deg,transparent_24deg,transparent_45deg,rgba(254,240,138,0.85)_57deg,transparent_69deg,transparent_90deg,rgba(254,240,138,0.85)_102deg,transparent_114deg,transparent_135deg,rgba(254,240,138,0.85)_147deg,transparent_159deg,transparent_180deg,rgba(254,240,138,0.85)_192deg,transparent_204deg,transparent_225deg,rgba(254,240,138,0.85)_237deg,transparent_249deg,transparent_270deg,rgba(254,240,138,0.85)_282deg,transparent_294deg,transparent_315deg,rgba(254,240,138,0.85)_327deg,transparent_339deg)]" />
              <div className="absolute w-24 h-24 rounded-full bg-gradient-to-b from-yellow-100 via-amber-300 to-orange-400 shadow-[0_0_45px_rgba(253,224,71,0.95)] animate-sun-orb" />
            </div>

            {/* Singapore skyline silhouette */}
            <svg
              viewBox="0 0 400 72"
              className="absolute bottom-0 inset-x-0 w-full h-16 text-slate-950/90 pointer-events-none"
              preserveAspectRatio="none"
            >
              <path
                fill="currentColor"
                d="M0,72 L0,52 L18,52 L18,38 L34,38 L34,54 L52,54 L52,32 L72,32 L72,50 L96,50 L96,42 L116,42 L116,52 L144,52 L148,18 L162,18 L165,52 L176,52 L180,18 L194,18 L197,52 L208,52 L212,18 L226,18 L229,52 L245,52 L245,36 L266,36 L266,54 L288,54 L288,28 L308,28 L308,52 L334,52 L334,40 L360,40 L360,55 L382,55 L382,44 L400,44 L400,72 Z"
              />
              {/* MBS SkyPark boat deck */}
              <path
                fill="currentColor"
                d="M140,17 Q188,8 236,17 L232,22 L144,22 Z"
              />
            </svg>

            {/* Anime Day Banner */}
            <div className="relative z-10 -mt-6 px-6 animate-sunrise-text">
              <div className="text-[11px] font-bold uppercase tracking-[0.25em] text-amber-100 drop-shadow">
                {lang === 'zh' ? '新加坡崭新的一天' : 'A NEW MORNING IN SINGAPORE'}
              </div>
              <div className="text-3xl sm:text-4xl font-black text-white drop-shadow-[0_3px_12px_rgba(15,23,42,0.55)] mt-1">
                {lang === 'zh' ? `第 ${sunriseAnim.day} 天` : `DAY ${sunriseAnim.day}`}
              </div>
            </div>
          </div>
        </div>
      )}

      {gameState.pendingInterview && (
        <InterviewModal
          lang={lang}
          interview={gameState.pendingInterview}
          onAnswer={(optId) => {
            playSfx('click');
            commitState(resolveInterviewAnswer(gameState, optId, Math.random, lang));
          }}
          onNegotiate={(tryRaise) => {
            const next = finalizeInterviewOffer(gameState, tryRaise, Math.random, lang);
            playSfx(next.pendingInterview?.passed ? 'cashIn' : 'warning');
            commitState(next);
          }}
          onClose={() => {
            const msg = gameState.pendingInterview?.resultMessage;
            const cleared = { ...gameState, pendingInterview: null };
            commitState(msg ? appendDiaryLog(cleared, 'job', msg) : cleared);
          }}
        />
      )}

      {showFullApEndConfirm && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3"
          onClick={() => setShowFullApEndConfirm(false)}
        >
          <div
            className="w-full max-w-md win-panel overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="win-titlebar px-5 py-3 flex items-center justify-between">
              <div className="font-bold text-sm flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-400" />
                <span>
                  {lang === 'zh'
                    ? '行动力尚未消耗，确认结束今天？'
                    : 'End Day with Full AP?'}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setShowFullApEndConfirm(false)}
                className="text-xs text-slate-300 hover:text-white cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-slate-700 leading-relaxed win-panel-inset p-3.5">
                {lang === 'zh'
                  ? `你今天还剩满格 ${gameState.timeRemaining}/${gameState.maxTimePerDay} 点行动力尚未消耗！确定不先上班打卡、出行或安排活动就直接结束这一天吗？`
                  : `You still have all ${gameState.timeRemaining}/${gameState.maxTimePerDay} AP remaining today! Are you sure you want to end the day without taking any actions?`}
              </p>
              <div className="flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    playSfx('click');
                    setShowFullApEndConfirm(false);
                  }}
                  className="win-btn px-4 py-2 text-xs sm:text-sm font-semibold text-slate-700 cursor-pointer"
                >
                  {lang === 'zh' ? '继续行动' : 'Keep Playing'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowFullApEndConfirm(false);
                    executeEndDay();
                  }}
                  className="win-btn-primary px-4 py-2 text-xs sm:text-sm font-bold cursor-pointer"
                >
                  {lang === 'zh' ? '确认结束今天' : 'End Day Anyway'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {gameState.pendingEvent && (
        <EventModal
          key={gameState.pendingEvent.eventId}
          lang={lang}
          event={gameState.pendingEvent}
          queuedCount={gameState.queuedEvents?.length ?? 0}
          onSelectChoice={(choiceId) => {
            const next = resolveEventChoice(gameState, choiceId, lang);
            if (next.cash > gameState.cash) playSfx('cashIn');
            else if (next.cash < gameState.cash) playSfx('cashOut');
            else playSfx('click');
            commitState(next);
          }}
          onCloseResolved={() => {
            const title = gameState.pendingEvent?.title ?? '';
            const narrative = gameState.pendingEvent?.resolvedOutcome?.narrative ?? '';
            const [nextQueued, ...restQueue] = gameState.queuedEvents ?? [];
            const baseCleared = {
              ...gameState,
              pendingEvent: null,
              queuedEvents: restQueue,
            };
            const refreshedNext = nextQueued
              ? (() => {
                  const evDef = GAME_EVENTS.find((e) => e.id === nextQueued.eventId);
                  return evDef ? buildEventModal(baseCleared, evDef, lang) : nextQueued;
                })()
              : null;
            const cleared = {
              ...baseCleared,
              pendingEvent: refreshedNext,
            };
            commitState(appendDiaryLog(cleared, 'event', `${title}: ${narrative}`));
          }}
        />
      )}

      {workAnim && (
        <div
          key={workAnim.id}
          onClick={() => {
            notify(workAnim.text, 'ok');
            setWorkAnim(null);
          }}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] cursor-pointer"
        >
          <div className="animate-work-hustle bg-gradient-to-br from-slate-900 via-slate-800 to-teal-950 text-white border-2 border-amber-400/80 rounded-3xl px-8 py-6 shadow-2xl text-center max-w-sm w-full space-y-2.5">
            <div className="flex items-center justify-center gap-3 text-5xl sm:text-6xl select-none">
              <span className="animate-bounce">🔥</span>
              <span className="animate-work-symbol">💼</span>
              <span className="animate-bounce">⚡</span>
            </div>
            <div className="text-lg sm:text-xl font-extrabold tracking-wide text-amber-300">
              {lang === 'zh' ? '全力搬砖中！' : 'HUSTLING HARD!'}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
              {workAnim.text}
            </p>
          </div>
        </div>
      )}

      {travelAnim && (
        <div
          key={travelAnim.id}
          onClick={() => {
            notify(travelAnim.text, 'ok');
            setTravelAnim(null);
          }}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-900/30 backdrop-blur-[2px] cursor-pointer"
        >
          <div
            className={`animate-work-hustle text-white border-2 rounded-3xl px-7 py-6 shadow-2xl text-center max-w-sm w-full space-y-3 ${
              travelAnim.isGrab
                ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-green-950 border-emerald-400/85'
                : 'bg-gradient-to-br from-slate-900 via-slate-800 to-rose-950 border-teal-400/80'
            }`}
          >
            <div
              className={`text-base sm:text-lg font-extrabold tracking-wide flex items-center justify-center gap-2 ${
                travelAnim.isGrab ? 'text-emerald-300' : 'text-teal-300'
              }`}
            >
              {travelAnim.isGrab && (
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/25 border border-emerald-400/50 text-emerald-200">
                  GrabCar
                </span>
              )}
              <span>
                {lang === 'zh'
                  ? travelAnim.isGrab
                    ? '专车疾驰前往中！'
                    : '地铁全速前往中！'
                  : travelAnim.isGrab
                  ? 'GRAB ON THE WAY!'
                  : 'MRT IN TRANSIT!'}
              </span>
            </div>

            <div className="relative py-2 px-3">
              {travelAnim.isGrab ? (
                <div className="relative rounded-xl bg-slate-950/75 border border-emerald-500/30 px-2 py-2 overflow-hidden">
                  <div className="absolute inset-x-2 top-1/2 -translate-y-1/2 border-b-2 border-dashed border-amber-300/60 pointer-events-none" />
                  <div className="relative h-10 overflow-hidden flex items-center">
                    <span className="animate-grab-cruise inline-flex items-center gap-1 text-3xl sm:text-4xl select-none">
                      <span>🚕</span>
                      <span className="text-xl opacity-80">💨</span>
                    </span>
                  </div>
                </div>
              ) : (
                <>
                  <div className="h-1 w-full border-b-2 border-dashed border-teal-400/60" />
                  <div className="relative h-10 overflow-hidden -mt-6">
                    <span className="animate-transit-glide inline-block text-3xl sm:text-4xl select-none">
                      🚇
                    </span>
                  </div>
                </>
              )}
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-200 mt-1.5">
                <span className="truncate max-w-[44%]">📍 {travelAnim.fromName}</span>
                <span className={travelAnim.isGrab ? 'text-emerald-400' : 'text-teal-400'}>→</span>
                <span className="truncate max-w-[44%] text-amber-300">🏁 {travelAnim.toName}</span>
              </div>
            </div>

            <p className="text-xs font-medium text-slate-200 leading-snug">{travelAnim.text}</p>
          </div>
        </div>
      )}

      {npcAnim && (
        <div
          key={npcAnim.id}
          onClick={() => {
            notify(npcAnim.text, 'ok');
            setNpcAnim(null);
          }}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-900/45 backdrop-blur-sm cursor-pointer scene-3d-perspective"
        >
          <div
            className={`animate-barrage-3d text-white border-2 rounded-3xl overflow-hidden shadow-2xl text-center max-w-sm w-full ${
              npcAnim.isFavor
                ? 'bg-gradient-to-br from-emerald-950 via-slate-900 to-teal-950 border-emerald-400/80'
                : 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 border-amber-300/80'
            }`}
          >
            {npcAnim.imgSrc ? (
              <div className="relative h-52 overflow-hidden">
                <img
                  src={npcAnim.imgSrc}
                  alt={npcAnim.name || npcAnim.title}
                  onError={() => {
                    const fallback = `/npcs/${npcAnim.npcId}.jpg`;
                    if (npcAnim.isFavor && npcAnim.imgSrc !== fallback) {
                      setNpcAnim((prev) => (prev ? { ...prev, imgSrc: fallback } : prev));
                    } else {
                      setNpcAnim((prev) => (prev ? { ...prev, imgSrc: null } : prev));
                    }
                  }}
                  className="w-full h-full object-cover animate-marina-kenburns select-none"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/15 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 text-2xl drop-shadow">{npcAnim.emoji}</div>
              </div>
            ) : (
              <div className="pt-6 flex items-center justify-center gap-3 text-5xl select-none">
                <span className="animate-bounce">{npcAnim.avatar}</span>
                <span className="animate-work-symbol">{npcAnim.emoji}</span>
              </div>
            )}
            <div className="px-6 py-4 space-y-1.5">
              <div className="text-lg font-extrabold tracking-wide text-amber-300">
                {npcAnim.title}
              </div>
              {npcAnim.name && (
                <div className="text-xs font-bold text-teal-300 uppercase tracking-wider">
                  {npcAnim.name}
                </div>
              )}
              <p className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
                {npcAnim.text}
              </p>
            </div>
          </div>
        </div>
      )}

      {arrivalAnim && (
        <div
          key={arrivalAnim.id}
          onClick={() => setArrivalAnim(null)}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-gradient-to-br from-slate-900/55 via-teal-950/45 to-rose-950/45 backdrop-blur-md cursor-pointer"
        >
          <div className="win-panel overflow-hidden shadow-[0_24px_64px_-12px_rgba(15,23,42,0.38)] border border-white/70 text-center max-w-md w-full animate-toast-pop">
            <div className="win-titlebar-teal px-5 py-3 flex items-center justify-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-teal-50">
                {lang === 'zh' ? '第 1 天 · 狮城启程' : 'DAY 1 · ARRIVAL IN SINGAPORE'}
              </span>
            </div>
            <div className="w-full overflow-hidden border-b border-slate-200">
              <img
                src={
                  arrivalAnim.characterId === 'local_grad'
                    ? '/arrival_local_grad.jpg'
                    : arrivalAnim.characterId === 'malaysian'
                    ? '/arrival_causeway.jpg'
                    : '/arrival_changi.jpg'
                }
                alt={
                  arrivalAnim.characterId === 'local_grad'
                    ? 'Moving out from HDB corridor'
                    : arrivalAnim.characterId === 'malaysian'
                    ? 'Crossing the Johor-Singapore Causeway'
                    : 'Jewel Changi Airport Rain Vortex'
                }
                className="w-full aspect-[2/1] object-cover"
              />
            </div>
            <div className="px-7 py-6 space-y-3.5 bg-gradient-to-b from-amber-50/70 via-stone-50 to-teal-50/80">
              <div className="flex items-center justify-center gap-3.5">
                <PersonaAvatar
                  characterId={arrivalAnim.characterId}
                  alt={arrivalAnim.playerName}
                  size="md"
                />
                <div className="text-4xl select-none animate-arrival-glide">
                  {arrivalAnim.characterId === 'local_grad'
                    ? '🔑'
                    : arrivalAnim.characterId === 'malaysian'
                    ? '🚌'
                    : '✈️'}
                </div>
                <span className="text-3xl select-none">🦁</span>
              </div>
              <div className="text-xl font-extrabold tracking-tight text-slate-900">
                {arrivalAnim.characterId === 'local_grad'
                  ? lang === 'zh'
                    ? '拿到钥匙，开启独立生活！'
                    : 'Keys in Hand — Solo Life Begins!'
                  : arrivalAnim.characterId === 'malaysian'
                  ? lang === 'zh'
                    ? '跨越柔佛长堤，抵达狮城！'
                    : 'Across the Causeway into Singapore!'
                  : lang === 'zh'
                  ? '落地樟宜机场，踏上狮城！'
                  : 'Touchdown at Changi Airport!'}
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {lang === 'zh'
                  ? `${arrivalAnim.playerName}，你的 40 天新加坡生存挑战正式开始。先确认一下初始住宿与生活预算吧！`
                  : `Welcome, ${arrivalAnim.playerName}! Your 40-day Singapore survival journey starts now. Review your initial room & lifestyle setup first.`}
              </p>
              <div className="pt-2">
                <span className="win-btn-primary inline-flex items-center px-4 py-1.5 text-xs font-bold">
                  {lang === 'zh' ? '点击任意处开始第 1 天 →' : 'Click anywhere to begin Day 1 →'}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {napAnim && (
        <div
          key={napAnim.id}
          onClick={() => {
            notify(napAnim.text, 'ok');
            setNapAnim(null);
          }}
          className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/35 backdrop-blur-[2px] cursor-pointer"
        >
          <div className="animate-work-hustle bg-gradient-to-br from-indigo-950 via-slate-900 to-teal-950 text-white border-2 border-indigo-400/75 rounded-3xl px-8 py-6 shadow-2xl text-center max-w-sm w-full space-y-2.5">
            <div className="flex items-center justify-center gap-3 text-5xl select-none">
              <span className="animate-bounce">🛏️</span>
              <span className="animate-work-symbol">😴</span>
              <span className="animate-pulse">💤</span>
            </div>
            <div className="text-lg font-extrabold tracking-wide text-indigo-300">
              {lang === 'zh' ? '回房充电小憩中...' : 'POWER NAPPING...'}
            </div>
            <p className="text-xs sm:text-sm font-semibold text-slate-100 leading-snug">
              {napAnim.text}
            </p>
          </div>
        </div>
      )}

      {activityAnim && (
        <LocationActivity3DModal
          key={activityAnim.id}
          lang={lang}
          actionId={activityAnim.actionId}
          title={activityAnim.title}
          districtName={activityAnim.districtName}
          text={activityAnim.text}
          onDismiss={() => {
            notify(activityAnim.text, 'ok');
            setActivityAnim(null);
          }}
        />
      )}

      {achievementQueue.length > 0 && (
        <div className="fixed top-4 right-4 z-[70] max-w-sm w-[calc(100vw-2rem)] pointer-events-auto animate-toast-pop">
          {(() => {
            const ach = achievementQueue[0];
            const isLegendary = ach.tier === 'legendary';
            return (
              <div
                className={`cursor-pointer rounded-2xl border-2 px-4 py-3.5 shadow-2xl backdrop-blur-md flex items-start gap-3 ${
                  isLegendary
                    ? 'bg-gradient-to-r from-amber-950 via-amber-900 to-stone-900 border-amber-400 text-amber-50'
                    : 'bg-slate-900/95 border-amber-300/80 text-white'
                }`}
              >
                <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/40 flex items-center justify-center text-xl shrink-0">
                  {ach.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    <Trophy className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {isLegendary ? t.achievementLegendaryBadge : t.achievementBadge}
                    </span>
                  </div>
                  <div className="font-bold text-sm leading-snug mt-0.5">{ach.title}</div>
                  <p className="text-[11px] text-slate-200/90 mt-0.5 line-clamp-2">
                    {ach.description}
                  </p>
                </div>
                <button
                  type="button"
                  data-achievement-close="true"
                  aria-label="Dismiss achievement"
                  onClick={() => setAchievementQueue((prev) => prev.slice(1))}
                  className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })()}
        </div>
      )}
      {import.meta.env.DEV && (
        <DevAdminConsole
          gameState={gameState}
          lang={lang}
          onUpdateState={(updater) =>
            setGameState((prev) => (prev ? updater(prev) : prev))
          }
        />
      )}
    </div>
  );
}
