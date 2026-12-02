import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/social-icons";
import { CREDIBILITY_METRICS, TESTIMONIALS } from "@/data/trading-data";
import { SITE_CONFIG } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/section-header";
import { FadeIn, StaggerGrid, StaggerItem } from "@/components/ui/motion-primitives";

export const metadata: Metadata = {
  title: "About Founder & Community",
  description:
    "Discover the Wallstreet Telugu trading journey, institutional philosophy, 8,000+ Telegram community, and real member experiences.",
};

const CORE_PRINCIPLES = [
  {
    title: "Risk Governance Before Reward",
    body: "Every setup begins with defined invalidation and strict per-trade risk limits. Preserving capital through slow weeks is what enables compounding during high-conviction New York expansions.",
  },
  {
    title: "Transparency Across Wins & Losses",
    body: "Trading is probabilistic. We document both take-profit captures and stop-loss invalidations openly so members understand real execution rather than cherry-picked highlights.",
  },
  {
    title: "Education in Plain Language",
    body: "By breaking down institutional liquidity, market structure, and macro timing in accessible Telugu and English, newcomers avoid years of fragmented trial and error.",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-institutional-grid bg-gold-radial py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-20 px-4 sm:px-6 lg:px-8">
        {/* Founder & Story */}
        <section className="grid items-center gap-12 lg:grid-cols-12">
          <FadeIn className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/25 bg-[#0B1120] p-3">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image
                  src="/images/founder-desk.jpg"
                  alt="Wallstreet Telugu Founder"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="lg:col-span-7">
            <SectionHeader
              eyebrow="Brand & Founder Story"
              title="Elevating Retail Forex Standards for the Telugu Trading Community."
              description="Wallstreet Telugu started with a clear objective: bring institutional market discipline, live New York session accountability, and verifiable trade documentation to traders who were tired of empty hype."
            />

            <p className="mt-6 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
              Over successive market cycles—from documented $10,000 milestones up to $67,000 performance cycles—our desk grew organically into an 8,000+ member Telegram ecosystem, supported by live YouTube broadcasts, VIP execution channels, automated Copy Trading infrastructure, and structured Forex education.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {CREDIBILITY_METRICS.slice(0, 2).map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-xl border border-white/[0.08] bg-[#0B1120] p-4"
                >
                  <p className="text-xs uppercase tracking-wider text-[#D4AF37]">
                    {metric.label}
                  </p>
                  <p className="mt-1 font-mono text-2xl font-semibold text-[#F5F7FA]">
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={SITE_CONFIG.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-5 py-3 text-sm font-semibold text-[#060911]"
              >
                <Send className="h-4 w-4" />
                <span>Join Free Telegram</span>
              </a>
              <a
                href={SITE_CONFIG.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1120] px-5 py-3 text-sm font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
              >
                <InstagramIcon className="h-4 w-4 text-[#D4AF37]" />
                <span>Follow on Instagram</span>
              </a>
              <a
                href={SITE_CONFIG.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-[#0B1120] px-5 py-3 text-sm font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
              >
                <YouTubeIcon className="h-4 w-4 text-[#D4AF37]" />
                <span>YouTube Channel</span>
              </a>
            </div>
          </FadeIn>
        </section>

        {/* Trading Philosophy */}
        <section className="space-y-10">
          <SectionHeader
            eyebrow="Desk Principles"
            title="Three Pillars Behind Every Session"
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {CORE_PRINCIPLES.map((pillar, idx) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6"
              >
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37]">
                  {idx === 0 ? (
                    <ShieldCheck className="h-4 w-4" />
                  ) : idx === 1 ? (
                    <Award className="h-4 w-4" />
                  ) : (
                    <Users className="h-4 w-4" />
                  )}
                  <span>Pillar 0{idx + 1}</span>
                </div>
                <h3 className="mt-4 font-serif text-2xl font-semibold text-[#F5F7FA]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                  {pillar.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials & Community Experiences */}
        <section id="testimonials" className="scroll-mt-24 space-y-8">
          <SectionHeader
            eyebrow="Testimonials & Reviews"
            title="Community Member Experiences"
            description="Feedback from traders learning market structure, attending New York live streams, and utilizing VIP and Copy Trading infrastructure."
          />

          <StaggerGrid className="grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item) => (
              <StaggerItem key={item.id}>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6">
                  <div>
                    <span className="inline-block rounded-full border border-[#D4AF37]/25 bg-[#D4AF37]/10 px-2.5 py-1 text-[11px] font-medium text-[#E6C975]">
                      {item.outcomeNote}
                    </span>
                    <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1]">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>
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
                    <span className="text-xs text-[#64748B]">{item.tenure}</span>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </section>

        {/* Bottom CTA */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#D4AF37]/25 bg-[#0B1120] p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#F5F7FA]">
              Ready to Connect With the Wallstreet Telugu Desk?
            </h3>
            <p className="mt-1.5 text-sm text-[#94A3B8]">
              Review our verified performance showcase or start directly with the Free Telegram group.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/performance"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-semibold text-[#F5F7FA] hover:border-[#D4AF37]/40"
            >
              <span>Inspect Performance</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={SITE_CONFIG.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#D4AF37] px-5 py-3 text-sm font-semibold text-[#060911]"
            >
              <span>Join Free Community</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
