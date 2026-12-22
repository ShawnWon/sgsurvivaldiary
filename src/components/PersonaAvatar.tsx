import React, { useEffect, useState } from 'react';
import { CHARACTERS } from '../data/characters';
import type { CharacterId } from '../types/game';

const PERSONA_FALLBACK_EMOJI: Record<CharacterId, string> = {
  malaysian: '🇲🇾',
  indian_it: '💻',
  filipino_service: '🌟',
  intl_student: '🎓',
  european_expat: '✈️',
  local_grad: '🇸🇬',
  myanmar_exile: '🧭',
};

interface PersonaAvatarProps {
  characterId: CharacterId;
  alt: string;
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  className?: string;
}

const SIZE_CLASSES: Record<'sm' | 'md' | 'lg' | 'xl' | '2xl', string> = {
  sm: 'w-11 h-11 rounded-full text-base',
  md: 'w-14 h-14 rounded-xl text-xl',
  lg: 'w-20 h-20 rounded-2xl text-2xl',
  xl: 'w-28 h-28 sm:w-32 sm:h-32 rounded-2xl text-4xl shadow-md',
  '2xl': 'w-32 h-32 sm:w-36 sm:h-36 rounded-3xl text-5xl shadow-lg',
};

export const PersonaAvatar: React.FC<PersonaAvatarProps> = ({
  characterId,
  alt,
  size = 'md',
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    setFailed(false);
  }, [characterId]);

  const badgeColor = CHARACTERS[characterId]?.badgeColor ?? '#0f172a';
  const sizeClass = SIZE_CLASSES[size];

  if (failed) {
    return (
      <div
        aria-label={alt}
        className={`${sizeClass} shrink-0 flex items-center justify-center text-white font-bold shadow-sm border-2 border-white ${className}`}
        style={{ backgroundColor: badgeColor }}
      >
        {PERSONA_FALLBACK_EMOJI[characterId] ?? '👤'}
      </div>
    );
  }

  return (
    <div
      className={`${sizeClass} shrink-0 overflow-hidden shadow-sm border-2 border-white bg-slate-200 ${className}`}
      style={{ boxShadow: `0 0 0 2px ${badgeColor}33` }}
    >
      <img
        src={`/personas/${characterId}.jpg`}
        alt={alt}
        onError={() => setFailed(true)}
        className="w-full h-full object-cover object-top scale-[1.22] origin-top"
      />
    </div>
  );
};
