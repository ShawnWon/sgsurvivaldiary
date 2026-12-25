import React from 'react';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { ActiveEventModal, DailyLedger, GameEventDef, InterviewModalState } from '../types/game';
import { Briefcase, Moon, Sparkles } from 'lucide-react';

const EVENT_CAT_ZH: Record<GameEventDef['category'], string> = {
  Funny: '趣事',
  Financial: '财务',
  Social: '社交',
  Career: '职场',
  Health: '健康',
  Housing: '租房',
};

interface EventModalProps {
  lang: Language;
  event: ActiveEventModal;
  queuedCount?: number;
  onSelectChoice: (choiceId: string) => void;
  onCloseResolved: () => void;
}

export const EventModal: React.FC<EventModalProps> = ({
  lang,
  event,
  queuedCount = 0,
  onSelectChoice,
  onCloseResolved,
}) => {
  const [imgHidden, setImgHidden] = React.useState(false);
  React.useEffect(() => {
    setImgHidden(false);
  }, [event.eventId]);

  const t = UI_STRINGS[lang];
  const outcome = event.resolvedOutcome;
  const catLabel = lang === 'zh' ? EVENT_CAT_ZH[event.category] : event.category;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3">
      <div className="w-full max-w-lg max-h-[92vh] overflow-y-auto win-panel shadow-2xl">
        <div className="win-titlebar px-5 py-3 flex items-center justify-between sticky top-0 z-10">
          <div className="font-bold text-sm flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>
              {catLabel} {t.eventTag} — {event.title}
            </span>
          </div>
          {queuedCount > 0 && (
            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 shrink-0">
              {lang === 'zh' ? `还有 ${queuedCount} 个事件` : `+${queuedCount} more`}
            </span>
          )}
        </div>

        <div className="p-5 space-y-4">
          {!imgHidden && (
            <div className="relative h-40 sm:h-44 rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-slate-900">
              <img
                src={`/events/${event.eventId}.jpg`}
                alt={event.title}
                onError={() => setImgHidden(true)}
                className="w-full h-full object-cover animate-marina-kenburns"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/35 via-transparent to-transparent pointer-events-none" />
            </div>
          )}

          <p className="text-sm text-slate-700 leading-relaxed win-panel-inset p-3.5">
            {event.description}
          </p>

          {!outcome ? (
            <div className="space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t.howRespond}
              </div>
              {event.choices.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  disabled={c.disabled}
                  onClick={() => onSelectChoice(c.id)}
                  className="win-btn w-full p-3.5 text-left cursor-pointer block"
                >
                  <div className="font-semibold text-sm text-slate-900">{c.label}</div>
                  {(c.disabled || c.hint) && (
                    <div className="text-xs text-slate-500 mt-0.5">
                      {c.disabled ? `${t.lockedPrefix} ${c.disabledReason}` : c.hint}
                    </div>
                  )}
                </button>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="bg-amber-50/90 border border-amber-200 rounded-xl p-4 space-y-2">
                <div className="font-bold text-xs uppercase tracking-wider text-amber-800">
                  {t.outcomeLabel}
                </div>
                <p className="text-sm text-slate-800">{outcome.narrative}</p>
                <div className="flex flex-wrap gap-2 text-xs font-mono-num pt-1">
                  {outcome.cashDelta !== undefined && outcome.cashDelta !== 0 && (
                    <span
                      className={
                        outcome.cashDelta > 0
                          ? 'text-emerald-700 font-bold'
                          : 'text-rose-700 font-bold'
                      }
                    >
                      {outcome.cashDelta > 0 ? `+$${outcome.cashDelta}` : `-$${Math.abs(outcome.cashDelta)}`}{' '}
                      {lang === 'zh' ? '现金' : 'Cash'}
                    </span>
                  )}
                  {outcome.energyDelta && (
                    <span>
                      {outcome.energyDelta > 0 ? `+${outcome.energyDelta}` : outcome.energyDelta} {t.energy}
                    </span>
                  )}
                  {outcome.healthDelta && (
                    <span>
                      {outcome.healthDelta > 0 ? `+${outcome.healthDelta}` : outcome.healthDelta} {t.health}
                    </span>
                  )}
                  {outcome.stressDelta && (
                    <span>
                      {outcome.stressDelta > 0 ? `+${outcome.stressDelta}` : outcome.stressDelta} {t.stressShort}
                    </span>
                  )}
                  {outcome.happinessDelta && (
                    <span>
                      {outcome.happinessDelta > 0 ? `+${outcome.happinessDelta}` : outcome.happinessDelta}{' '}
                      {t.happyShort}
                    </span>
                  )}
                  {outcome.skillsDelta && (
                    <span>
                      {outcome.skillsDelta > 0 ? `+${outcome.skillsDelta}` : outcome.skillsDelta}{' '}
                      {t.skillsShort}
                    </span>
                  )}
                  {outcome.skillsCapDelta && (
                    <span className="text-amber-700 font-bold">
                      +{outcome.skillsCapDelta} {lang === 'zh' ? '技能上限' : 'Skills Cap'}
                    </span>
                  )}
                  {outcome.reputationDelta && (
                    <span>
                      {outcome.reputationDelta > 0 ? `+${outcome.reputationDelta}` : outcome.reputationDelta}{' '}
                      {t.repShort}
                    </span>
                  )}
                  {outcome.reputationCapDelta && (
                    <span className="text-amber-700 font-bold">
                      +{outcome.reputationCapDelta} {lang === 'zh' ? '声望上限' : 'Rep Cap'}
                    </span>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={onCloseResolved}
                className="win-btn-primary w-full py-2.5 font-semibold text-sm cursor-pointer"
              >
                {t.continueBtn}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface InterviewModalProps {
  lang: Language;
  interview: InterviewModalState;
  onAnswer: (optionId: string) => void;
  onNegotiate: (tryRaise: boolean) => void;
  onClose: () => void;
}

export const InterviewModal: React.FC<InterviewModalProps> = ({
  lang,
  interview,
  onAnswer,
  onNegotiate,
  onClose,
}) => {
  const t = UI_STRINGS[lang];
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-3">
      <div className="w-full max-w-lg win-panel overflow-hidden shadow-2xl">
        <div className="win-titlebar-teal px-5 py-3 flex items-center gap-2">
          <Briefcase className="w-4 h-4" />
          <span className="font-bold text-sm">
            {t.interviewTitle} — {interview.jobTitle} ({interview.companyName})
          </span>
        </div>

        <div className="p-5 space-y-4">
          {interview.stage === 'question' && (
            <>
              <p className="text-sm win-panel-inset p-3.5 text-slate-800">{interview.questionPrompt}</p>
              <div className="space-y-2.5">
                {interview.options.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onAnswer(opt.id)}
                    className="win-btn w-full p-3.5 text-left text-sm font-semibold cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {interview.stage === 'negotiate' && (
            <>
              <p className="text-sm bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-slate-800">
                {interview.resultMessage}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onNegotiate(false)}
                  className="win-btn-primary p-3 text-xs font-semibold cursor-pointer"
                >
                  {t.acceptSafely} (${interview.offerSalary}
                  {t.perShift})
                </button>
                <button
                  type="button"
                  onClick={() => onNegotiate(true)}
                  className="win-btn p-3 text-xs font-semibold cursor-pointer"
                >
                  {t.negotiateRaise}
                </button>
              </div>
            </>
          )}

          {interview.stage === 'result' && (
            <>
              <p
                className={`text-sm p-4 rounded-xl border ${
                  interview.passed
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                {interview.resultMessage}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="win-btn-primary w-full py-2.5 text-sm font-semibold cursor-pointer"
              >
                {t.closeBtn}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

interface NightSummaryModalProps {
  lang: Language;
  summary: DailyLedger;
  onClose: () => void;
}

export const NightSummaryModal: React.FC<NightSummaryModalProps> = ({ lang, summary, onClose }) => {
  const t = UI_STRINGS[lang];
  return (
    <div className="fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-3">
      <div className="w-full max-w-md win-panel overflow-hidden shadow-2xl">
        <div className="win-titlebar px-5 py-3 flex items-center gap-2">
          <Moon className="w-4 h-4 text-amber-300" />
          <span className="font-bold text-sm">
            {lang === 'zh' ? `第 ${summary.day} 天` : `Day ${summary.day}`} {t.nightlySettlement}
          </span>
        </div>

        <div className="p-5 space-y-3 text-xs font-mono-num">
          <div className="win-panel-inset p-3.5 space-y-2">
            <div className="flex justify-between text-emerald-600">
              <span>{t.workGigEarnings}</span>
              <span className="font-bold">+${summary.incomeWork}</span>
            </div>
            <div className="flex justify-between text-emerald-600">
              <span>{t.tradingRevenue}</span>
              <span className="font-bold">+${summary.incomeTrading}</span>
            </div>
            <div className="flex justify-between text-emerald-600">
              <span>{t.bankInterestWindfalls}</span>
              <span className="font-bold">+${summary.bankInterestEarned + summary.incomeOther}</span>
            </div>
            <hr className="border-slate-200" />
            <div className="flex justify-between text-rose-600">
              <span>{t.rentDeducted}</span>
              <span>-${summary.expenseRent}</span>
            </div>
            <div className="flex justify-between text-rose-600">
              <span>{t.foodTransportBills}</span>
              <span>-${summary.expenseFood + summary.expenseTransport + summary.expenseBills}</span>
            </div>
            {summary.expenseRemittance > 0 && (
              <div className="flex justify-between text-rose-600">
                <span>{t.familyRemittance}</span>
                <span>-${summary.expenseRemittance}</span>
              </div>
            )}
            <div className="flex justify-between text-amber-700">
              <span>{t.debtInterestAdded}</span>
              <span>
                +${summary.debtInterestAdded} {t.debtSuffix}
              </span>
            </div>
          </div>

          {summary.notes.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-950 font-sans space-y-1">
              {summary.notes.map((n, i) => (
                <div key={i}>• {n}</div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="win-btn-primary w-full py-2.5 text-sm font-semibold font-sans cursor-pointer"
          >
            {t.startNextMorning}
          </button>
        </div>
      </div>
    </div>
  );
};
