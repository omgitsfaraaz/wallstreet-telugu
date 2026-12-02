"use client";

import { useState } from "react";
import { RECENT_TRADE_SETUPS, type TradeSetup } from "@/data/trading-data";
import { cn } from "@/lib/utils";

type FilterOutcome = "ALL" | TradeSetup["outcome"];

export function TradeSetupsTable() {
  const [filter, setFilter] = useState<FilterOutcome>("ALL");

  const rows =
    filter === "ALL"
      ? RECENT_TRADE_SETUPS
      : RECENT_TRADE_SETUPS.filter((item) => item.outcome === filter);

  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0B1120]/90">
      <div className="flex flex-col justify-between gap-4 border-b border-white/[0.06] p-5 sm:flex-row sm:items-center sm:px-6">
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#F5F7FA] sm:text-2xl">
            Previously Shared Trade Setups &amp; Outcomes
          </h3>
          <p className="mt-1 text-xs text-[#94A3B8] sm:text-sm">
            Timestamped New York session entries, invalidation levels, and transparent realized outcomes—including losses.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["ALL", "TP HIT", "PARTIAL + BE", "SL HIT"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={cn(
                "rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors",
                filter === tab
                  ? "border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#E6C975]"
                  : "border-white/10 bg-[#060911] text-[#94A3B8] hover:text-[#F5F7FA]"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead>
            <tr className="border-b border-white/[0.06] bg-[#060911]/70 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#64748B]">
              <th className="px-6 py-3.5">Setup ID / Date</th>
              <th className="px-4 py-3.5">NY Session Timestamp</th>
              <th className="px-4 py-3.5">Pair / Side</th>
              <th className="px-4 py-3.5">Entry / SL / TP</th>
              <th className="px-4 py-3.5">R:R</th>
              <th className="px-4 py-3.5">Outcome</th>
              <th className="px-6 py-3.5 text-right">Result</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.05]">
            {rows.map((row) => (
              <tr
                key={row.id}
                className="transition-colors hover:bg-white/[0.02]"
              >
                <td className="px-6 py-4 align-top">
                  <p className="font-mono text-xs font-semibold text-[#E6C975]">
                    {row.id}
                  </p>
                  <p className="mt-0.5 font-mono text-xs text-[#64748B]">
                    {row.date}
                  </p>
                </td>
                <td className="px-4 py-4 align-top">
                  <p className="text-xs font-medium text-[#F5F7FA]">
                    {row.sessionTime}
                  </p>
                  <p className="mt-1 max-w-xs text-xs leading-relaxed text-[#94A3B8]">
                    {row.setupNotes}
                  </p>
                </td>
                <td className="px-4 py-4 align-top">
                  <span className="font-mono text-xs font-semibold text-[#F5F7FA]">
                    {row.instrument}
                  </span>
                  <span
                    className={cn(
                      "ml-2 inline-block rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold",
                      row.direction === "LONG"
                        ? "bg-emerald-500/15 text-emerald-400"
                        : "bg-rose-500/15 text-rose-400"
                    )}
                  >
                    {row.direction}
                  </span>
                </td>
                <td className="px-4 py-4 align-top font-mono text-xs tabular-nums text-[#94A3B8]">
                  <p>
                    <span className="text-[#64748B]">E:</span> {row.entry}
                  </p>
                  <p>
                    <span className="text-[#64748B]">SL:</span> {row.stopLoss}
                  </p>
                  <p>
                    <span className="text-[#64748B]">TP:</span> {row.takeProfit}
                  </p>
                </td>
                <td className="px-4 py-4 align-top font-mono text-xs text-[#F5F7FA] tabular-nums">
                  {row.riskReward}
                </td>
                <td className="px-4 py-4 align-top">
                  <span
                    className={cn(
                      "inline-flex rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold",
                      row.outcome === "TP HIT" &&
                        "border border-emerald-500/30 bg-emerald-500/10 text-emerald-400",
                      row.outcome === "PARTIAL + BE" &&
                        "border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#E6C975]",
                      row.outcome === "SL HIT" &&
                        "border border-rose-500/30 bg-rose-500/10 text-rose-400"
                    )}
                  >
                    {row.outcome}
                  </span>
                </td>
                <td className="px-6 py-4 text-right align-top font-mono tabular-nums">
                  <p
                    className={cn(
                      "text-sm font-semibold",
                      row.realizedPnl >= 0 ? "text-emerald-400" : "text-rose-400"
                    )}
                  >
                    {row.realizedPnl >= 0 ? "+" : "-"}$
                    {Math.abs(row.realizedPnl).toLocaleString("en-US")}
                  </p>
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    {row.pipsOrPoints}
                  </p>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
