import React from 'react';
import type { Language } from '../i18n/ui';

interface MarinaBarrage3DModalProps {
  lang: Language;
  text: string;
  onDismiss: () => void;
}

export const MarinaBarrage3DModal: React.FC<MarinaBarrage3DModalProps> = ({
  lang,
  text,
  onDismiss,
}) => {
  return (
    <div
      onClick={onDismiss}
      className="fixed inset-0 z-[75] flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm cursor-pointer scene-3d-perspective"
    >
      <div className="animate-barrage-3d w-full max-w-lg rounded-3xl overflow-hidden border-2 border-amber-300/75 shadow-2xl bg-slate-950 text-white">
        {/* Realistic Golden-Hour Marina Bay Sands Jogger Scene with 3D Ken-Burns Motion */}
        <div className="relative h-60 sm:h-64 overflow-hidden">
          <img
            src="/marina-barrage-jog.jpg"
            alt="Evening jog along Marina Bay Sands promenade at sunset"
            className="w-full h-full object-cover animate-marina-kenburns select-none"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-amber-500/10 pointer-events-none" />
          <div className="absolute top-3 left-3.5 px-2.5 py-1 rounded-full bg-slate-950/65 backdrop-blur-md border border-amber-300/40 text-[10px] font-bold uppercase tracking-widest text-amber-200">
            {lang === 'zh' ? '滨海湾夕阳海风' : 'MARINA BAY SUNSET'}
          </div>
        </div>

        {/* Caption */}
        <div className="px-6 py-4 text-center space-y-1.5 bg-gradient-to-b from-slate-950 to-slate-900">
          <div className="text-base sm:text-lg font-extrabold text-amber-300">
            {lang === 'zh' ? '滨海堤坝傍晚慢跑' : 'Evening Jog by Marina Barrage'}
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-snug">{text}</p>
        </div>
      </div>
    </div>
  );
};
