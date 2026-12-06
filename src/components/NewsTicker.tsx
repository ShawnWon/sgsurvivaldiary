import React from 'react';
import { getNewsHeadlines } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import { Radio } from 'lucide-react';

interface NewsTickerProps {
  lang: Language;
  day: number;
  rentArrears: number;
}

export const NewsTicker: React.FC<NewsTickerProps> = ({ lang, day, rentArrears }) => {
  const t = UI_STRINGS[lang];
  const dynamicLine =
    rentArrears > 0
      ? `${t.urgentArrearsTicker} (${rentArrears}/3)`
      : lang === 'zh'
      ? `第 ${day} 天快讯：${t.defaultDayTicker}`
      : `DAY ${day} ${t.defaultDayTicker}`;

  const allHeadlines = [dynamicLine, ...getNewsHeadlines(lang)];
  const lineText = allHeadlines.join('   •   ');

  return (
    <div
      role="region"
      aria-label={t.newsBadge}
      className="sticky top-0 z-30 w-full overflow-hidden flex items-center bg-slate-900/95 backdrop-blur-md text-slate-100 border-b border-slate-800 shadow-sm"
    >
      <div className="bg-gradient-to-r from-rose-600 to-rose-500 text-white px-3.5 py-2 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 shrink-0">
        <Radio className="w-3.5 h-3.5 animate-pulse" />
        <span>{t.newsBadge}</span>
      </div>
      <div className="overflow-hidden flex-1 py-2 text-xs font-medium text-slate-200">
        <div className="animate-marquee">
          <span className="pr-12">{lineText}</span>
          <span className="pr-12">{lineText}</span>
        </div>
      </div>
    </div>
  );
};
