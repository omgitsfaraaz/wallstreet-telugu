import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  MessageCircle,
  Play,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/social-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import {
  CREDIBILITY_METRICS,
  RECENT_TRADE_SETUPS,
  SERVICES,
  TESTIMONIALS,
} from "@/data/trading-data";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/motion-primitives";
import { SectionHeader } from "@/components/ui/section-header";
import { RiskBanner } from "@/components/ui/risk-banner";
import { PerformanceCharts } from "@/components/charts/performance-charts";
import { PnlProofGallery } from "@/components/sections/pnl-proof-gallery";

export default function HomePage() {
  const vipService = SERVICES.find((s) => s.id === "vip-trading")!;
  const copyService = SERVICES.find((s) => s.id === "copy-trading")!;

  return (
    <div className="relative overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative border-b border-white/[0.07] bg-institutional-grid bg-gold-radial">
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8 lg:pt-24 lg:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <FadeIn className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/30 bg-[#0B1120]/90 px-3.5 py-1.5 text-xs font-medium text-[#E6C975]">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Live New York Session Execution · 8,000+ Members</span>
              </div>

              <h1 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-[#F5F7FA] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.08]">
                Institutional Discipline in{" "}
                <span className="bg-gradient-to-r from-[#E6C975] via-[#D4AF37] to-[#B68E28] bg-clip-text text-transparent">
                  Global Forex Markets.
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
                Wallstreet Telugu is a credibility-first trading desk, live New York session broadcast, and 8,000+ member community. Explore documented P&amp;L milestones ($10,000–$67,000), timestamped trade setups, VIP execution, automated copy trading, and structured Forex education.
              </p>

              {/* Primary Hero CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={SITE_CONFIG.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-6 py-3.5 text-sm font-semibold text-[#060911] shadow-[0_10px_30px_rgba(212,175,55,0.25)] transition-all hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Send className="h-4 w-4" />
                  <span>Join Free Telegram</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={SITE_CONFIG.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg border border-white/15 bg-[#0B1120]/90 px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] transition-all hover:border-[#D4AF37]/50 hover:bg-[#11192B]"
                >
                  <Play className="h-4 w-4 fill-[#D4AF37] text-[#D4AF37]" />
                  <span>Watch Live Trading</span>
                </a>

                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-[#E6C975] transition-colors hover:text-[#F5F7FA]"
                >
                  <span>Explore VIP &amp; Copy Trading</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.08] pt-6 text-xs text-[#94A3B8]">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-4 w-4 text-[#D4AF37]" />
                  Transparent Setups &amp; Outcomes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#D4AF37]" />
                  NY Session: 08:00 – 12:00 EST
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-4 w-4 text-[#D4AF37]" />
                  Beginner-to-Advanced Education
                </span>
              </div>
            </FadeIn>

            {/* Hero Right Visual Card */}
            <FadeIn delay={0.12} className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0B1120] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image
                    src="/images/ny-session-desk.jpg"
                    alt="Wallstreet Telugu New York session institutional trading desk"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060911] via-[#060911]/25 to-transparent" />
                  <div className="absolute right-4 bottom-4 left-4 rounded-xl border border-white/10 bg-[#060911]/85 p-4 backdrop-blur-md">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                          Documented Profit Milestones
                        </p>
                        <p className="mt-1 font-mono text-xl font-semibold text-[#F5F7FA] tabular-nums">
                          $10,000 – $67,000
                        </p>
                      </div>
                      <Link
                        href="/performance"
                        className="rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/15 px-3 py-1.5 text-xs font-medium text-[#E6C975] transition-colors hover:bg-[#D4AF37]/25"
                      >
                        View Desk Data
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 2. CREDIBILITY METRICS */}
      <section className="border-b border-white/[0.06] bg-[#0B1120]/70 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <StaggerGrid className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CREDIBILITY_METRICS.map((metric) => (
              <StaggerItem key={metric.label}>
                <div className="h-full rounded-xl border border-white/[0.07] bg-[#060911]/80 p-5">
                  <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#D4AF37]">
                    {metric.label}
                  </p>
                  <p className="mt-2 font-mono text-2xl font-semibold text-[#F5F7FA] tabular-nums sm:text-3xl">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                    {metric.detail}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 3. ABOUT THE FOUNDER */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <FadeIn className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B1120] p-2.5">
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                  <Image
                    src="/images/founder-desk.jpg"
                    alt="Wallstreet Telugu Founder at institutional trading desk"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060911]/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 rounded-xl border border-[#D4AF37]/25 bg-[#060911]/85 px-4 py-3 backdrop-blur-md">
                    <p className="font-serif text-lg font-semibold text-[#F5F7FA]">
                      Wallstreet Telugu Desk
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Price-Action Liquidity · Capital Preservation · NY Session
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.1} className="lg:col-span-7">
              <SectionHeader
                eyebrow="Founder & Philosophy"
                title="Built to Replace Market Noise with Institutional Process."
                description="Wallstreet Telugu was founded to give Telugu-speaking and global retail traders direct access to structured New York session analysis—without unrealistic guarantees, flashing gimmicks, or hidden risk."
              />

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.07] bg-[#0B1120] p-5">
                  <Award className="h-5 w-5 text-[#D4AF37]" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#F5F7FA]">
                    Live Execution Accountability
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                    Trading live during the New York session lets our 8,000+ community watch pre-market bias, invalidation, and risk management in real time.
                  </p>
                </div>

                <div className="rounded-xl border border-white/[0.07] bg-[#0B1120] p-5">
                  <Layers className="h-5 w-5 text-[#D4AF37]" />
                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#F5F7FA]">
                    Documented Outcomes First
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                    Every shared trade setup carries a session timestamp and post-trade outcome—whether take-profit, breakeven, or disciplined stop-loss.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#D4AF37]/10 px-5 py-3 text-sm font-semibold text-[#E6C975] transition-colors hover:bg-[#D4AF37]/20"
                >
                  <span>Read Trading Journey &amp; Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={SITE_CONFIG.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-[#0B1120] px-5 py-3 text-sm font-medium text-[#F5F7FA] transition-colors hover:border-white/25"
                >
                  <InstagramIcon className="h-4 w-4 text-[#D4AF37]" />
                  <span>Follow Journey on Instagram</span>
                </a>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. TRADING PERFORMANCE PREVIEW */}
      <section className="border-y border-white/[0.06] bg-[#0B1120]/45 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Performance & Credibility"
              title="Verified Milestones & Historical Trade Ledger"
              description="Inspect our interactive equity curve, documented P&L cards ($10,000 to $67,000), and recent New York session trade setups."
            />
            <Link
              href="/performance"
              className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-[#D4AF37]/40 bg-[#060911] px-5 py-3 text-sm font-semibold text-[#E6C975] transition-colors hover:bg-[#D4AF37]/15"
            >
              <span>Open Full Performance Dashboard</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 space-y-8">
            <PerformanceCharts compact />
            <PnlProofGallery limit={2} />

            {/* Compact Recent Trade Setups Snapshot */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B1120]/90 p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.06] pb-4">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#F5F7FA]">
                    Recent Shared Trade Setups (Timestamped)
                  </h3>
                  <p className="text-xs text-[#94A3B8]">
                    Snapshot of NY session calls with actual outcomes.
                  </p>
                </div>
                <Link
                  href="/performance#trade-ledger"
                  className="text-xs font-semibold text-[#E6C975] hover:underline"
                >
                  View All Trade Logs →
                </Link>
              </div>
              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {RECENT_TRADE_SETUPS.slice(0, 3).map((trade) => (
                  <div
                    key={trade.id}
                    className="rounded-xl border border-white/[0.06] bg-[#060911]/85 p-4"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono font-semibold text-[#E6C975]">
                        {trade.instrument} · {trade.direction}
                      </span>
                      <span className="font-mono text-emerald-400">
                        {trade.outcome}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-[11px] text-[#64748B]">
                      {trade.date} · {trade.sessionTime}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                      {trade.setupNotes}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <RiskBanner compact />
          </div>
        </div>
      </section>

      {/* 5. SERVICES (4 CARDS) */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Services & Programs"
            title="Four Structured Ways to Participate"
            description="Whether you want to observe our daily market notes, trade alongside the VIP desk, replicate positions automatically, or master Forex fundamentals."
          />

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
            {SERVICES.map((service) => (
              <StaggerItem key={service.id}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-gradient-to-b from-[#11192B] to-[#0B1120] p-7 transition-all hover:border-[#D4AF37]/40">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E6C975]">
                        {service.badge}
                      </span>
                      <span className="font-mono text-xs text-[#94A3B8]">
                        {service.capitalRequirement}
                      </span>
                    </div>

                    <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F5F7FA]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                      {service.shortDesc}
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-white/[0.06] pt-5">
                      {service.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1]"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-7 pt-2">
                    {service.external ? (
                      <a
                        href={service.ctaHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-5 py-3 text-sm font-semibold text-[#060911] transition-all hover:brightness-110"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    ) : (
                      <Link
                        href={service.ctaHref}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-5 py-3 text-sm font-semibold text-[#E6C975] transition-all hover:bg-[#D4AF37] hover:text-[#060911]"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. LIVE TRADING & SOCIAL MEDIA INTEGRATION */}
      <section className="border-y border-white/[0.06] bg-[#0B1120]/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Multi-Platform Presence"
            title="Live Trading & Community Ecosystem"
            description="Connect directly across all three official Wallstreet Telugu platforms for live New York sessions, community trade calls, and daily market insights."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* YouTube Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060911] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-rose-500/25 bg-rose-500/10 text-rose-400">
                    <YouTubeIcon className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-400">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    NY Live Stream
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F5F7FA]">
                  YouTube Live &amp; Library
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Watch live New York session trading execution alongside beginner-to-advanced Forex education modules.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-4 py-2.5 text-xs font-semibold text-[#060911] hover:brightness-110"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Watch Live Trading
                </a>
                <Link
                  href="/learn"
                  className="inline-flex items-center justify-center rounded-lg border border-white/10 px-4 py-2.5 text-xs font-medium text-[#F5F7FA] hover:border-[#D4AF37]/40"
                >
                  Video Library
                </Link>
              </div>
            </div>

            {/* Telegram Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-b from-[#11192B] to-[#060911] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#E6C975]">
                    <Send className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] font-medium text-[#E6C975]">
                    8,000+ Members
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F5F7FA]">
                  Telegram Free &amp; VIP Hub
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Receive daily market bias, live-stream alerts, and post-session breakdowns directly in our primary Telegram community.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={SITE_CONFIG.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-4 py-2.5 text-xs font-semibold text-[#060911] hover:brightness-110"
                >
                  Join Free Telegram
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <Link
                  href="/services#vip-trading"
                  className="inline-flex items-center justify-center rounded-lg border border-[#D4AF37]/40 px-4 py-2.5 text-xs font-medium text-[#E6C975] hover:bg-[#D4AF37]/10"
                >
                  VIP Access
                </Link>
              </div>
            </div>

            {/* Instagram Card */}
            <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#060911] p-6">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-amber-400/25 bg-amber-400/10 text-amber-300">
                    <InstagramIcon className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#94A3B8]">
                    Daily Updates
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-[#F5F7FA]">
                  Instagram Desk Journal
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  Follow daily trade highlights, personal trading journey milestones, chart breakdowns, and bite-sized educational reels.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href={SITE_CONFIG.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#0B1120] px-4 py-2.5 text-xs font-semibold text-[#F5F7FA] transition-colors hover:border-[#D4AF37]/50 hover:text-[#E6C975]"
                >
                  <span>Follow @wallstreet_telugu1</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS & COMMUNITY */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Community Voices"
              title="Member Experiences Across Our Desk"
              description="Insights from active Free Community, VIP Trading, Copy Trading, and Forex Education participants."
            />
            <Link
              href="/about#testimonials"
              className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-[#E6C975] hover:underline"
            >
              <Users className="h-4 w-4" />
              <span>Explore Community Stories</span>
            </Link>
          </div>

          <StaggerGrid className="mt-12 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.id}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6">
                  <p className="text-sm leading-relaxed text-[#CBD5E1]">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/[0.06] pt-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4AF37]/40 bg-[#17223A] font-serif text-sm font-semibold text-[#E6C975]">
                        {item.initials}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#F5F7FA]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#94A3B8]">
                          {item.city} · {item.program}
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/10 bg-[#060911] px-2.5 py-1 text-[11px] text-[#94A3B8]">
                      {item.tenure}
                    </span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 8. STEP-BY-STEP JOINING PROCESS */}
      <section className="border-y border-white/[0.06] bg-[#0B1120]/50 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            align="center"
            eyebrow="Self-Explanatory Onboarding"
            title="How to Join VIP or Copy Trading"
            description="Every step from account registration to verification is structured transparently so you can onboard without guesswork."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            {/* VIP Joining Steps */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#060911] p-7">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                    VIP Trading Desk
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F5F7FA]">
                    4-Step VIP Onboarding
                  </h3>
                </div>
                <span className="rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 font-mono text-xs text-[#E6C975]">
                  $300–$500 Deposit
                </span>
              </div>

              <ol className="mt-6 space-y-4">
                {vipService.steps?.map((step) => (
                  <li key={step.stepNumber} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#11192B] font-mono text-xs font-semibold text-[#E6C975]">
                      {step.stepNumber}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#F5F7FA]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7">
                <Link
                  href="/contact?service=vip-trading#enquiry-form"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#060911] hover:brightness-110"
                >
                  <span>Join VIP Community</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Copy Trading Steps */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#060911] p-7">
              <div className="flex items-center justify-between border-b border-white/[0.06] pb-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                    Automated Replication
                  </span>
                  <h3 className="mt-1 font-serif text-2xl font-semibold text-[#F5F7FA]">
                    5-Step Copy Trading Setup
                  </h3>
                </div>
                <span className="rounded-lg border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 font-mono text-xs text-[#E6C975]">
                  $2,000 Min. Capital
                </span>
              </div>

              <ol className="mt-6 space-y-4">
                {copyService.steps?.map((step) => (
                  <li key={step.stepNumber} className="flex gap-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#D4AF37]/35 bg-[#11192B] font-mono text-xs font-semibold text-[#E6C975]">
                      {step.stepNumber}
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[#F5F7FA]">
                        {step.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#94A3B8]">
                        {step.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-7">
                <Link
                  href="/contact?service=copy-trading#enquiry-form"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-[#D4AF37]/45 bg-[#D4AF37]/10 px-5 py-3 text-sm font-semibold text-[#E6C975] hover:bg-[#D4AF37] hover:text-[#060911]"
                >
                  <span>Start Copy Trading</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FINAL CTA */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#11192B] via-[#0B1120] to-[#060911] p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:p-14">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
              Begin Your Journey
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F5F7FA] sm:text-4xl">
              Trade Alongside an Institutional Community.
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Start inside the 8,000+ member Free Telegram group, watch our live New York session streams on YouTube, or speak directly with our support desk on WhatsApp.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <a
                href={SITE_CONFIG.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-6 py-3.5 text-sm font-semibold text-[#060911] hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                <span>Join Free Telegram</span>
              </a>
              <a
                href={SITE_CONFIG.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-6 py-3.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Connect on WhatsApp</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#060911] px-6 py-3.5 text-sm font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
              >
                <span>Submit Enquiry Form</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
