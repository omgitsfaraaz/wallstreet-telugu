import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { SERVICES } from "@/data/trading-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/section-header";
import { RiskBanner } from "@/components/ui/risk-banner";
import { FadeIn } from "@/components/ui/motion-primitives";

export const metadata: Metadata = {
  title: "Services & Joining Process",
  description:
    "Explore Free Trading Community, VIP Trading ($300–$500 deposit), Automated Copy Trading ($2,000 minimum capital), and Beginner-to-Advanced Forex Education.",
};

export default function ServicesPage() {
  const freeService = SERVICES.find((s) => s.id === "free-community")!;
  const vipService = SERVICES.find((s) => s.id === "vip-trading")!;
  const copyService = SERVICES.find((s) => s.id === "copy-trading")!;
  const eduService = SERVICES.find((s) => s.id === "forex-education")!;

  return (
    <div className="bg-institutional-grid bg-gold-radial py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <SectionHeader
            eyebrow="Services & Onboarding"
            title="Transparent Trading Programs & Step-by-Step Joining"
            description="Understand each service, capital requirement, and verification workflow at a glance—then initiate your preferred pathway directly."
          />

          {/* Quick Service Comparison Matrix */}
          <div className="mt-10 overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0B1120]/95">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/[0.07] bg-[#060911]/80 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                  <th className="px-6 py-4">Service</th>
                  <th className="px-4 py-4">Core Offering</th>
                  <th className="px-4 py-4">Capital / Requirement</th>
                  <th className="px-6 py-4 text-right">Direct Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {SERVICES.map((svc) => (
                  <tr key={svc.id} className="hover:bg-white/[0.02]">
                    <td className="px-6 py-4 font-serif text-lg font-semibold text-[#F5F7FA]">
                      {svc.title}
                    </td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-[#94A3B8]">
                      {svc.shortDesc}
                    </td>
                    <td className="px-4 py-4 font-mono text-xs text-[#E6C975]">
                      {svc.capitalRequirement}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {svc.external ? (
                        <a
                          href={svc.ctaHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg bg-[#D4AF37] px-3.5 py-2 text-xs font-semibold text-[#060911]"
                        >
                          {svc.ctaLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <a
                          href={`#${svc.id}`}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4AF37]/40 px-3.5 py-2 text-xs font-semibold text-[#E6C975] hover:bg-[#D4AF37]/15"
                        >
                          View Steps
                        </a>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </FadeIn>

        {/* 1. Free Trading Community */}
        <section
          id="free-community"
          className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0B1120] p-7 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#E6C975]">
                {freeService.badge}
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-[#F5F7FA]">
                {freeService.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {freeService.fullDesc}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {freeService.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-[#060911] p-6 lg:col-span-4">
              <p className="text-xs uppercase tracking-widest text-[#64748B]">
                Instant Entry
              </p>
              <p className="font-mono text-lg font-semibold text-[#F5F7FA]">
                Free · 8,000+ Members
              </p>
              <a
                href={SITE_CONFIG.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-5 py-3 text-sm font-semibold text-[#060911] hover:brightness-110"
              >
                <Send className="h-4 w-4" />
                <span>Join Free Telegram</span>
              </a>
              <a
                href={SITE_CONFIG.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-xs font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
              >
                <span>Watch Live Trading</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. VIP Trading */}
        <section
          id="vip-trading"
          className="scroll-mt-24 rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-b from-[#11192B] to-[#0B1120] p-7 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#E6C975]">
                {vipService.badge}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F5F7FA]">
                {vipService.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
                {vipService.fullDesc}
              </p>
            </div>
            <div className="rounded-xl border border-[#D4AF37]/30 bg-[#060911] px-5 py-3 text-right">
              <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                Required Deposit
              </p>
              <p className="font-mono text-lg font-semibold text-[#E6C975]">
                $300 – $500
              </p>
              <p className="text-[11px] text-[#94A3B8]">Subject to eligibility</p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {vipService.steps?.map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-xl border border-white/[0.07] bg-[#060911]/85 p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#11192B] font-mono text-xs font-semibold text-[#E6C975]">
                  {step.stepNumber}
                </span>
                <h3 className="mt-4 text-base font-semibold text-[#F5F7FA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/contact?service=vip-trading#enquiry-form"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-6 py-3.5 text-sm font-semibold text-[#060911] hover:brightness-110"
            >
              <span>Join VIP Community &amp; Submit Verification</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/10 px-5 py-3.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/20"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Connect on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* 3. Copy Trading */}
        <section
          id="copy-trading"
          className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0B1120] p-7 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-6">
            <div>
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#E6C975]">
                {copyService.badge}
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-[#F5F7FA]">
                {copyService.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#94A3B8]">
                {copyService.fullDesc}
              </p>
            </div>
            <div className="rounded-xl border border-[#D4AF37]/30 bg-[#060911] px-5 py-3 text-right">
              <p className="text-[11px] uppercase tracking-wider text-[#64748B]">
                Minimum Starting Capital
              </p>
              <p className="font-mono text-2xl font-semibold text-[#E6C975]">
                $2,000
              </p>
              <p className="text-[11px] text-[#94A3B8]">Client-held account</p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {copyService.steps?.map((step) => (
              <div
                key={step.stepNumber}
                className="rounded-xl border border-white/[0.07] bg-[#060911]/85 p-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#11192B] font-mono text-xs font-semibold text-[#E6C975]">
                  {step.stepNumber}
                </span>
                <h3 className="mt-4 text-sm font-semibold text-[#F5F7FA]">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                  {step.detail}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#060911] p-4 text-xs text-[#94A3B8]">
            <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
            <p>
              Copy trading mirrors market execution proportionally and involves market risk. Always verify broker jurisdiction, leverage settings, and personal risk tolerance before connecting an account.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Link
              href="/contact?service=copy-trading#enquiry-form"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-6 py-3.5 text-sm font-semibold text-[#060911] hover:brightness-110"
            >
              <span>Start Copy Trading Onboarding</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.links.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3.5 text-sm font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
            >
              <MessageCircle className="h-4 w-4 text-emerald-400" />
              <span>Speak With Desk on WhatsApp</span>
            </a>
          </div>
        </section>

        {/* 4. Forex Education */}
        <section
          id="forex-education"
          className="scroll-mt-24 rounded-2xl border border-white/[0.08] bg-[#0B1120] p-7 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-3 py-1 text-xs font-semibold text-[#E6C975]">
                {eduService.badge}
              </span>
              <h2 className="mt-4 font-serif text-3xl font-semibold text-[#F5F7FA]">
                {eduService.title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                {eduService.fullDesc}
              </p>
              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {eduService.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[#CBD5E1]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 rounded-xl border border-white/[0.07] bg-[#060911] p-6 lg:col-span-4">
              <p className="text-xs uppercase tracking-widest text-[#64748B]">
                Structured Track
              </p>
              <p className="font-serif text-xl font-semibold text-[#F5F7FA]">
                Beginner to Advanced
              </p>
              <Link
                href="/learn"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#060911] hover:brightness-110"
              >
                <span>Learn Forex &amp; Open Library</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact?service=forex-education#enquiry-form"
                className="inline-flex items-center justify-center rounded-lg border border-white/15 px-5 py-3 text-xs font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
              >
                Enquire About Mentorship
              </Link>
            </div>
          </div>
        </section>

        <RiskBanner />
      </div>
    </div>
  );
}
