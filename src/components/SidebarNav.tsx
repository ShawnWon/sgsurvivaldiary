import React, { useState } from 'react';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { NavTab } from '../types/game';
import {
  Map,
  ShoppingBag,
  Briefcase,
  Package,
  Home,
  Landmark,
  Users,
  BookOpen,
  BedDouble,
  Compass,
  X,
  Trophy,
} from 'lucide-react';

interface SidebarNavProps {
  lang: Language;
  activeTab: NavTab | null;
  onSelectTab: (tab: NavTab | null) => void;
  onRest: () => void;
  canRest: boolean;
  hasJob: boolean;
  rentArrears: number;
}

const NAV_IDS: { id: NavTab; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'map', icon: Map },
  { id: 'market', icon: ShoppingBag },
  { id: 'employment', icon: Briefcase },
  { id: 'inventory', icon: Package },
  { id: 'housing', icon: Home },
  { id: 'bank', icon: Landmark },
  { id: 'social', icon: Users },
  { id: 'diary', icon: BookOpen },
  { id: 'achievements', icon: Trophy },
];

export const SidebarNav: React.FC<SidebarNavProps> = ({
  lang,
  activeTab,
  onSelectTab,
  onRest,
  canRest,
  hasJob,
  rentArrears,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const t = UI_STRINGS[lang];

  const handlePick = (tab: NavTab) => {
    onSelectTab(tab);
    setMenuOpen(false);
  };

  return (
    <>
      {/* Two Pill Buttons Between Title and Stats Grid */}
      <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2.5">
        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          className={`group relative px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold tracking-wide flex items-center gap-2 cursor-pointer ${
            menuOpen ? 'win-btn-primary shadow-md' : 'cta-clickbait'
          }`}
        >
          {menuOpen ? (
            <X className="w-4 h-4" />
          ) : (
            <Compass className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
          )}
          <span>{t.menuBtn}</span>
          {!menuOpen && !activeTab && (
            <span className="relative flex h-2.5 w-2.5 ml-0.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-300 opacity-85" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-amber-300 border border-white/70" />
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={onRest}
          className={`win-btn px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2 shadow-md cursor-pointer ${
            !canRest ? 'opacity-55' : ''
          }`}
        >
          <BedDouble className="w-4 h-4 text-teal-600" />
          <span>{t.powerNap}</span>
        </button>
      </div>

      {/* Menu Popup Modal */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/45 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
          onClick={() => setMenuOpen(false)}
        >
          <div
            className="w-full max-w-md max-h-[88vh] flex flex-col win-panel overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="win-titlebar px-5 py-3 flex items-center justify-between shrink-0">
              <div className="font-bold text-sm sm:text-base flex items-center gap-2">
                <Compass className="w-4 h-4 text-rose-400" />
                <span>{t.menuBtn}</span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="bg-white/10 hover:bg-white/20 text-white rounded-lg p-1 transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-5 space-y-3 overflow-y-auto">
              <nav className="grid grid-cols-1 gap-2">
                {NAV_IDS.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handlePick(item.id)}
                      className={`px-4 py-3 rounded-xl text-left text-sm font-semibold flex items-center gap-3 border cursor-pointer transition-all ${
                        active
                          ? 'bg-gradient-to-r from-rose-600 to-rose-500 text-white border-rose-600 shadow-sm'
                          : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-slate-300 hover:shadow-sm'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-white' : 'text-slate-600'}`} />
                      <span>{t.nav[item.id]}</span>
                      {item.id === 'employment' && !hasJob && (
                        <span className="ml-auto text-[10px] px-1.5 py-0.5 bg-amber-100 text-amber-800 font-bold rounded-full shrink-0">
                          {t.hireBadge}
                        </span>
                      )}
                      {item.id === 'bank' && rentArrears > 0 && (
                        <span className="ml-auto text-[10px] px-1.5 py-0.5 bg-rose-100 text-rose-700 font-bold rounded-full shrink-0">
                          {t.dueBadge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="text-xs text-slate-500 pt-2.5 border-t border-slate-100">
                {t.sidebarTip}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
