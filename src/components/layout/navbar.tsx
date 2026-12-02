"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Send, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#060911]/85 backdrop-blur-xl">
      {/* Subtle Top Institutional Strip */}
      <div className="hidden border-b border-white/[0.05] bg-[#0B1120]/90 py-1.5 text-[11px] text-[#94A3B8] sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-[#E6C975]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              New York Session Live Desk
            </span>
            <span className="text-white/20">|</span>
            <span>{SITE_CONFIG.sessionHours}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{SITE_CONFIG.communitySize} Telegram Members</span>
            <span className="text-white/20">|</span>
            <Link
              href={SITE_CONFIG.links.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-[#E6C975]"
            >
              Watch Live Trading
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-[72px] sm:px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#D4AF37]/40 bg-gradient-to-br from-[#17223A] to-[#0B1120] shadow-[0_0_24px_rgba(212,175,55,0.12)]">
            <span className="font-serif text-lg font-bold tracking-wider text-[#E6C975]">
              WT
            </span>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-semibold tracking-wide text-[#F5F7FA] sm:text-xl">
              Wallstreet Telugu
            </span>
            <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#94A3B8]">
              Wallstreettelugu.com
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {SITE_CONFIG.navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative px-3.5 py-2 text-sm font-medium transition-colors",
                  active
                    ? "text-[#E6C975]"
                    : "text-[#94A3B8] hover:text-[#F5F7FA]"
                )}
              >
                {item.label}
                {active ? (
                  <span className="absolute inset-x-3.5 -bottom-[1px] h-[2px] rounded-full bg-gradient-to-r from-[#D4AF37]/40 via-[#E6C975] to-[#D4AF37]/40" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={SITE_CONFIG.links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-[#D4AF37]/50 bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-4 py-2.5 text-sm font-semibold text-[#060911] shadow-[0_6px_24px_rgba(212,175,55,0.22)] transition-all hover:brightness-110"
          >
            <Send className="h-3.5 w-3.5" />
            <span>Join Free Community</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#0B1120] text-[#F5F7FA] transition-colors hover:border-[#D4AF37]/40 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden border-t border-white/[0.08] bg-[#0B1120] lg:hidden"
          >
            <div className="space-y-1 px-4 py-4">
              {SITE_CONFIG.navItems.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors",
                      active
                        ? "bg-[#D4AF37]/15 text-[#E6C975]"
                        : "text-[#94A3B8] hover:bg-white/5 hover:text-[#F5F7FA]"
                    )}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div className="pt-3">
                <a
                  href={SITE_CONFIG.links.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#D4AF37] to-[#C29B2B] px-4 py-3 text-sm font-semibold text-[#060911]"
                >
                  <Send className="h-4 w-4" />
                  <span>Join Free Telegram Community</span>
                </a>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
