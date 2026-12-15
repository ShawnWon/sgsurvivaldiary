import React from 'react';
import type { Language } from '../i18n/ui';

interface LocationActivity3DModalProps {
  lang: Language;
  actionId: string;
  title: string;
  districtName: string;
  text: string;
  onDismiss: () => void;
}

const PHOTO_SCENES: Record<string, string> = {
  mb_promenade: '/activities/mb_promenade.jpg',
  je_hawker: '/activities/je_hawker.jpg',
  je_warehouse_temp: '/activities/je_warehouse_temp.jpg',
  wd_causeway_trip: '/activities/wd_causeway_trip.jpg',
  wd_kopitiam: '/activities/wd_kopitiam.jpg',
  cl_study_hub: '/activities/cl_study_hub.jpg',
  cl_supper: '/activities/cl_supper.jpg',
  li_remit_clinic: '/activities/li_remit_clinic.jpg',
  li_teh_tarik: '/activities/li_teh_tarik.jpg',
  bg_library: '/activities/bg_library.jpg',
  bg_street_stroll: '/activities/bg_street_stroll.jpg',
  or_cafe: '/activities/or_cafe.jpg',
  or_brand_showcase: '/activities/or_brand_showcase.jpg',
  ct_temple: '/activities/ct_temple.jpg',
  ct_hawker: '/activities/ct_hawker.jpg',
  rp_networking: '/activities/rp_networking.jpg',
  rp_mom_centre: '/activities/rp_mom_centre.jpg',
  mb_summit: '/activities/mb_summit.jpg',
  pl_remit_cafe: '/activities/pl_remit_cafe.jpg',
  pl_cowork: '/activities/pl_cowork.jpg',
  gy_supper: '/activities/gy_supper.jpg',
  gy_fleamarket: '/activities/gy_fleamarket.jpg',
  tm_hub: '/activities/tm_hub.jpg',
  tm_clinic: '/activities/tm_clinic.jpg',
};

const ILLUSTRATED_SCENES: Record<
  string,
  { gradient: string; icon: string; accent: string; subIcon: string }
> = {
  li_teh_tarik: {
    gradient: 'from-amber-900 via-orange-800 to-rose-900',
    icon: '🫖',
    subIcon: '🫓',
    accent: 'border-amber-300/70',
  },
  bg_library: {
    gradient: 'from-sky-950 via-indigo-900 to-slate-900',
    icon: '📚',
    subIcon: '💻',
    accent: 'border-sky-300/70',
  },
  bg_street_stroll: {
    gradient: 'from-fuchsia-950 via-rose-900 to-amber-800',
    icon: '🎨',
    subIcon: '🏮',
    accent: 'border-rose-300/70',
  },
  or_cafe: {
    gradient: 'from-emerald-950 via-teal-900 to-slate-900',
    icon: '🍵',
    subIcon: '🌿',
    accent: 'border-emerald-300/70',
  },
  ct_temple: {
    gradient: 'from-red-950 via-amber-900 to-stone-950',
    icon: '🏯',
    subIcon: '🪔',
    accent: 'border-amber-400/75',
  },
  ct_hawker: {
    gradient: 'from-rose-950 via-orange-900 to-amber-900',
    icon: '🍜',
    subIcon: '🥢',
    accent: 'border-orange-300/70',
  },
  rp_networking: {
    gradient: 'from-slate-950 via-indigo-950 to-amber-900/80',
    icon: '🥂',
    subIcon: '🏙️',
    accent: 'border-amber-300/70',
  },
  rp_mom_centre: {
    gradient: 'from-slate-900 via-sky-950 to-teal-950',
    icon: '🪪',
    subIcon: '📋',
    accent: 'border-sky-300/70',
  },
  mb_summit: {
    gradient: 'from-indigo-950 via-purple-950 to-slate-950',
    icon: '🚀',
    subIcon: '🎤',
    accent: 'border-purple-300/70',
  },
  pl_remit_cafe: {
    gradient: 'from-teal-950 via-emerald-900 to-slate-900',
    icon: '☕',
    subIcon: '🤝',
    accent: 'border-teal-300/70',
  },
  pl_cowork: {
    gradient: 'from-slate-900 via-cyan-950 to-indigo-950',
    icon: '💻',
    subIcon: '⚡',
    accent: 'border-cyan-300/70',
  },
  gy_supper: {
    gradient: 'from-stone-950 via-rose-950 to-amber-950',
    icon: '🍲',
    subIcon: '🥟',
    accent: 'border-amber-300/70',
  },
  gy_fleamarket: {
    gradient: 'from-slate-950 via-amber-950 to-stone-900',
    icon: '🛍️',
    subIcon: '📻',
    accent: 'border-amber-300/70',
  },
  tm_hub: {
    gradient: 'from-teal-950 via-emerald-900 to-sky-950',
    icon: '🏊',
    subIcon: '🏃',
    accent: 'border-emerald-300/70',
  },
  tm_clinic: {
    gradient: 'from-sky-950 via-teal-950 to-slate-900',
    icon: '🩺',
    subIcon: '💊',
    accent: 'border-teal-300/70',
  },
};

