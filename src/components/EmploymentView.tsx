import React, { useState } from 'react';
import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import { SIDE_GIGS } from '../data/jobs';
import { LOCATIONS } from '../data/locations';
import { getEffectiveReputation } from '../engine/characterEngine';
import { checkJobEligibility, getAvailableJobsForPlayer } from '../engine/jobEngine';
import {
  getCharLocalized,
  getJobLocalized,
  getLocationLocalized,
  getSideGigLocalized,
} from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { Briefcase, CheckCircle2, Lock, ShieldAlert, TrendingUp, Wrench } from 'lucide-react';

interface EmploymentViewProps {
  lang: Language;
  state: GameState;
  onWorkShift: () => void;
  onQuitJob: () => void;
  onApplyJob: (jobId: string) => void;
  onDoSideGig: (gigId: string) => void;
}

export const EmploymentView: React.FC<EmploymentViewProps> = ({
  lang,
  state,
  onWorkShift,
  onQuitJob,
  onApplyJob,
  onDoSideGig,
}) => {
  const [subTab, setSubTab] = useState<'hiring' | 'side_gigs'>('hiring');
  const t = UI_STRINGS[lang];
  const char = getCharLocalized(state.characterId, lang);
  const effectiveRep = getEffectiveReputation(state);
  const diff = DIFFICULTIES[state.difficulty];
  const rawLoc = LOCATIONS[state.currentLocation];
  const currentLoc = getLocationLocalized(state.currentLocation, lang);
  const activeJobDef = state.activeJob ? getJobLocalized(state.activeJob.jobId, lang) : null;
  const jobs = getAvailableJobsForPlayer(state);
  const apUnit = lang === 'zh' ? '行动力' : 'AP';

  const personaSalaryBonus = CHARACTERS[state.characterId]?.traits?.salaryBonusPct ?? 0;
  const expectedShiftPay = activeJobDef
    ? Math.round(
        activeJobDef.dailyPay *
          diff.salaryMultiplier *
          (1 + (state.activeJob?.salaryBonusPct ?? 0) / 100 + personaSalaryBonus)
      )
    : 0;

  return (
    <div className="space-y-4">
      <div className="win-panel overflow-hidden">
        <div className="win-titlebar px-4 py-2.5 flex items-center justify-between">
          <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
            <Briefcase className="w-4 h-4 text-rose-400" />
            <span>{t.currentEmploymentTitle}</span>
          </div>
          <span className="text-xs bg-white/15 px-2.5 py-0.5 rounded-full font-semibold">
            {state.demotedToSp
              ? lang === 'zh'
                ? 'S 准证 (已降级)'
                : 'S Pass (Downgraded)'
              : state.upgradedToEp
              ? lang === 'zh'
                ? '就业准证 (EP 已升级)'
                : 'Employment Pass (Upgraded)'
              : char.passType}
          </span>
        </div>

        <div className="p-4 space-y-3">
          {state.characterId === 'intl_student' && (
            <div className="bg-violet-50 border border-violet-200 rounded-xl p-3 text-xs text-violet-900 flex items-center justify-between gap-2">
              <span>{t.studentCompliance}</span>
              <span className="font-mono-num font-bold shrink-0">
                {state.studentHoursWorkedThisCycle}/16 {t.hrsUsed}
              </span>
            </div>
          )}

          {activeJobDef && state.activeJob && activeJobDef.category === 'delivery_worker' && state.characterId !== 'local_grad' && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs text-amber-900 font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                {lang === 'zh'
                  ? '⚠️ 非公民违规跑外送警告：每次打卡都有一定概率被执法稽查抓获并吊销准证遣返！'
                  : '⚠️ Non-citizen rider warning: each shift carries a chance of enforcement spot-check & immediate eviction!'}
              </span>
            </div>
          )}

          {activeJobDef && state.activeJob && state.characterId === 'intl_student' && !activeJobDef.isPartTimeFriendly && (
            <div className="bg-amber-50 border border-amber-300 rounded-xl p-3 text-xs text-amber-900 font-semibold flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                {lang === 'zh'
                  ? '⚠️ 学生准证违规做全职警告：每次打卡都有概率被稽查——初犯警告、丢工作并扣 50 声望，再犯将吊销学生证遣返！'
                  : '⚠️ Student Pass warning: full-time shifts risk spot-checks — 1st catch: warning, lose job & -50 Rep; 2nd catch: eviction!'}
              </span>
            </div>
          )}

          {activeJobDef && state.activeJob ? (
            <div className="win-panel-inset p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-bold text-base text-slate-900">{activeJobDef.title}</h3>
                  <span className="text-xs px-2.5 py-0.5 bg-emerald-600 text-white font-semibold rounded-full">
                    ${expectedShiftPay}
                    {t.perShift}
                  </span>
                  {state.activeJob.salaryBonusPct > 0 && (
                    <span className="text-xs px-2 py-0.5 bg-amber-100 text-amber-900 font-semibold rounded-full">
                      +{state.activeJob.salaryBonusPct}% {t.negotiated}
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500">
                  {activeJobDef.companyName} • {t.stabilityLabels[activeJobDef.stability]} •{' '}
                  {t.shiftsCompleted}{' '}
                  <span className="font-mono-num font-bold text-slate-700">
                    {state.activeJob.shiftsCompletedTotal}
                  </span>
                </div>
                <div className="text-xs text-slate-700">{activeJobDef.description}</div>

                {activeJobDef.promotionTargetId && activeJobDef.promotionDaysRequired && (
                  <div className="text-xs text-teal-700 font-semibold flex items-center gap-1 pt-1">
                    <TrendingUp className="w-3.5 h-3.5" />
                    {t.promotionTrack} {state.activeJob.shiftsCompletedTotal}/
                    {activeJobDef.promotionDaysRequired} {t.toward}{' '}
                    {getJobLocalized(activeJobDef.promotionTargetId, lang)?.title}
                  </div>
                )}

                {state.activeJob.salaryDelayedDays > 0 && (
                  <div className="text-xs text-rose-600 font-bold flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" />
                    {t.payrollDelayNotice} {state.activeJob.salaryDelayedDays}d ({t.queued} $
                    {state.activeJob.pendingDelayedPay})
                  </div>
                )}
              </div>

              <div className="flex sm:flex-col gap-2 shrink-0">
                <button
                  type="button"
                  disabled={state.activeJob.workedToday}
                  onClick={onWorkShift}
                  className={`win-btn-primary px-4 py-2 text-xs font-semibold cursor-pointer ${
                    !state.activeJob.workedToday &&
                    (state.timeRemaining < activeJobDef.shiftTimeCost ||
                      state.stats.energy < activeJobDef.energyCost)
                      ? 'opacity-65'
                      : ''
                  }`}
                >
                  {state.activeJob.workedToday
                    ? t.shiftDoneToday
                    : `${t.workShift} (-${activeJobDef.shiftTimeCost} ${apUnit}, -${activeJobDef.energyCost} ${t.energy})`}
                </button>
                <button
                  type="button"
                  onClick={onQuitJob}
                  className="win-btn px-3 py-1.5 text-xs font-semibold text-rose-700 cursor-pointer"
                >
                  {t.resignRole}
                </button>
              </div>
            </div>
          ) : (
            <div className="win-panel-inset p-4 text-sm text-slate-600">
              <div className="font-bold text-slate-900">{t.currentlyUnemployed}</div>
              <div className="text-xs mt-1">{t.unemployedHint}</div>
            </div>
          )}
        </div>
      </div>

      {/* Tab Switcher: Hiring vs Side Gigs */}
      <div className="win-panel overflow-hidden">
        <div className="px-3 pt-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('hiring')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-2 cursor-pointer transition ${
              subTab === 'hiring'
                ? 'bg-white text-rose-600 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            <Briefcase className="w-4 h-4" />
            <span>{t.tabHiring}</span>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('side_gigs')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl border border-b-0 flex items-center gap-2 cursor-pointer transition ${
              subTab === 'side_gigs'
                ? 'bg-white text-teal-700 border-slate-200 shadow-[0_-1px_4px_rgba(15,23,42,0.04)]'
                : 'bg-slate-100/80 text-slate-600 border-transparent hover:text-slate-900'
            }`}
          >
            <Wrench className="w-4 h-4" />
            <span>{t.tabSideGigs}</span>
            <span className="font-mono-num text-[11px] px-2 py-0.5 rounded-full bg-slate-200/80 text-slate-700">
              {state.sideGigsDoneToday}/2
            </span>
          </button>
        </div>

        {subTab === 'side_gigs' ? (
          <div>
            <div className="px-4 py-2.5 bg-teal-50/60 border-b border-slate-100 flex items-center justify-between text-xs text-teal-900 font-semibold">
              <span>
                {t.quickSideGigs} {currentLoc.name}
              </span>
              <span className="font-mono-num">
                {state.sideGigsDoneToday}/2 {t.todayLabel}
              </span>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {SIDE_GIGS.map((rawGig) => {
                const gig = getSideGigLocalized(rawGig.id, lang)!;
                const inLoc = gig.locations === 'any' || gig.locations.includes(state.currentLocation);
                const meetsSkills = state.stats.skills >= gig.minSkills;
                const meetsRep = effectiveRep >= gig.minReputation;
                const disabled =
                  !inLoc ||
                  !meetsSkills ||
                  !meetsRep ||
                  state.sideGigsDoneToday >= 2 ||
                  state.timeRemaining < gig.timeCost ||
                  state.stats.energy < gig.energyCost;

                return (
                  <div key={gig.id} className="win-panel-inset p-3.5 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <div className="font-bold text-sm text-slate-900">{gig.title}</div>
                        <span className="font-mono-num text-xs font-bold text-emerald-600 shrink-0">
                          ${gig.payMin}-${gig.payMax}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{gig.description}</p>
                      <div className="text-[11px] text-teal-700 mt-1">{gig.legalNote}</div>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                      <span className="text-[11px] font-mono-num text-slate-500">
                        {gig.timeCost} {apUnit} • {gig.energyCost} {t.energy} • {t.skillsShort} {gig.minSkills}+
                      </span>
                      <button
                        type="button"
                        disabled={!inLoc || state.sideGigsDoneToday >= 2}
                        onClick={() => onDoSideGig(gig.id)}
                        className={`win-btn px-3 py-1.5 text-xs font-semibold cursor-pointer ${
                          inLoc && state.sideGigsDoneToday < 2 && disabled ? 'opacity-60' : ''
                        }`}
                      >
                        {inLoc ? t.takeGig : t.wrongDistrict}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <div className="px-4 py-2.5 bg-slate-50/70 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-bold text-slate-800">{t.jobBoardTitle}</span>
              <span className="text-slate-500">
                {t.respectsPass} {char.passType}
              </span>
            </div>

            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              {jobs.map((rawJob) => {
                const job = getJobLocalized(rawJob.id, lang)!;
                const isCurrent = state.activeJob?.jobId === job.id;
                const elig = checkJobEligibility(state, job, lang);
                const isLocal = rawLoc.availableJobCategories.includes(job.category);
                const pay = Math.round(job.dailyPay * diff.salaryMultiplier * (1 + personaSalaryBonus));

                return (
                  <div
                    key={job.id}
                    className={`p-4 rounded-xl border flex flex-col justify-between gap-2.5 transition ${
                      isCurrent
                        ? 'bg-emerald-50/70 border-emerald-500 ring-1 ring-emerald-500/30'
                        : elig.eligible
                        ? 'bg-white border-slate-200 hover:shadow-sm'
                        : 'bg-slate-50 border-slate-200 opacity-75'
                    }`}
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="font-bold text-sm text-slate-900">{job.title}</div>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {job.companyName} • {t.stabilityLabels[job.stability]}
                            {isLocal && (
                              <span className="ml-1.5 text-emerald-700 font-semibold">• {t.hiringNearby}</span>
                            )}
                          </div>
                        </div>
                        <div className="text-right font-mono-num shrink-0">
                          <div className="font-bold text-sm text-emerald-600">
                            ${pay}
                            {t.perShift}
                          </div>
                          <div className="text-[11px] text-slate-500">
                            {job.shiftTimeCost} {apUnit}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 mt-2">{job.description}</p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-mono-num">
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {t.skillsShort} {job.minSkills}+
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          {t.repShort} {job.minReputation}+
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700">
                          -{job.energyCost} {t.energy} / +{job.stressGain} {t.stressShort}
                        </span>
                      </div>
                    </div>

                    <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                      {isCurrent ? (
                        <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> {t.currentRole}
                        </span>
                      ) : !elig.eligible ? (
                        <span className="text-xs text-rose-700 flex items-center gap-1">
                          <Lock className="w-3 h-3 shrink-0" /> {elig.reasons[0]}
                        </span>
                      ) : elig.warning ? (
                        <span className="text-[11px] text-amber-800 font-semibold flex items-center gap-1">
                          <ShieldAlert className="w-3.5 h-3.5 text-amber-600 shrink-0" /> {elig.warning}
                        </span>
                      ) : (
                        <span className="text-xs text-emerald-700 font-semibold">
                          {t.eligibleInterview}
                        </span>
                      )}

                      {!isCurrent && (
                        <button
                          type="button"
                          disabled={!elig.eligible}
                          onClick={() => onApplyJob(job.id)}
                          className={`win-btn px-3.5 py-1.5 text-xs font-semibold shrink-0 cursor-pointer ${
                            elig.eligible && (state.timeRemaining < 2 || state.stats.energy < 15)
                              ? 'opacity-60'
                              : ''
                          }`}
                        >
                          {t.applyBtn}
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
