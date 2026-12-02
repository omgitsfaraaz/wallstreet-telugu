import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Play,
  Send,
} from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/social-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/section-header";
import { VideoLibrary } from "@/components/sections/video-library";
import { FadeIn } from "@/components/ui/motion-primitives";

export const metadata: Metadata = {
  title: "Learn Forex & Live NY Session Media",
  description:
    "Watch live New York session trading on YouTube, explore beginner-to-advanced Forex education modules, and connect with Wallstreet Telugu media channels.",
};

const CURRICULUM_PHASES = [
  {
    phase: "Phase 01",
    title: "Market Mechanics & Currency Foundations",
    topics: [
      "Pips, spreads, lot sizing & margin literacy",
      "Understanding Asian, London & New York liquidity windows",
      "Selecting regulated brokers and configuring clean charting",
    ],
  },
  {
    phase: "Phase 02",
    title: "Institutional Structure & Liquidity",
    topics: [
      "Higher-timeframe bias across XAUUSD, EURUSD & GBPUSD",
      "Liquidity sweeps, displacement & fair-value imbalances",
      "Multi-timeframe confluence without indicator clutter",
    ],
  },
  {
    phase: "Phase 03",
    title: "Risk Governance & Live Execution",
    topics: [
      "Fixed-fractional position sizing (0.5%–1.0% per trade)",
      "Scaling partials, managing breakeven & surviving drawdowns",
      "Journaling setups with session timestamps and post-trade audits",
    ],
  },
];

export default function LearnPage() {
  return (
    <div className="bg-institutional-grid bg-gold-radial py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Education & Live Media"
            title="Live New York Trading & Structured Forex Library"
            description="Master institutional price action through live YouTube market sessions, curated Telugu educational videos, and a disciplined three-phase curriculum."
          />

          {/* Live NY Session Banner */}
          <div className="mt-10 grid items-center gap-8 rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#11192B] to-[#060911] p-7 lg:grid-cols-12 sm:p-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                Live New York Session Desk
              </div>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-[#F5F7FA]">
                Watch Real-Time Market Analysis on YouTube
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                Every New York session, we walk through liquidity zones, pre-market bias, and live execution discipline directly on our official YouTube channel.
              </p>
              <div className="mt-5 flex items-center gap-2 text-xs text-[#E6C975]">
                <Clock className="h-4 w-4" />
                <span>{SITE_CONFIG.sessionHours}</span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-5 py-3 text-sm font-semibold text-[#060911] hover:brightness-110"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>Watch Live Trading on YouTube</span>
                </a>
                <a
                  href={SITE_CONFIG.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1120] px-5 py-3 text-sm font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
                >
                  <Send className="h-4 w-4 text-[#D4AF37]" />
                  <span>Get Live Stream Alerts</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <a
                href={SITE_CONFIG.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex aspect-video flex-col items-center justify-center overflow-hidden rounded-xl border border-[#D4AF37]/25 bg-[#060911] p-6 text-center"
              >
                <div className="bg-institutional-grid absolute inset-0 opacity-75" />
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#11192B] text-[#E6C975] shadow-xl transition-transform group-hover:scale-110">
                  <YouTubeIcon className="h-7 w-7" />
                </div>
                <p className="relative z-10 mt-4 font-serif text-lg font-semibold text-[#F5F7FA]">
                  @wallstreet_telugu1
                </p>
                <p className="relative z-10 mt-1 text-xs text-[#94A3B8]">
                  Click to open live sessions &amp; full channel playlists
                </p>
              </a>
            </div>
          </div>
        </FadeIn>

        {/* Filterable Video Library */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              On-Demand Video Library
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F5F7FA]">
              Educational Sessions &amp; Trade Breakdowns
            </h2>
          </div>
          <VideoLibrary />
        </section>

        {/* Beginner to Advanced Curriculum */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                Forex Education Roadmap
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F5F7FA]">
                Beginner-to-Advanced Learning Path
              </h2>
            </div>
            <Link
              href="/contact?service=forex-education#enquiry-form"
              className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-4 py-2.5 text-xs font-semibold text-[#E6C975] hover:bg-[#D4AF37]/20"
            >
              <BookOpen className="h-4 w-4" />
              <span>Enquire About Mentorship</span>
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {CURRICULUM_PHASES.map((phase) => (
              <div
                key={phase.phase}
                className="rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6"
              >
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                  {phase.phase}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-[#F5F7FA]">
                  {phase.title}
                </h3>
                <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-4 text-xs leading-relaxed text-[#94A3B8]">
                  {phase.topics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#D4AF37]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Instagram & Telegram Quick Connect */}
        <section className="grid gap-6 md:grid-cols-2">
          <a
            href={SITE_CONFIG.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6 transition-colors hover:border-[#D4AF37]/40"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
                <InstagramIcon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#F5F7FA]">
                  Daily Instagram Market Updates
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Chart markups, educational reels &amp; personal trading journey.
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[#D4AF37]" />
          </a>

          <a
            href={SITE_CONFIG.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/30 bg-[#0B1120] p-6 transition-colors hover:border-[#D4AF37]/60"
          >
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#E6C975]">
                <Send className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-[#F5F7FA]">
                  Join 8,000+ Traders on Telegram
                </h3>
                <p className="mt-1 text-xs text-[#94A3B8]">
                  Free daily session commentary &amp; live stream links.
                </p>
              </div>
            </div>
            <ArrowUpRight className="h-5 w-5 text-[#D4AF37]" />
          </a>
        </section>
      </div>
    </div>
  );
}