export const LocationActivity3DModal: React.FC<LocationActivity3DModalProps> = ({
  lang,
  actionId,
  title,
  districtName,
  text,
  onDismiss,
}) => {
  const photoSrc = PHOTO_SCENES[actionId];
  const theme = ILLUSTRATED_SCENES[actionId] ?? {
    gradient: 'from-slate-900 via-teal-950 to-indigo-950',
    icon: '✨',
    subIcon: '🇸🇬',
    accent: 'border-amber-300/70',
  };

  return (
    <div
      onClick={onDismiss}
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm cursor-pointer scene-3d-perspective"
    >
      <div
        className={`animate-barrage-3d w-full max-w-lg rounded-3xl overflow-hidden border-2 ${theme.accent} shadow-2xl bg-slate-950 text-white`}
      >
        {photoSrc ? (
          <div className="relative h-60 sm:h-64 overflow-hidden">
            <img
              src={photoSrc}
              alt={title}
              className="w-full h-full object-cover animate-marina-kenburns select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-amber-500/10 pointer-events-none" />
            <div className="absolute top-3 left-3.5 px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-md border border-amber-300/40 text-[10px] font-bold uppercase tracking-widest text-amber-200">
              {districtName}
            </div>
          </div>
        ) : (
          <div
            className={`relative h-56 sm:h-60 overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}
          >
            {/* Ambient Glow */}
            <div className="absolute w-44 h-44 rounded-full bg-amber-400/20 blur-2xl" />
            {/* 3D Tilted Ground Grid */}
            <div
              className="absolute bottom-0 left-[-10%] right-[-10%] h-20 bg-gradient-to-t from-slate-950/90 to-transparent border-t border-white/15"
              style={{ transform: 'perspective(300px) rotateX(45deg)', transformOrigin: 'bottom' }}
            />
            <div className="absolute top-3 left-3.5 px-2.5 py-1 rounded-full bg-slate-950/60 backdrop-blur-md border border-white/25 text-[10px] font-bold uppercase tracking-widest text-amber-200">
              {districtName}
            </div>
            <div className="relative z-10 flex items-center gap-4 text-6xl sm:text-7xl drop-shadow-[0_12px_20px_rgba(0,0,0,0.6)] select-none">
              <span className="animate-work-symbol">{theme.icon}</span>
              <span className="animate-bounce text-4xl sm:text-5xl">{theme.subIcon}</span>
            </div>
          </div>
        )}

        <div className="px-6 py-4 text-center space-y-1.5 bg-gradient-to-b from-slate-950 to-slate-900">
          <div className="text-[11px] font-bold uppercase tracking-widest text-teal-400">
            {lang === 'zh' ? `${districtName} • 当地体验` : `${districtName} • Local Activity`}
          </div>
          <div className="text-base sm:text-lg font-extrabold text-amber-300">{title}</div>
          <p className="text-xs sm:text-sm text-slate-200 leading-snug">{text}</p>
        </div>
      </div>
    </div>
  );
};
