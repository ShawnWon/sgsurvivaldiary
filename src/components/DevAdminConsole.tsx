import { useEffect, useState } from 'react';
import { Bug, X, Sparkles, Zap } from 'lucide-react';
import { GAME_EVENTS } from '../data/events';
import { buildEventModal } from '../engine/eventEngine';
import { calculateSocialNetworkScore } from '../engine/characterEngine';
import type { Language } from '../i18n/ui';
import type { GameState, PlayerStats } from '../types/game';

interface DevAdminConsoleProps {
  gameState: GameState;
  lang: Language;
  onUpdateState: (updater: (prev: GameState) => GameState) => void;
}

export function DevAdminConsole({
  gameState,
  lang,
  onUpdateState,
}: DevAdminConsoleProps) {
  const [open, setOpen] = useState(false);
  const [eventFilter, setEventFilter] = useState('');
  const [devNotice, setDevNotice] = useState<string | null>(null);
  const [selectedEventId, setSelectedEventId] = useState('ev_meet_dr_wei_legend');

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  if (!import.meta.env.DEV) return null;

  const setStat = (key: keyof PlayerStats, value: number) => {
    onUpdateState((prev) => ({
      ...prev,
      stats: {
        ...prev.stats,
        [key]: Number.isFinite(value) ? value : 0,
      },
    }));
  };

  const socialScore = calculateSocialNetworkScore(gameState);

  const filteredEvents = [...GAME_EVENTS]
    .sort((a, b) => a.id.localeCompare(b.id))
    .filter((e) => {
      if (!eventFilter.trim()) return true;
      const q = eventFilter.toLowerCase();
      return e.id.toLowerCase().includes(q) || e.title.toLowerCase().includes(q);
    });

  const triggerEvent = (eventId: string) => {
    const ev = GAME_EVENTS.find((e) => e.id === eventId);
    if (!ev) return;
    onUpdateState((prev) => ({
      ...prev,
      pendingEvent: buildEventModal(prev, ev, lang),
    }));
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        title="Open Dev Admin Console (Ctrl+Shift+D)"
        className="fixed bottom-4 right-4 z-[80] flex items-center gap-1.5 px-3 py-2 rounded-full bg-slate-900/90 hover:bg-slate-800 text-amber-300 border border-amber-400/50 shadow-xl text-xs font-mono font-bold cursor-pointer backdrop-blur-sm"
      >
        <Bug className="w-3.5 h-3.5" />
        <span>DEV</span>
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-[80] w-[360px] max-w-[calc(100vw-2rem)] max-h-[82vh] flex flex-col rounded-2xl bg-slate-950/95 text-slate-100 border border-amber-400/50 shadow-2xl backdrop-blur-md font-mono text-xs overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2 text-amber-300 font-bold">
          <Bug className="w-4 h-4" />
          <span>DEV ADMIN CONSOLE</span>
          <span className="text-[10px] font-normal text-slate-400">(Ctrl+Shift+D)</span>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="p-1 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Body */}
      <div className="p-3.5 space-y-4 overflow-y-auto">
        {/* Quick Presets */}
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() =>
              onUpdateState((prev) => ({
                ...prev,
                cash: prev.cash + 5000,
                timeRemaining: prev.maxTimePerDay,
                stats: {
                  health: 100,
                  energy: 100,
                  stress: 0,
                  happiness: 100,
                  skills: prev.skillsCap ?? 100,
                  reputation: prev.reputationCap ?? 100,
                },
              }))
            }
            className="px-2 py-1 rounded bg-emerald-600/80 hover:bg-emerald-500 text-white font-semibold cursor-pointer flex items-center gap-1"
          >
            <Zap className="w-3 h-3" /> Max Stats +$5k
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdateState((prev) => ({
                ...prev,
                npcs: Object.fromEntries(
                  Object.entries(prev.npcs).map(([id, n]) => [
                    id,
                    { ...n, unlocked: true, relationship: 90, metCount: Math.max(n.metCount, 5) },
                  ])
                ),
              }))
            }
            className="px-2 py-1 rounded bg-indigo-600/80 hover:bg-indigo-500 text-white font-semibold cursor-pointer flex items-center gap-1"
          >
            <Sparkles className="w-3 h-3" /> Unlock All NPCs (90)
          </button>
          <button
            type="button"
            onClick={() =>
              onUpdateState((prev) => ({
                ...prev,
                timeRemaining: 12,
              }))
            }
            className="px-2 py-1 rounded bg-amber-600/80 hover:bg-amber-500 text-white font-semibold cursor-pointer"
          >
            Refill AP (12)
          </button>
        </div>

        {/* Core Stats */}
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5 font-bold">
            Attributes (Social Index: {socialScore})
          </div>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                ['health', 'Health', 100],
                ['energy', 'Energy', 100],
                ['stress', 'Stress', 100],
                ['happiness', 'Happiness', 100],
                ['skills', 'Skills', gameState.skillsCap ?? 100],
                ['reputation', 'Reputation', gameState.reputationCap ?? 100],
              ] as const
            ).map(([key, label, cap]) => (
              <label key={key} className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
                <span className="text-slate-300">{label}</span>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={Math.round(gameState.stats[key])}
                    onChange={(e) => setStat(key, Number(e.target.value))}
                    className="w-14 bg-slate-800 text-right text-amber-200 rounded px-1.5 py-0.5 border border-slate-700 focus:outline-none focus:border-amber-400"
                  />
                  <span className="text-[10px] text-slate-500">/{cap}</span>
                </div>
              </label>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
              <span className="text-slate-400">Skill Cap</span>
              <input
                type="number"
                value={gameState.skillsCap ?? 100}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    skillsCap: Math.max(100, Number(e.target.value) || 100),
                  }))
                }
                className="w-16 bg-slate-800 text-right text-cyan-300 rounded px-1.5 py-0.5 border border-slate-700"
              />
            </label>
            <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
              <span className="text-slate-400">Rep Cap</span>
              <input
                type="number"
                value={gameState.reputationCap ?? 100}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    reputationCap: Math.max(100, Number(e.target.value) || 100),
                  }))
                }
                className="w-16 bg-slate-800 text-right text-cyan-300 rounded px-1.5 py-0.5 border border-slate-700"
              />
            </label>
          </div>
        </div>

        {/* Finances & Time */}
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5 font-bold">
            Finances & Time
          </div>
          <div className="grid grid-cols-2 gap-2">
            <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
              <span className="text-slate-300">Cash $</span>
              <input
                type="number"
                value={Math.round(gameState.cash)}
                onChange={(e) =>
                  onUpdateState((prev) => ({ ...prev, cash: Number(e.target.value) || 0 }))
                }
                className="w-20 bg-slate-800 text-right text-emerald-300 rounded px-1.5 py-0.5 border border-slate-700"
              />
            </label>
            <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
              <span className="text-slate-300">Bank $</span>
              <input
                type="number"
                value={Math.round(gameState.bankSavings)}
                onChange={(e) =>
                  onUpdateState((prev) => ({ ...prev, bankSavings: Number(e.target.value) || 0 }))
                }
                className="w-20 bg-slate-800 text-right text-emerald-300 rounded px-1.5 py-0.5 border border-slate-700"
              />
            </label>
            <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
              <span className="text-slate-300">Debt $</span>
              <input
                type="number"
                value={Math.round(gameState.debt)}
                onChange={(e) =>
                  onUpdateState((prev) => ({ ...prev, debt: Math.max(0, Number(e.target.value) || 0) }))
                }
                className="w-20 bg-slate-800 text-right text-rose-300 rounded px-1.5 py-0.5 border border-slate-700"
              />
            </label>
            <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
              <span className="text-slate-300">Day</span>
              <input
                type="number"
                min={1}
                max={40}
                value={gameState.day}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    day: Math.min(40, Math.max(1, Number(e.target.value) || 1)),
                  }))
                }
                className="w-16 bg-slate-800 text-right text-amber-200 rounded px-1.5 py-0.5 border border-slate-700"
              />
            </label>
            <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
              <span className="text-slate-300">AP</span>
              <input
                type="number"
                min={0}
                max={24}
                value={gameState.timeRemaining}
                onChange={(e) =>
                  onUpdateState((prev) => ({
                    ...prev,
                    timeRemaining: Math.max(0, Number(e.target.value) || 0),
                  }))
                }
                className="w-16 bg-slate-800 text-right text-amber-200 rounded px-1.5 py-0.5 border border-slate-700"
              />
            </label>
            {gameState.activeJob && (
              <label className="flex items-center justify-between bg-slate-900 rounded-lg px-2 py-1.5 border border-slate-800">
                <span className="text-slate-300">Job Days</span>
                <input
                  type="number"
                  min={0}
                  value={gameState.activeJob.daysWorked}
                  onChange={(e) =>
                    onUpdateState((prev) =>
                      prev.activeJob
                        ? {
                            ...prev,
                            activeJob: {
                              ...prev.activeJob,
                              daysWorked: Math.max(0, Number(e.target.value) || 0),
                            },
                          }
                        : prev
                    )
                  }
                  className="w-16 bg-slate-800 text-right text-amber-200 rounded px-1.5 py-0.5 border border-slate-700"
                />
              </label>
            )}
          </div>
        </div>

        {/* Trigger Any Event */}
        <div>
          <div className="text-[10px] uppercase tracking-wider text-slate-400 mb-1.5 font-bold">
            Trigger Event
          </div>
          <div className="flex gap-1.5 mb-1.5">
            <button
              type="button"
              onClick={() => triggerEvent('ev_meet_dr_wei_legend')}
              className="flex-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 cursor-pointer"
            >
              Dr. Wei
            </button>
            <button
              type="button"
              onClick={() => triggerEvent('ev_meet_minister_tan')}
              className="flex-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 cursor-pointer"
            >
              Minister Tan
            </button>
          </div>
          <div className="grid grid-cols-4 gap-1 mb-1.5">
            {(
              [
                ['street_lady_gaga_hawker', 'Lady Gaga'],
                ['street_lhl_granddaughter', 'LHL'],
                ['street_otter_crossing', 'Otters'],
                ['street_kopi_uncle_chess', 'Chess'],
              ] as const
            ).map(([encId, label]) => (
              <button
                key={encId}
                type="button"
                onClick={() => {
                  onUpdateState((prev) => ({
                    ...prev,
                    dailyStreetEncounter: { id: encId, location: prev.currentLocation },
                    wanderingNpcLocation:
                      prev.wanderingNpcLocation === prev.currentLocation
                        ? undefined
                        : prev.wanderingNpcLocation,
                    actionsDoneToday: prev.actionsDoneToday.filter(
                      (id) => id !== 'resolved_street_encounter'
                    ),
                  }));
                  setDevNotice(`✓ ${label} spawned! Go to Map → click "Street Encounter"`);
                }}
                className="px-1.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 cursor-pointer truncate"
              >
                {label}
              </button>
            ))}
          </div>
          {devNotice && (
            <div className="mb-1.5 px-2 py-1 rounded bg-emerald-950/90 border border-emerald-500/50 text-emerald-300 text-[11px]">
              {devNotice}
            </div>
          )}
          <input
            type="text"
            placeholder="Filter events by id or title..."
            value={eventFilter}
            onChange={(e) => {
              const val = e.target.value;
              setEventFilter(val);
              const q = val.toLowerCase().trim();
              const firstMatch = [...GAME_EVENTS]
                .sort((a, b) => a.id.localeCompare(b.id))
                .find(
                  (ev) =>
                    !q ||
                    ev.id.toLowerCase().includes(q) ||
                    ev.title.toLowerCase().includes(q)
                );
              if (firstMatch) setSelectedEventId(firstMatch.id);
            }}
            className="w-full mb-1.5 bg-slate-900 text-slate-100 rounded px-2 py-1 border border-slate-700 focus:outline-none focus:border-amber-400"
          />
          <div className="flex gap-1.5 mb-1.5">
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="flex-1 min-w-0 bg-slate-900 text-slate-100 rounded px-2 py-1 border border-slate-700"
            >
              {filteredEvents.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.id} — {ev.title}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => triggerEvent(selectedEventId)}
              className="px-2.5 py-1 rounded bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold cursor-pointer shrink-0"
            >
              Fire
            </button>
          </div>
          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => {
                if (filteredEvents.length === 0) return;
                const pick = filteredEvents[Math.floor(Math.random() * filteredEvents.length)];
                setSelectedEventId(pick.id);
                triggerEvent(pick.id);
              }}
              className="flex-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-amber-300 border border-slate-700 cursor-pointer"
            >
              Random ({filteredEvents.length})
            </button>
            <button
              type="button"
              onClick={() =>
                onUpdateState((prev) => ({
                  ...prev,
                  seenEventIds: [],
                }))
              }
              className="flex-1 px-2 py-1 rounded bg-slate-800 hover:bg-slate-700 text-rose-300 border border-slate-700 cursor-pointer"
            >
              Clear Seen ({gameState.seenEventIds.length})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
