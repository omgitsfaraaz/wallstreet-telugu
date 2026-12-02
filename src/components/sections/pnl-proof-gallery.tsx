"use client";

import { useState } from "react";
import { CheckCircle2, Expand, ShieldCheck, X } from "lucide-react";
import { PNL_SCREENSHOT_HIGHLIGHTS, type PnlHighlight } from "@/data/trading-data";

export function PnlProofGallery({ limit }: { limit?: number }) {
  const [selected, setSelected] = useState<PnlHighlight | null>(null);
  const items = limit
    ? PNL_SCREENSHOT_HIGHLIGHTS.slice(0, limit)
    : PNL_SCREENSHOT_HIGHLIGHTS;

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="group relative flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#11192B] to-[#0B1120] p-6 transition-all hover:border-[#D4AF37]/40"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] font-medium text-[#E6C975]">
                    <ShieldCheck className="h-3 w-3" />
                    {item.accountType}
                  </span>
                  <h4 className="mt-3 font-serif text-xl font-semibold text-[#F5F7FA]">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-[#94A3B8]">{item.period}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  aria-label={`Inspect ${item.title}`}
                  className="rounded-lg border border-white/10 bg-[#060911] p-2 text-[#94A3B8] transition-colors hover:border-[#D4AF37]/40 hover:text-[#E6C975]"
                >
                  <Expand className="h-4 w-4" />
                </button>
              </div>

              {/* Execution Statement Preview Box */}
              <div className="mt-5 rounded-xl border border-white/[0.07] bg-[#060911]/90 p-4">
                <div className="flex items-baseline justify-between border-b border-white/[0.06] pb-3">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#64748B]">
                    Documented Realized Profit
                  </span>
                  <span className="font-mono text-2xl font-semibold text-emerald-400 tabular-nums sm:text-3xl">
                    {item.profitAmount}
                  </span>
                </div>

                <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
                  <div>
                    <p className="text-[#64748B]">Return (ROI)</p>
                    <p className="mt-0.5 font-mono font-medium text-[#F5F7FA] tabular-nums">
                      {item.roiPercent}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#64748B]">Win Rate</p>
                    <p className="mt-0.5 font-mono font-medium text-[#F5F7FA] tabular-nums">
                      {item.winRate}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#64748B]">Max Drawdown</p>
                    <p className="mt-0.5 font-mono font-medium text-amber-300 tabular-nums">
                      {item.maxDrawdown}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-2 text-[11px] text-[#94A3B8]">
              <span className="font-mono text-[#E6C975]">{item.primaryPairs}</span>
              <span className="inline-flex items-center gap-1 text-[#64748B]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                {item.verificationNote}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Inspection Modal */}
      {selected ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pnl-modal-title"
        >
          <div className="w-full max-w-xl rounded-2xl border border-[#D4AF37]/30 bg-[#0B1120] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
                  Execution Statement Summary
                </p>
                <h3
                  id="pnl-modal-title"
                  className="mt-1 font-serif text-2xl font-semibold text-[#F5F7FA]"
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close modal"
                className="rounded-lg border border-white/10 p-2 text-[#94A3B8] hover:text-[#F5F7FA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-[#060911] p-4">
                <span className="text-[#94A3B8]">Realized Net Profit</span>
                <span className="font-mono text-3xl font-semibold text-emerald-400">
                  {selected.profitAmount}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                <div className="rounded-lg border border-white/[0.06] bg-[#11192B] p-3">
                  <p className="text-[#64748B]">Account</p>
                  <p className="mt-1 font-medium text-[#F5F7FA]">{selected.accountType}</p>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-[#11192B] p-3">
                  <p className="text-[#64748B]">Cycle ROI</p>
                  <p className="mt-1 font-mono font-medium text-emerald-400">
                    {selected.roiPercent}
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-[#11192B] p-3">
                  <p className="text-[#64748B]">Win Rate</p>
                  <p className="mt-1 font-mono font-medium text-[#F5F7FA]">
                    {selected.winRate}
                  </p>
                </div>
                <div className="rounded-lg border border-white/[0.06] bg-[#11192B] p-3">
                  <p className="text-[#64748B]">Drawdown</p>
                  <p className="mt-1 font-mono font-medium text-amber-300">
                    {selected.maxDrawdown}
                  </p>
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#94A3B8]">
                <strong className="text-[#E6C975]">Verification Readiness:</strong>{" "}
                {selected.verificationNote}. Past trading performance reflects historical market execution and does not guarantee future returns.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
