import Link from "next/link";
import { ArrowUpRight, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { RiskBanner } from "@/components/ui/risk-banner";
import { InstagramIcon, YouTubeIcon } from "@/components/ui/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#05080F]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand Summary */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-[#11192B]">
                <span className="font-serif text-lg font-bold text-[#E6C975]">
                  WT
                </span>
              </div>
              <div>
                <p className="font-serif text-xl font-semibold text-[#F5F7FA]">
                  Wallstreet Telugu
                </p>
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#94A3B8]">
                  {SITE_CONFIG.domain}
                </p>
              </div>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              An institutional-grade Forex education, live New York session trading desk, and 8,000+ member community built on transparent performance review and disciplined capital preservation.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={SITE_CONFIG.links.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B1120] px-3 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#D4AF37]/40 hover:text-[#E6C975]"
              >
                <Send className="h-3.5 w-3.5 text-[#D4AF37]" />
                Telegram
              </a>
              <a
                href={SITE_CONFIG.links.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B1120] px-3 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#D4AF37]/40 hover:text-[#E6C975]"
              >
                <YouTubeIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                YouTube
              </a>
              <a
                href={SITE_CONFIG.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B1120] px-3 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-[#D4AF37]/40 hover:text-[#E6C975]"
              >
                <InstagramIcon className="h-3.5 w-3.5 text-[#D4AF37]" />
                Instagram
              </a>
              <a
                href={SITE_CONFIG.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#0B1120] px-3 py-2 text-xs font-medium text-[#F5F7FA] transition-colors hover:border-emerald-500/40 hover:text-emerald-400"
              >
                <MessageCircle className="h-3.5 w-3.5 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C975]">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              {SITE_CONFIG.navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-[#F5F7FA]"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C975]">
              Services &amp; Pathways
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              <li>
                <a
                  href={SITE_CONFIG.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#F5F7FA]"
                >
                  Free Trading Community <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <Link
                  href="/services#vip-trading"
                  className="transition-colors hover:text-[#F5F7FA]"
                >
                  VIP Trading ($300–$500 Deposit)
                </Link>
              </li>
              <li>
                <Link
                  href="/services#copy-trading"
                  className="transition-colors hover:text-[#F5F7FA]"
                >
                  Copy Trading ($2,000 Min. Capital)
                </Link>
              </li>
              <li>
                <Link
                  href="/learn"
                  className="transition-colors hover:text-[#F5F7FA]"
                >
                  Forex Education &amp; YouTube Library
                </Link>
              </li>
            </ul>
          </div>

          {/* Desk Schedule */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C975]">
              Trading Desk &amp; Support
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#94A3B8]">
              <div>
                <p className="font-medium text-[#F5F7FA]">Live Trading Hours</p>
                <p className="mt-0.5 text-xs leading-relaxed">
                  {SITE_CONFIG.sessionHours}
                </p>
              </div>
              <div>
                <p className="font-medium text-[#F5F7FA]">Direct Desk Enquiry</p>
                <Link
                  href="/contact"
                  className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#E6C975] hover:underline"
                >
                  Submit Onboarding / Verification Form
                  <ArrowUpRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mandatory Risk Disclosure */}
        <div className="mt-12">
          <RiskBanner />
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/[0.06] pt-6 text-xs text-[#64748B] sm:flex-row">
          <p>© 2026 Wallstreet Telugu (Wallstreettelugu.com). All rights reserved.</p>
          <p>Historical performance does not guarantee or indicate future returns.</p>
        </div>
      </div>
    </footer>
  );
}
