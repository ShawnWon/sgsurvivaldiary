import React, { useState } from 'react';
import { DIFFICULTIES } from '../data/characters';
import { calculateNetWorth, getDailyExpensesBreakdown } from '../engine/economyEngine';
import { getMealLabel } from '../i18n/localize';
import { UI_STRINGS, type Language } from '../i18n/ui';
import type { GameState } from '../types/game';
import { ArrowRightLeft, CreditCard, Landmark, Receipt } from 'lucide-react';

interface BankViewProps {
  lang: Language;
  state: GameState;
  onDeposit: (amount: number) => void;
  onWithdraw: (amount: number) => void;
  onRepayDebt: (amount: number, source: 'cash' | 'bank') => void;
}

export const BankView: React.FC<BankViewProps> = ({
  lang,
  state,
  onDeposit,
  onWithdraw,
  onRepayDebt,
}) => {
  const [bankAmount, setBankAmount] = useState<string>('200');
  const [debtAmount, setDebtAmount] = useState<string>('300');

  const t = UI_STRINGS[lang];
  const diff = DIFFICULTIES[state.difficulty];
  const expenses = getDailyExpensesBreakdown(state);
  const netWorth = calculateNetWorth(state);
  const parsedBank = Math.max(0, Math.floor(Number(bankAmount) || 0));
  const parsedDebt = Math.max(0, Math.floor(Number(debtAmount) || 0));

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Bank Savings Card */}
        <div className="win-panel overflow-hidden">
          <div className="win-titlebar-teal px-4 py-2.5 flex items-center justify-between">
            <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
              <Landmark className="w-4 h-4" />
              <span>{t.bankTitle}</span>
            </div>
            <span className="text-xs font-mono-num bg-white/15 px-2.5 py-0.5 rounded-full">
              {t.bankInterestRate}
            </span>
          </div>

          <div className="p-4 space-y-3.5">
            <div className="grid grid-cols-2 gap-2.5 font-mono-num">
              <div className="win-panel-inset p-3.5">
                <div className="text-[11px] text-slate-500">{t.cashOnHand}</div>
                <div className="text-lg font-extrabold text-emerald-600">
                  ${state.cash.toLocaleString()}
                </div>
              </div>
              <div className="win-panel-inset p-3.5">
                <div className="text-[11px] text-slate-500">{t.bankSavings}</div>
                <div className="text-lg font-extrabold text-teal-700">
                  ${state.bankSavings.toLocaleString()}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <input
                type="number"
                min={1}
                value={bankAmount}
                onChange={(e) => setBankAmount(e.target.value)}
                className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm font-mono-num w-32 focus:outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal-500/20"
              />
              <button
                type="button"
                disabled={parsedBank <= 0 || parsedBank > state.cash}
                onClick={() => onDeposit(parsedBank)}
                className="win-btn px-3.5 py-2 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowRightLeft className="w-3.5 h-3.5" /> {t.deposit}
              </button>
              <button
                type="button"
                disabled={parsedBank <= 0 || parsedBank > state.bankSavings}
                onClick={() => onWithdraw(parsedBank)}
                className="win-btn px-3.5 py-2 text-xs font-semibold cursor-pointer"
              >
                {t.withdraw}
              </button>
            </div>
            <p className="text-xs text-slate-500">{t.bankHint}</p>
          </div>
        </div>

        {/* Debt Repayment Card */}
        <div className="win-panel overflow-hidden">
          <div className="win-titlebar px-4 py-2.5 flex items-center justify-between">
            <div className="font-bold text-xs sm:text-sm flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-rose-400" />
              <span>{t.debtTitle}</span>
            </div>
            <span className="text-xs font-mono-num bg-white/15 px-2.5 py-0.5 rounded-full">
              {(diff.dailyDebtInterestRate * 100).toFixed(1)}
              {t.dailyInterestSuffix}
            </span>
          </div>

          <div className="p-4 space-y-3.5">
            <div className="grid grid-cols-2 gap-2.5 font-mono-num">
              <div className="win-panel-inset p-3.5">
                <div className="text-[11px] text-slate-500">{t.remainingDebt}</div>
                <div className="text-lg font-extrabold text-rose-600">
                  ${state.debt.toLocaleString()}
                </div>
              </div>
              <div className="win-panel-inset p-3.5">
                <div className="text-[11px] text-slate-500">{t.totalNetWorth}</div>
                <div
                  className={`text-lg font-extrabold ${
                    netWorth >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {netWorth >= 0 ? `$${netWorth.toLocaleString()}` : `-$${Math.abs(netWorth).toLocaleString()}`}
                </div>
              </div>
            </div>

            {state.debt === 0 ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3.5 text-xs font-bold text-emerald-800">
                🎉 {t.debtFreeBanner}
              </div>
            ) : (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="number"
                    min={1}
                    value={debtAmount}
                    onChange={(e) => setDebtAmount(e.target.value)}
                    className="bg-white border border-slate-300 rounded-xl px-3 py-2 text-sm font-mono-num w-28 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20"
                  />
                  <button
                    type="button"
                    disabled={parsedDebt <= 0 || state.cash < Math.min(parsedDebt, state.debt)}
                    onClick={() => onRepayDebt(Math.min(parsedDebt, state.debt), 'cash')}
                    className="win-btn-primary px-3.5 py-2 text-xs font-semibold cursor-pointer"
                  >
                    {t.payWithCash}
                  </button>
                  <button
                    type="button"
                    disabled={parsedDebt <= 0 || state.bankSavings < Math.min(parsedDebt, state.debt)}
                    onClick={() => onRepayDebt(Math.min(parsedDebt, state.debt), 'bank')}
                    className="win-btn px-3.5 py-2 text-xs font-semibold cursor-pointer"
                  >
                    {t.payWithBank}
                  </button>
                  <button
                    type="button"
                    disabled={state.cash < state.debt && state.bankSavings < state.debt}
                    onClick={() =>
                      onRepayDebt(state.debt, state.cash >= state.debt ? 'cash' : 'bank')
                    }
                    className="win-btn px-3 py-2 text-xs font-semibold cursor-pointer"
                  >
                    {t.clearAll}
                  </button>
                </div>
                <p className="text-xs text-slate-500">{t.debtHint}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Nightly Bills Forecast & Today's Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="win-panel p-4 space-y-3">
          <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
            <Receipt className="w-4 h-4 text-rose-500" />
            <span>{t.tonightDeductions}</span>
          </div>
          <div className="win-panel-inset p-3.5 space-y-2 text-xs font-mono-num">
            <div className="flex justify-between">
              <span className="text-slate-600">
                {t.housingRent} ({state.tempRentSurchargeDays > 0 ? t.inclUtilitySpike : t.standardLabel}):
              </span>
              <span className="font-bold text-slate-900">${expenses.rent}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">
                {t.dailyMeals} ({getMealLabel(state.lifestyle.meal, lang)}):
              </span>
              <span className="font-bold text-slate-900">${expenses.food}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{t.transportBaseline}</span>
              <span className="font-bold text-slate-900">${expenses.transport}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{t.mobileInternet}</span>
              <span className="font-bold text-slate-900">${expenses.bills}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{t.familyRemittance}</span>
              <span className="font-bold text-slate-900">${expenses.remittance}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200 text-sm font-extrabold text-rose-600">
              <span>{t.totalTonight}</span>
              <span>-${expenses.total}</span>
            </div>
          </div>
        </div>

        <div className="win-panel p-4 space-y-3">
          <div className="font-bold text-sm text-slate-900">
            {t.todayLedgerTitle} ({lang === 'zh' ? `第 ${state.day} 天` : `Day ${state.day}`})
          </div>
          <div className="win-panel-inset p-3.5 space-y-2 text-xs font-mono-num">
            <div className="flex justify-between text-emerald-600">
              <span>{t.workGigIncome}</span>
              <span className="font-bold">+${state.todayLedger.incomeWork}</span>
            </div>
            <div className="flex justify-between text-emerald-600">
              <span>{t.marketSalesRev}</span>
              <span className="font-bold">+${state.todayLedger.incomeTrading}</span>
            </div>
            <div className="flex justify-between text-emerald-600">
              <span>{t.otherWindfalls}</span>
              <span className="font-bold">+${state.todayLedger.incomeOther}</span>
            </div>
            <div className="flex justify-between text-rose-600">
              <span>{t.transitFaresToday}</span>
              <span className="font-bold">-${state.todayLedger.expenseTransport}</span>
            </div>
            <div className="flex justify-between text-rose-600">
              <span>{t.debtPaidToday}</span>
              <span className="font-bold">-${state.todayLedger.expenseDebtPaid}</span>
            </div>
            <div className="flex justify-between text-rose-600">
              <span>{t.otherSpendingToday}</span>
              <span className="font-bold">-${state.todayLedger.expenseOther}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
