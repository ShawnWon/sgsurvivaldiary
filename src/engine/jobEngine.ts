import { CHARACTERS, DIFFICULTIES } from '../data/characters';
import { GAME_EVENTS } from '../data/events';
import { JOBS } from '../data/jobs';
import { LOCATIONS } from '../data/locations';
import { getCharLocalized, getJobLocalized, getSideGigLocalized } from '../i18n/localize';
import type { Language } from '../i18n/ui';
import type { EndingResult, GameState, InterviewModalState, JobDef } from '../types/game';
import { applyStatsDelta, getEffectiveReputation, getStatCaps } from './characterEngine';
import { calculateNetWorth, type RngFn } from './economyEngine';
import { buildEventModal } from './eventEngine';

export interface JobEligibilityResult {
  eligible: boolean;
  reasons: string[];
  warning?: string;
}

export function hasJobPassAccess(state: GameState, job: JobDef): boolean {
  if (state.demotedToSp) {
    return (
      job.allowedCharacters.includes('malaysian') ||
      job.allowedCharacters.includes('filipino_service')
    );
  }
  if (job.allowedCharacters.includes(state.characterId)) return true;
  if (
    state.upgradedToEp &&
    (job.allowedCharacters.includes('indian_it') || job.allowedCharacters.includes('european_expat'))
  ) {
    return true;
  }
  return false;
}

export function checkJobEligibility(
  state: GameState,
  job: JobDef,
  lang: Language = 'en'
): JobEligibilityResult {
  const reasons: string[] = [];
  const char = getCharLocalized(state.characterId, lang);
  const effectiveRep = getEffectiveReputation(state);

  if (!hasJobPassAccess(state, job)) {
    if (state.characterId === 'intl_student' && !job.isPartTimeFriendly) {
      reasons.push(
        lang === 'zh'
          ? '学生准证禁止全职受雇（仅限兼职与创意类自由项目）。'
          : 'Student Pass prohibits full-time employment (part-time & creative roles only).'
      );
    } else {
      reasons.push(
        lang === 'zh'
          ? `不符合「${char.passType}」准证任职资格。`
          : `Not eligible under ${char.passType} pass rules.`
      );
    }
  }

  if (state.stats.skills < job.minSkills) {
    reasons.push(
      lang === 'zh'
        ? `需要技能 ${job.minSkills}（当前 ${state.stats.skills}）。`
        : `Requires Skills ${job.minSkills} (you have ${state.stats.skills}).`
    );
  }

  if (effectiveRep < job.minReputation) {
    reasons.push(
      lang === 'zh'
        ? `需要声望 ${job.minReputation}（当前 ${effectiveRep}）。`
        : `Requires Reputation ${job.minReputation} (you have ${effectiveRep}).`
    );
  }

  const cooldownUntil = state.rejectedJobCooldowns[job.id];
  if (cooldownUntil && state.day < cooldownUntil) {
    reasons.push(
      lang === 'zh'
        ? `需等到第 ${cooldownUntil} 天方可重新申请。`
        : `Reapply available on Day ${cooldownUntil}.`
    );
  }

  const isIllegalRider = job.category === 'delivery_worker' && state.characterId !== 'local_grad';
  const isIllegalStudentFullTime = state.characterId === 'intl_student' && !job.isPartTimeFriendly;

  const warning = isIllegalRider
    ? lang === 'zh'
      ? '⚠️ 非公民违规接单风险：被稽查抓获将吊销准证并遣返离境！'
      : '⚠️ Non-citizens risk MOM enforcement & eviction if caught!'
    : isIllegalStudentFullTime
    ? lang === 'zh'
      ? '⚠️ 学生准证违规做全职风险：首次被查将警告、丢工作并扣 50 声望，二次被查将吊销学生证并遣返！'
      : '⚠️ Student Pass prohibits full-time work — 1st catch: warning, lose job & -50 Rep; 2nd catch: eviction!'
    : undefined;

  return {
    eligible: reasons.length === 0,
    reasons,
    warning,
  };
}

