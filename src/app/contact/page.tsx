import type { Metadata } from "next";
import { Suspense } from "react";
import {
  ArrowUpRight,
  Clock,
  MessageCircle,
  Send,
  ShieldCheck,
} from "lucide-react";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/social-icons";
import { SITE_CONFIG } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/section-header";
import { EnquiryForm } from "@/components/sections/enquiry-form";
import { FaqAccordion } from "@/components/sections/faq-accordion";
import { RiskBanner } from "@/components/ui/risk-banner";

export const metadata: Metadata = {
  title: "Contact, Support & Verification Desk",
  description:
    "Submit VIP Trading verification details, enquire about $2,000 Copy Trading onboarding, connect on WhatsApp, or explore Wallstreet Telugu FAQs.",
};

type ServiceInterest =
  | "free-community"
  | "vip-trading"
  | "copy-trading"
  | "forex-education"
  | "general-support";

function normalizeService(value: string | string[] | undefined): ServiceInterest {
  const v = Array.isArray(value) ? value[0] : value;
  if (
    v === "free-community" ||
    v === "vip-trading" ||
    v === "copy-trading" ||
    v === "forex-education" ||
    v === "general-support"
  ) {
    return v;
  }
  return "vip-trading";
}

async function EnquirySection({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const defaultService = normalizeService(params.service);
  return <EnquiryForm defaultService={defaultService} />;
}

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  return (
    <div className="bg-institutional-grid bg-gold-radial py-16 sm:py-20">
      <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Support & Verification"
          title="Connect With the Wallstreet Telugu Desk"
          description="Submit your VIP account details for verification, request a Copy Trading setup walkthrough, or connect immediately via WhatsApp and Telegram."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Enquiry Form */}
          <div className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="h-[520px] animate-pulse rounded-2xl border border-white/[0.08] bg-[#0B1120]" />
              }
            >
              <EnquirySection searchParams={searchParams} />
            </Suspense>
          </div>

          {/* Dedicated Support Sidebar */}
          <div className="space-y-6 lg:col-span-5">
            {/* WhatsApp Direct Card */}
            <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-b from-[#0E1D1B] to-[#0B1120] p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    Fastest Response
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-[#F5F7FA]">
                    WhatsApp Support Desk
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">
                Need direct assistance opening your VIP broker account ($300–$500 deposit) or connecting your $2,000 Copy Trading account? Reach our onboarding team on WhatsApp.
              </p>
              <a
                href={SITE_CONFIG.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-[#060911] transition-colors hover:bg-emerald-400"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Connect on WhatsApp</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Session & Verification Hours */}
            <div className="rounded-2xl border border-white/[0.08] bg-[#0B1120] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Desk &amp; Live Trading Hours
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    {SITE_CONFIG.sessionHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 border-t border-white/[0.06] pt-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D4AF37]" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F7FA]">
                    Official Community Links Only
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                    Always verify you are speaking exclusively through the official Telegram, YouTube, Instagram, and WhatsApp links listed on Wallstreettelugu.com.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2 border-t border-white/[0.06] pt-4 text-xs">
                <a
                  href={SITE_CONFIG.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#060911] py-2.5 text-[#F5F7FA] hover:border-[#D4AF37]/40"
                >
                  <Send className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Telegram
                </a>
                <a
                  href={SITE_CONFIG.links.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#060911] py-2.5 text-[#F5F7FA] hover:border-[#D4AF37]/40"
                >
                  <YouTubeIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                  YouTube
                </a>
                <a
                  href={SITE_CONFIG.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-[#060911] py-2.5 text-[#F5F7FA] hover:border-[#D4AF37]/40"
                >
                  <InstagramIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                  Instagram
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-[#F5F7FA]">
              Onboarding, Eligibility &amp; Transparency
            </h2>
          </div>
          <FaqAccordion />
        </section>

        <RiskBanner />
      </div>
    </div>
  );
}
