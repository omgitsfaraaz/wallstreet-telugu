"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { BarChart3, Info, TrendingUp } from "lucide-react";
import { PERFORMANCE_SERIES, type EquityPoint } from "@/data/trading-data";
import { cn } from "@/lib/utils";

type ChartView = "equity" | "monthly";

function formatUsd(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ payload: EquityPoint }>;
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  const point = payload[0].payload;

  return (
    <div className="rounded-xl border border-[#D4AF37]/30 bg-[#0B1120]/95 p-3.5 text-xs shadow-2xl backdrop-blur-md">
      <p className="font-semibold text-[#E6C975]">{label} 2026 Cycle</p>
      <div className="mt-2 space-y-1 font-mono tabular-nums">
        <div className="flex items-center justify-between gap-6">
          <span className="text-[#94A3B8]">Account Equity</span>
          <span className="font-semibold text-[#F5F7FA]">
            {formatUsd(point.equity)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="text-[#94A3B8]">Monthly Net P&amp;L</span>
          <span
            className={cn(
              "font-semibold",
              point.monthlyPnl >= 0 ? "text-emerald-400" : "text-rose-400"
            )}
          >
            {point.monthlyPnl >= 0 ? "+" : ""}
            {formatUsd(point.monthlyPnl)}
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="text-[#94A3B8]">Win Rate / Trades</span>
          <span className="text-[#F5F7FA]">
            {point.winRate}% ({point.trades})
          </span>
        </div>
        <div className="flex items-center justify-between gap-6">
          <span className="text-[#94A3B8]">Max Drawdown</span>
          <span className="text-amber-300">{point.drawdown}%</span>
        </div>
      </div>
    </div>
  );
}

export function PerformanceCharts({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [view, setView] = useState<ChartView>("equity");

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0B1120]/90 p-5 sm:p-7">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] pb-5 sm:flex-row sm:items-center">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="font-serif text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
              {view === "equity"
                ? "Cumulative Equity Curve"
                : "Monthly Realized P&L Breakdown"}
            </h3>
            <span className="inline-flex items-center gap-1 rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#E6C975]">
              <Info className="h-3 w-3" />
              Illustrative Sample Series
            </span>
          </div>
          <p className="mt-1 text-xs text-[#94A3B8] sm:text-sm">
            Interactive telemetry ready for verified broker CSV / Myfxbook integration prior to launch.
          </p>
        </div>

        <div className="inline-flex rounded-lg border border-white/10 bg-[#060911] p-1">
          <button
            type="button"
            onClick={() => setView("equity")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              view === "equity"
                ? "bg-[#D4AF37] text-[#060911]"
                : "text-[#94A3B8] hover:text-[#F5F7FA]"
            )}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            Equity Curve
          </button>
          <button
            type="button"
            onClick={() => setView("monthly")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
              view === "monthly"
                ? "bg-[#D4AF37] text-[#060911]"
                : "text-[#94A3B8] hover:text-[#F5F7FA]"
            )}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            Monthly P&amp;L
          </button>
        </div>
      </div>

      <div className={cn("mt-6 w-full", compact ? "h-[280px]" : "h-[340px]")}>
        <ResponsiveContainer width="100%" height="100%">
          {view === "equity" ? (
            <AreaChart
              data={PERFORMANCE_SERIES}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="goldEquityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.34} />
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0.01} />
                </linearGradient>
              </defs>
              <CartesianGrid
                stroke="rgba(148,163,184,0.08)"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Area
                type="monotone"
                dataKey="equity"
                stroke="#E6C975"
                strokeWidth={2.5}
                fillOpacity={1}
                fill="url(#goldEquityFill)"
              />
            </AreaChart>
          ) : (
            <BarChart
              data={PERFORMANCE_SERIES}
              margin={{ top: 10, right: 12, left: 0, bottom: 0 }}
            >
              <CartesianGrid
                stroke="rgba(148,163,184,0.08)"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                stroke="#64748B"
                tick={{ fill: "#94A3B8", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(v) => `$${Math.round(v / 1000)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="monthlyPnl" radius={[6, 6, 0, 0]}>
                {PERFORMANCE_SERIES.map((entry) => (
                  <Cell
                    key={entry.month}
                    fill={entry.monthlyPnl >= 0 ? "#D4AF37" : "#F43F5E"}
                    fillOpacity={entry.monthlyPnl >= 0 ? 0.9 : 0.8}
                  />
                ))}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      <p className="mt-4 text-[11px] leading-relaxed text-[#64748B]">
        Note: Illustrative template metrics shown above demonstrate dashboard interactivity. Replace with verified historical statements before final production publishing. Past results do not guarantee future performance.
      </p>
    </div>
  );
}