export function getAvailableJobsForPlayer(state: GameState): JobDef[] {
  const loc = LOCATIONS[state.currentLocation];
  return [...JOBS].sort((a, b) => {
    const aLocal = loc.availableJobCategories.includes(a.category) ? 1 : 0;
    const bLocal = loc.availableJobCategories.includes(b.category) ? 1 : 0;
    if (aLocal !== bLocal) return bLocal - aLocal;
    return b.dailyPay - a.dailyPay;
  });
}

const INTERVIEW_QUESTIONS_EN = [
  'The hiring manager leans forward: "Why do you want to work in Singapore, and how do you handle high-pressure deadlines?"',
  'The interviewer taps your CV: "Tell me about a time you dealt with a difficult customer or tight turnaround."',
  'HR asks briskly: "Our team moves fast and wears many hats. What makes you reliable from Day 1?"',
];

const INTERVIEW_QUESTIONS_ZH = [
  '招聘经理身体前倾问道：“你为什么选择来新加坡工作，面对高压截止期限通常如何应对？”',
  '面试官轻点你的简历：“分享一次你处理棘手客户或紧急交付任务的经历。”',
  '人事干脆地提问：“我们团队节奏很快且经常身兼数职，为什么第一天就能放心地把任务交给你？”',
];

export function startJobInterview(
  state: GameState,
  jobId: string,
  rng: RngFn = Math.random,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  const job = getJobLocalized(jobId, lang);
  if (!job) {
    return { state, ok: false, message: lang === 'zh' ? '未找到该招聘岗位。' : 'Job listing not found.' };
  }

  const elig = checkJobEligibility(state, job, lang);
  if (!elig.eligible) {
    return { state, ok: false, message: elig.reasons[0] };
  }

  if (state.timeRemaining < 2) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '参加面试需要 2 点行动力。' : 'Need 2 AP to attend an interview.',
    };
  }
  if (state.stats.energy < 15) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '太疲惫了（至少需要 15 点精力）才能发挥正常水平。' : 'Too exhausted (need 15+ Energy) to interview well.',
    };
  }

  const pool = lang === 'zh' ? INTERVIEW_QUESTIONS_ZH : INTERVIEW_QUESTIONS_EN;
  const prompt = pool[Math.floor(rng() * pool.length)];

  const modal: InterviewModalState = {
    jobId: job.id,
    jobTitle: job.title,
    companyName: job.companyName,
    stage: 'question',
    questionPrompt: prompt,
    options:
      lang === 'zh'
        ? [
            {
              id: 'opt_confident',
              label: '用具体业绩指标展示你的适应力与即战力',
              style: 'confident',
              bonusChance: 0.14,
            },
            {
              id: 'opt_practical',
              label: '给出一个脚踏实地的真实问题解决案例',
              style: 'practical',
              bonusChance: 0.18,
            },
            {
              id: 'opt_humble',
              label: '强调团队配合、学习意愿与长期稳定承诺',
              style: 'humble',
              bonusChance: 0.12,
            },
          ]
        : [
            {
              id: 'opt_confident',
              label: 'Highlight concrete metrics, adaptability, and immediate readiness',
              style: 'confident',
              bonusChance: 0.14,
            },
            {
              id: 'opt_practical',
              label: 'Give a grounded real-life problem-solving example',
              style: 'practical',
              bonusChance: 0.18,
            },
            {
              id: 'opt_humble',
              label: 'Emphasise teamwork, coachability, and long-term commitment',
              style: 'humble',
              bonusChance: 0.12,
            },
          ],
  };

  return {
    state: {
      ...state,
      timeRemaining: state.timeRemaining - 2,
      stats: applyStatsDelta(state.stats, { energy: -10, stress: 5 }, getStatCaps(state)),
      pendingInterview: modal,
    },
    ok: true,
    message: lang === 'zh' ? `正在前往 ${job.companyName} 面试...` : `Attending interview at ${job.companyName}...`,
  };
}

