import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { SectionHeader } from "@/components/ui/section-header";
import { RiskBanner } from "@/components/ui/risk-banner";
import { PerformanceCharts } from "@/components/charts/performance-charts";
import { PnlProofGallery } from "@/components/sections/pnl-proof-gallery";
import { TradeSetupsTable } from "@/components/sections/trade-setups-table";
import { FadeIn } from "@/components/ui/motion-primitives";

export const metadata: Metadata = {
  title: "Performance & Verified Track Record",
  description:
    "Explore Wallstreet Telugu historical P&L analytics, documented $10,000–$67,000 profit milestones, timestamped New York session trade setups, and full risk disclosure.",
};

const SUMMARY_CARDS = [
  {
    label: "Documented Profit Range",
    value: "$10K – $67K",
    sub: "Brief-referenced historical cycle milestones",
  },
  {
    label: "Sample Equity Gain",
    value: "+128.3%",
    sub: "Illustrative 11-month Recharts curve",
  },
  {
    label: "Average Win Rate",
    value: "68.4%",
    sub: "Illustrative desk benchmark (1:2.8 avg R:R)",
  },
  {
    label: "Max Recorded Drawdown",
    value: "-3.4%",
    sub: "Strict per-trade risk governance",
  },
];

export default function PerformancePage() {
  return (
    <div className="bg-institutional-grid bg-gold-radial py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Performance & Transparency"
            title="Historical Trading Analytics & Trade Execution Ledger"
            description="Built for institutional evaluation: review historical P&L growth, inspect documented profit proof slots ($10,000–$67,000), and audit previously shared New York session setups with timestamps and actual outcomes."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SUMMARY_CARDS.map((card) => (
              <div
                key={card.label}
                className="rounded-xl border border-white/[0.08] bg-[#0B1120]/90 p-5"
              >
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#D4AF37]">
                  {card.label}
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold text-[#F5F7FA] tabular-nums sm:text-3xl">
                  {card.value}
                </p>
                <p className="mt-1.5 text-xs text-[#94A3B8]">{card.sub}</p>
              </div>
            ))}
          </div>
        </FadeIn>

        <RiskBanner />

        {/* Interactive Equity & Monthly P&L Charts */}
        <section aria-label="Historical Performance Charts">
          <PerformanceCharts />
        </section>

        {/* P&L Proof Showcase ($10k - $67k) */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF37]">
              Documented P&amp;L Highlights
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F5F7FA]">
              Historical Account &amp; Payout Statements ($10,000 – $67,000)
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-[#94A3B8]">
              Click the expand icon on any statement card to inspect cycle metrics. Where HR/client-supplied raw broker screenshots are pending upload, cards are explicitly tagged for verification replacement.
            </p>
          </div>

          <PnlProofGallery />
        </section>

        {/* Timestamped Trade Setups Table */}
        <section id="trade-ledger" className="scroll-mt-24">
          <TradeSetupsTable />
        </section>

        {/* Methodology & Verification CTA */}
        <section className="rounded-2xl border border-[#D4AF37]/25 bg-[#0B1120] p-7 sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                <ShieldCheck className="h-4 w-4" />
                <span>Performance Methodology</span>
              </div>
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#F5F7FA]">
                How Results Are Tracked &amp; Reported
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                Every setup shared during the New York session includes a defined entry zone, invalidation stop-loss, and pre-planned take-profit targets. Losses are logged alongside wins so members evaluate expectancy honestly. Historical performance never guarantees or predicts future returns.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-4">
              <Link
                href="/services"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#060911] hover:brightness-110"
              >
                <span>Explore VIP &amp; Copy Trading</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-[#F5F7FA] hover:border-[#D4AF37]/40"
              >
                Request Broker Verification
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
