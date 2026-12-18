"use client";

import { useMemo, useState } from "react";
import { Calculator } from "lucide-react";

interface CompoundCalculatorProps {
  title?: string;
  defaultPrincipal?: number;
  defaultMonthly?: number;
  defaultRate?: number;
  defaultYears?: number;
}

export function CompoundCalculator({
  title = "FinTech 複利與報酬試算器",
  defaultPrincipal = 100000,
  defaultMonthly = 5000,
  defaultRate = 6,
  defaultYears = 10,
}: CompoundCalculatorProps) {
  const [principal, setPrincipal] = useState(defaultPrincipal);
  const [monthly, setMonthly] = useState(defaultMonthly);
  const [annualRate, setAnnualRate] = useState(defaultRate);
  const [years, setYears] = useState(defaultYears);
  const [feeRate, setFeeRate] = useState(1.0);

  const stats = useMemo(() => {
    const months = years * 12;
    const netAnnualRate = Math.max(0, annualRate - feeRate) / 100;
    const monthlyRate = netAnnualRate / 12;

    let totalValue = principal;
    let totalInvested = principal;

    for (let m = 0; m < months; m++) {
      totalValue = totalValue * (1 + monthlyRate) + monthly;
      totalInvested += monthly;
    }

    // Gross without fee for comparison
    const grossMonthlyRate = annualRate / 100 / 12;
    let grossValue = principal;
    for (let m = 0; m < months; m++) {
      grossValue = grossValue * (1 + grossMonthlyRate) + monthly;
    }

    const totalGain = Math.max(0, totalValue - totalInvested);
    const feeDrag = Math.max(0, grossValue - totalValue);
    const investedPct = totalValue > 0 ? (totalInvested / totalValue) * 100 : 100;

    return {
      totalValue: Math.round(totalValue),
      totalInvested: Math.round(totalInvested),
      totalGain: Math.round(totalGain),
      feeDrag: Math.round(feeDrag),
      investedPct: Math.min(100, Math.max(0, investedPct)),
    };
  }, [principal, monthly, annualRate, years, feeRate]);

  const fmt = (n: number) =>
    new Intl.NumberFormat("zh-TW", {
      style: "currency",
      currency: "TWD",
      maximumFractionDigits: 0,
    }).format(n);

  return (
    <div className="not-prose my-8 rounded-2xl border border-zinc-200 bg-gradient-to-br from-white to-zinc-50 p-6 shadow-sm dark:border-zinc-800 dark:from-zinc-900 dark:to-zinc-950">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100">
          <Calculator className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
          <span>{title}</span>
        </div>
        <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          互動元件
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <div className="flex justify-between">
            <span>期初本金</span>
            <span className="font-mono text-zinc-900 dark:text-zinc-100">
              {fmt(principal)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={1000000}
            step={10000}
            value={principal}
            onChange={(e) => setPrincipal(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>

        <label className="space-y-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <div className="flex justify-between">
            <span>每月定期定額</span>
            <span className="font-mono text-zinc-900 dark:text-zinc-100">
              {fmt(monthly)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={50000}
            step={1000}
            value={monthly}
            onChange={(e) => setMonthly(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>

        <label className="space-y-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <div className="flex justify-between">
            <span>預期年化報酬率</span>
            <span className="font-mono text-zinc-900 dark:text-zinc-100">
              {annualRate.toFixed(1)}%
            </span>
          </div>
          <input
            type="range"
            min={1}
            max={15}
            step={0.5}
            value={annualRate}
            onChange={(e) => setAnnualRate(Number(e.target.value))}
            className="w-full accent-emerald-600"
          />
        </label>

        <label className="space-y-1.5 text-xs font-medium text-zinc-600 dark:text-zinc-400">
          <div className="flex justify-between">
            <span>投資年限 / 平台管理費率</span>
            <span className="font-mono text-zinc-900 dark:text-zinc-100">
              {years} 年 · 費率 {feeRate.toFixed(1)}%
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="range"
              min={1}
              max={30}
              step={1}
              value={years}
              onChange={(e) => setYears(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
            <input
              type="range"
              min={0}
              max={3}
              step={0.1}
              value={feeRate}
              onChange={(e) => setFeeRate(Number(e.target.value))}
              className="w-full accent-amber-500"
            />
          </div>
        </label>
      </div>

      <div className="mt-6 rounded-xl border border-zinc-200/80 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="grid gap-3 sm:grid-cols-3">
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              扣除費用後期末總資產
            </p>
            <p className="mt-0.5 font-mono text-lg font-bold text-emerald-600 dark:text-emerald-400">
              {fmt(stats.totalValue)}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              累計投入本金 / 複利收益
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-zinc-800 dark:text-zinc-200">
              {fmt(stats.totalInvested)} / +{fmt(stats.totalGain)}
            </p>
          </div>
          <div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              管理費長期侵蝕金額
            </p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-amber-600 dark:text-amber-400">
              -{fmt(stats.feeDrag)}
            </p>
          </div>
        </div>

        <div className="mt-4">
          <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-emerald-500/20">
            <div
              className="bg-zinc-400 transition-all dark:bg-zinc-500"
              style={{ width: `${stats.investedPct}%` }}
            />
            <div
              className="bg-emerald-500 transition-all"
              style={{ width: `${100 - stats.investedPct}%` }}
            />
          </div>
          <div className="mt-1.5 flex justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
            <span>灰色：投入本金 ({stats.investedPct.toFixed(0)}%)</span>
            <span>綠色：複利成長 ({(100 - stats.investedPct).toFixed(0)}%)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