export function resolveInterviewAnswer(
  state: GameState,
  optionId: string,
  rng: RngFn = Math.random,
  lang: Language = 'en'
): GameState {
  const modal = state.pendingInterview;
  if (!modal) return state;
  const job = getJobLocalized(modal.jobId, lang);
  if (!job) return { ...state, pendingInterview: null };

  const chosen = modal.options.find((o) => o.id === optionId) ?? modal.options[0];
  const effectiveRep = getEffectiveReputation(state);

  const diff = DIFFICULTIES[state.difficulty];
  const skillEdge = Math.max(0, (state.stats.skills - job.minSkills) * 0.008);
  const repEdge = Math.max(0, (effectiveRep - job.minReputation) * 0.006);
  const fatiguePenalty = state.stats.energy < 25 ? 0.12 : 0;
  const firedPenalty = (state.firedCount ?? 0) * 0.12;
  const passChance = Math.min(
    0.95,
    Math.max(
      0.1,
      0.6 + skillEdge + repEdge + chosen.bonusChance + diff.interviewPassModifier - fatiguePenalty - firedPenalty
    )
  );

  const passed = rng() < passChance;
  const personaSalaryBonus = CHARACTERS[state.characterId]?.traits?.salaryBonusPct ?? 0;
  const baseOffer = Math.round(job.dailyPay * diff.salaryMultiplier * (1 + personaSalaryBonus));

  if (passed) {
    return {
      ...state,
      pendingInterview: {
        ...modal,
        stage: 'negotiate',
        passed: true,
        offerSalary: baseOffer,
        resultMessage:
          lang === 'zh'
            ? `好消息！${job.companyName} 愿意录用你，开出每班 $${baseOffer} 的薪资。要直接接受还是尝试谈薪？`
            : `Great news! ${job.companyName} wants to offer you $${baseOffer}/shift. Will you accept or try negotiating?`,
      },
    };
  }

  return {
    ...state,
    rejectedJobCooldowns: {
      ...state.rejectedJobCooldowns,
      [job.id]: state.day + 2,
    },
    stats: applyStatsDelta(state.stats, { happiness: -6, stress: 6 }, getStatCaps(state)),
    pendingInterview: {
      ...modal,
      stage: 'result',
      passed: false,
      resultMessage:
        lang === 'zh'
          ? `${job.companyName} 最终选择了另一位候选人（“我们会将你的简历保留在人才库”）。2天后可再次申请，或先提升技能与声望。`
          : `${job.companyName} went with another candidate ("We’ll keep your CV on file"). You can reapply in 2 days or boost your Skills/Reputation.`,
    },
  };
}

export function finalizeInterviewOffer(
  state: GameState,
  negotiate: boolean,
  rng: RngFn = Math.random,
  lang: Language = 'en'
): GameState {
  const modal = state.pendingInterview;
  if (!modal || !modal.passed) return { ...state, pendingInterview: null };
  const job = getJobLocalized(modal.jobId, lang);
  if (!job) return { ...state, pendingInterview: null };

  let bonusPct = 0;
  let message =
    lang === 'zh'
      ? `已签约入职 ${job.companyName}，薪资 $${modal.offerSalary}/班！`
      : `Signed offer with ${job.companyName} at $${modal.offerSalary}/shift!`;

  if (negotiate) {
    const rep = getEffectiveReputation(state);
    const negChance = 0.45 + (rep / 100) * 0.35;
    if (rng() < negChance) {
      bonusPct = 10;
      const bumped = Math.round((modal.offerSalary ?? job.dailyPay) * 1.1);
      message =
        lang === 'zh'
          ? `谈薪成功！${job.companyName} 同意将薪资上调 10%（每班 $${bumped}）！`
          : `Smooth negotiation! ${job.companyName} bumped your pay by +10% ($${bumped}/shift)!`;
    } else if (rng() < 0.25) {
      return {
        ...state,
        stats: applyStatsDelta(state.stats, { happiness: -8, stress: 8 }, getStatCaps(state)),
        pendingInterview: {
          ...modal,
          stage: 'result',
          passed: false,
          resultMessage:
            lang === 'zh'
              ? '可惜——人事认为你的期望薪资超出预算，撤回了录用通知。就当吸取一次经验吧。'
              : 'Ouch — HR felt the salary counter was above budget and withdrew the offer. Good lesson for next time.',
        },
      };
    } else {
      message =
        lang === 'zh'
          ? `人事坚持 $${modal.offerSalary}/班的标准报价，但欣赏你的自信，正式确认录用！`
          : `HR held firm at $${modal.offerSalary}/shift, but respected your confidence and confirmed your hire!`;
    }
  }

  const workReminder =
    lang === 'zh'
      ? ' 记得每天打开「今日行动 → 上班与求职应聘」点击打卡上班领薪！'
      : ' Remember to open Take Action → Work & Find Jobs and click Work Shift every day to earn your pay!';

  return {
    ...state,
    unemployedDaysStreak: 0,
    activeJob: {
      jobId: job.id,
      daysWorked: 0,
      shiftsCompletedTotal: 0,
      salaryBonusPct: bonusPct,
      workedToday: false,
      performanceScore: 70,
      salaryDelayedDays: 0,
      pendingDelayedPay: 0,
      missedShiftsStreak: 0,
      missedShiftsTotal: 0,
    },
    stats: applyStatsDelta(state.stats, { happiness: 10, reputation: 4, stress: -6 }, getStatCaps(state)),
    lifetimeStats: {
      ...state.lifetimeStats,
      jobsHeldIds: Array.from(new Set([...(state.lifetimeStats.jobsHeldIds ?? []), job.id])),
    },
    pendingInterview: {
      ...modal,
      stage: 'result',
      resultMessage: `${message}${workReminder}`,
    },
  };
}

export function buildIllegalWorkEnding(
  state: GameState,
  kind: 'illegal_delivery' | 'illegal_student_fulltime' | 'student_attendance_revoked',
  lang: Language = 'en'
): EndingResult {
  const netWorth = calculateNetWorth(state);
  const score = Math.max(0, state.day * 15);
  if (kind === 'student_attendance_revoked') {
    const attended = state.studentClassesAttended ?? 0;
    return {
      id: 'financial_disaster',
      earlyReason: kind,
      title:
        lang === 'zh'
          ? '期中出勤率不达标：学生准证被吊销'
          : 'Mid-Term Audit Failed: Student Pass Revoked',
      subtitle:
        lang === 'zh'
          ? `前 19 天仅上课打卡 ${attended} 次，未达 ICA 与校方最低出勤要求`
          : `Only ${attended} class check-ins by mid-term — below ICA attendance requirements`,
      badge: lang === 'zh' ? '🎓 准证吊销' : '🎓 Pass Revoked',
      isVictory: false,
      isEarlyGameOver: true,
      finalNetWorth: netWorth,
      score,
      summary:
        lang === 'zh'
          ? `期中教学审查发现你仅完成了 ${attended} 次上课打卡（最低需 10 次）。校方按规定上报 ICA，你的学生准证被正式取消，不得不提前结束新加坡旅程。`
          : `During the mid-term attendance audit, the university recorded only ${attended} class check-ins (minimum 10 required). Following ICA compliance rules, your Student Pass was revoked.`,
      epilogue:
        lang === 'zh'
          ? '在樟宜机场办理登机时你暗下决心：拿学生准证留在新加坡，打工赚生活费固然重要，但千万不能忘了按时上课打卡。'
          : 'At Changi departure hall, you realize a hard truth of Student Pass life in Singapore: hustling pays the bills, but showing up for class keeps you in the country.',
    };
  }
  if (kind === 'illegal_delivery') {
    return lang === 'zh'
      ? {
          id: 'financial_disaster',
          earlyReason: kind,
          title: '违规接单外送被抓获遣返',
          subtitle: '非公民从事全岛外送被人力部稽查当场查处',
          badge: '🚨 违规执法',
          isVictory: false,
          isEarlyGameOver: true,
          finalNetWorth: netWorth,
          score,
          summary:
            '作为非公民持准证接单跑外送被执法人员现场核查抓获，工作准证当场被吊销并被遣返离境。',
          epilogue:
            '心存侥幸总有风险——在新加坡守住合规底线，才能长久安稳地走完这四十天。',
        }
      : {
          id: 'financial_disaster',
          earlyReason: kind,
          title: 'Caught Working Illegal Delivery & Evicted',
          subtitle: 'Enforcement spot-check caught a non-citizen doing delivery rider shifts',
          badge: '🚨 Pass Revoked',
          isVictory: false,
          isEarlyGameOver: true,
          finalNetWorth: netWorth,
          score,
          summary:
            'An enforcement spot-check caught you riding delivery without citizen/PR status, revoking your pass and terminating your lease immediately.',
          epilogue:
            'Taking illegal shortcuts in Singapore carries steep risks. Next run, stick to pass-compliant careers.',
        };
  }
  return lang === 'zh'
    ? {
        id: 'financial_disaster',
        earlyReason: kind,
        title: '学生准证违规做全职被抓获遣返',
        subtitle: '持学生准证从事全职受雇工作被当局稽查查处',
        badge: '🚨 准证吊销',
        isVictory: false,
        isEarlyGameOver: true,
        finalNetWorth: netWorth,
        score,
        summary:
          '持学生准证违规全职上班被人力部与移民局联合稽查发现，学生证被吊销并限期遣返离境。',
        epilogue:
          '兼职十六小时与自由创意接单才是稳妥之路——下一次别再冒险踩准证红线。',
      }
    : {
        id: 'financial_disaster',
        earlyReason: kind,
        title: 'Caught Working Illegal Full-Time & Evicted',
        subtitle: 'Student Pass compliance check caught unauthorized full-time employment',
        badge: '🚨 Pass Revoked',
        isVictory: false,
        isEarlyGameOver: true,
        finalNetWorth: netWorth,
        score,
        summary:
          'An enforcement check caught you working an unauthorized full-time job on a Student Pass, cancelling your pass and terminating your lease.',
        epilogue:
          'Stick to part-time shifts within the 16h cap or approved freelance creative work next run.',
      };
}

export function workJobShift(
  state: GameState,
  lang: Language = 'en',
  rng: RngFn = Math.random
): { state: GameState; ok: boolean; message: string } {
  if (!state.activeJob) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '你目前还没有工作，请先申请面试！' : 'You do not have an active job. Apply for one first!',
    };
  }
  const job = getJobLocalized(state.activeJob.jobId, lang);
  if (!job) return { state, ok: false, message: 'Job definition missing.' };

  if (state.activeJob.workedToday) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '今天已经上过班了。' : 'You already completed today’s shift.',
    };
  }

  if (
    state.characterId === 'intl_student' &&
    job.isPartTimeFriendly &&
    state.studentHoursWorkedThisCycle >= 16 &&
    job.stability !== 'Self-Employed'
  ) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '本5天周期的学生准证兼职合法上限（16小时）已满。可尝试市集倒卖、学习或创意自由接单！'
          : 'Student Pass legal cap reached (16h this 5-day cycle). Try trading, studying, or freelance creative gigs instead!',
    };
  }

  if (state.timeRemaining < job.shiftTimeCost) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `完成一班工作需要 ${job.shiftTimeCost} 点行动力。`
          : `Need ${job.shiftTimeCost} AP to work a full shift.`,
    };
  }
  if (state.stats.health < 30) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? '身体太虚弱了（健康需至少 30），请先去诊所看病或休息恢复再上班！'
          : 'Too sick to work a full shift (need 30+ Health). Visit a clinic or rest first!',
    };
  }
  if (state.stats.energy < job.energyCost) {
    return {
      state,
      ok: false,
      message:
        lang === 'zh'
          ? `太疲惫了！至少需要 ${job.energyCost} 点精力。`
          : `Too tired! Need at least ${job.energyCost} Energy.`,
    };
  }

  const isIllegalRider = job.category === 'delivery_worker' && state.characterId !== 'local_grad';
  const isIllegalStudentFullTime = state.characterId === 'intl_student' && !job.isPartTimeFriendly;

  if ((isIllegalRider || isIllegalStudentFullTime) && rng() < 0.08) {
    if (isIllegalStudentFullTime && !isIllegalRider && (state.studentFullTimeWarnings ?? 0) === 0) {
      const nextStats = applyStatsDelta(
        state.stats,
        { reputation: -50, stress: 36, happiness: -24 },
        getStatCaps(state)
      );
      return {
        state: {
          ...state,
          activeJob: null,
          studentFullTimeWarnings: 1,
          stats: nextStats,
        },
        ok: true,
        message:
          lang === 'zh'
            ? '⚠️ 移民局/人力部合规警告（初犯）！学生准证违规做全职被查获：你失去了这份工作且声望 -50、压力 +36、心情 -24。若再犯将被直接吊销学生证并遣返！'
            : '⚠️ ICA/MOM Compliance Warning (1st Offense)! Caught working full-time on a Student Pass — you lost your job, -50 Reputation, +36 Stress, and -24 Happiness. A second offense means immediate eviction!',
      };
    }
    const kind = isIllegalRider ? 'illegal_delivery' : 'illegal_student_fulltime';
    return {
      state: {
        ...state,
        phase: 'ended',
        ending: buildIllegalWorkEnding(state, kind, lang),
      },
      ok: true,
      message: isIllegalRider
        ? lang === 'zh'
          ? '突发稽查！你因非公民违规从事外送被抓获，准证被吊销并被遣返离境。'
          : 'Enforcement spot-check! Caught doing illegal delivery shifts — pass revoked & evicted.'
        : lang === 'zh'
        ? '突发稽查（再犯）！学生准证再次违规从事全职工作被抓获，准证被吊销并被遣返离境。'
        : 'Enforcement spot-check (2nd Offense)! Caught working illegal full-time on Student Pass again — evicted.',
    };
  }

  const diff = DIFFICULTIES[state.difficulty];
  const personaSalaryBonus = CHARACTERS[state.characterId]?.traits?.salaryBonusPct ?? 0;
  const basePay =
    job.dailyPay *
    diff.salaryMultiplier *
    (1 + state.activeJob.salaryBonusPct / 100 + personaSalaryBonus);
  const selfEmployedFatigue = state.stats.energy < 35 && job.stability === 'Self-Employed' ? 0.85 : 1.0;
  const burnoutFactor = state.stats.stress >= 85 ? 0.8 : 1.0;
  const shiftPay = Math.round(basePay * selfEmployedFatigue * burnoutFactor);

  const isDelayed = state.activeJob.salaryDelayedDays > 0;
  const cashPaidNow = isDelayed ? 0 : shiftPay;
  const pendingAdded = isDelayed ? shiftPay : 0;

  let promotedJobId = state.activeJob.jobId;
  let promoMsg = '';
  const nextShifts = state.activeJob.shiftsCompletedTotal + 1;
  if (
    job.promotionTargetId &&
    job.promotionDaysRequired &&
    nextShifts >= job.promotionDaysRequired
  ) {
    const target = getJobLocalized(job.promotionTargetId, lang);
    if (target && hasJobPassAccess(state, target)) {
      promotedJobId = target.id;
      promoMsg = lang === 'zh' ? ` 恭喜晋升为「${target.title}」！` : ` PROMOTED to ${target.title}!`;
    }
  }

  const addedStudentHours =
    state.characterId === 'intl_student' && job.stability !== 'Self-Employed' ? 5 : 0;

  const nextConsecutiveShifts = (state.activeJob.consecutiveShifts ?? 0) + 1;

  let nextState: GameState = {
    ...state,
    cash: state.cash + cashPaidNow,
    timeRemaining: state.timeRemaining - job.shiftTimeCost,
    studentHoursWorkedThisCycle: state.studentHoursWorkedThisCycle + addedStudentHours,
    activeJob: {
      ...state.activeJob,
      jobId: promotedJobId,
      daysWorked: state.activeJob.daysWorked + 1,
      shiftsCompletedTotal: nextShifts,
      workedToday: true,
      missedShiftsStreak: 0,
      consecutiveShifts: nextConsecutiveShifts,
      performanceScore: Math.min(100, state.activeJob.performanceScore + 4),
      pendingDelayedPay: state.activeJob.pendingDelayedPay + pendingAdded,
    },
    stats: applyStatsDelta(
      state.stats,
      {
        energy: -job.energyCost,
        stress: job.stressGain,
        skills: job.skillGainPerShift,
        reputation: job.repGainPerShift,
        happiness: promoMsg ? 12 : -2,
      },
      getStatCaps(state)
    ),
    todayLedger: {
      ...state.todayLedger,
      incomeWork: state.todayLedger.incomeWork + cashPaidNow,
    },
    lifetimeStats: {
      ...state.lifetimeStats,
      totalEarnedWork: state.lifetimeStats.totalEarnedWork + cashPaidNow,
      shiftsWorked: state.lifetimeStats.shiftsWorked + 1,
    },
  };

  if (
    state.activeJob.jobId === 'job_software_dev' &&
    nextConsecutiveShifts >= 6 &&
    nextState.stats.skills > 80 &&
    state.npcs.jiahao &&
    !state.npcs.jiahao.unlocked &&
    !nextState.pendingEvent
  ) {
    const jiahaoEv = GAME_EVENTS.find((e) => e.id === 'ev_jiahao_unexpected_friendship');
    if (jiahaoEv) {
      nextState = {
        ...nextState,
        pendingEvent: buildEventModal(nextState, jiahaoEv, lang),
      };
    }
  }

  const burnoutNote =
    burnoutFactor < 1
      ? lang === 'zh'
        ? '（高压过劳导致产出打八折）'
        : ' (Burnout reduced pay by 20%)'
      : '';

  return {
    state: nextState,
    ok: true,
    message: isDelayed
      ? lang === 'zh'
        ? `在 ${job.companyName} 完成工作，薪资 $${shiftPay} 因系统延迟暂记待发。${promoMsg}${burnoutNote}`
        : `Completed shift at ${job.companyName}. $${shiftPay} queued (payroll delay).${promoMsg}${burnoutNote}`
      : lang === 'zh'
      ? `在 ${job.companyName} 完成班次！收入 $${shiftPay}。${promoMsg}${burnoutNote}`
      : `Completed shift at ${job.companyName}! Earned $${shiftPay}.${promoMsg}${burnoutNote}`,
  };
}

export function quitCurrentJob(state: GameState): GameState {
  if (!state.activeJob) return state;
  return {
    ...state,
    activeJob: null,
    stats: applyStatsDelta(state.stats, { stress: -8 }, getStatCaps(state)),
  };
}

export function performSideGig(
  state: GameState,
  gigId: string,
  rng: RngFn = Math.random,
  lang: Language = 'en'
): { state: GameState; ok: boolean; message: string } {
  const gig = getSideGigLocalized(gigId, lang);
  if (!gig) return { state, ok: false, message: lang === 'zh' ? '未找到该零工。' : 'Side gig not found.' };

  if (state.sideGigsDoneToday >= 2) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '每天最多接 2 单临时零工。' : 'Max 2 side gigs per day reached.',
    };
  }
  if (gig.locations !== 'any' && !gig.locations.includes(state.currentLocation)) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? '该零工不在你当前所在的区域。' : 'This gig is not available in your current district.',
    };
  }
  if (state.stats.skills < gig.minSkills) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? `需要技能 ${gig.minSkills}。` : `Requires Skills ${gig.minSkills}.`,
    };
  }
  if (getEffectiveReputation(state) < gig.minReputation) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? `需要声望 ${gig.minReputation}。` : `Requires Reputation ${gig.minReputation}.`,
    };
  }
  if (state.timeRemaining < gig.timeCost) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? `需要 ${gig.timeCost} 点行动力。` : `Need ${gig.timeCost} AP.`,
    };
  }
  if (state.stats.energy < gig.energyCost) {
    return {
      state,
      ok: false,
      message: lang === 'zh' ? `需要 ${gig.energyCost} 点精力。` : `Need ${gig.energyCost} Energy.`,
    };
  }

  const diff = DIFFICULTIES[state.difficulty];
  const rawPay = gig.payMin + rng() * (gig.payMax - gig.payMin);
  const pay = Math.round(rawPay * diff.salaryMultiplier);

  return {
    state: {
      ...state,
      cash: state.cash + pay,
      timeRemaining: state.timeRemaining - gig.timeCost,
      sideGigsDoneToday: state.sideGigsDoneToday + 1,
      stats: applyStatsDelta(
        state.stats,
        {
          energy: -gig.energyCost,
          stress: gig.stressGain,
          skills: gig.skillGain,
          reputation: gig.repGain,
        },
        getStatCaps(state)
      ),
      todayLedger: {
        ...state.todayLedger,
        incomeWork: state.todayLedger.incomeWork + pay,
      },
      lifetimeStats: {
        ...state.lifetimeStats,
        totalEarnedWork: state.lifetimeStats.totalEarnedWork + pay,
        gigsCompleted: state.lifetimeStats.gigsCompleted + 1,
      },
    },
    ok: true,
    message:
      lang === 'zh'
        ? `完成「${gig.title}」，赚取 $${pay}！`
        : `Completed "${gig.title}" and earned $${pay}!`,
  };
}
