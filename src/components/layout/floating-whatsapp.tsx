"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE_CONFIG.links.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Connect on WhatsApp with Wallstreet Telugu Support Desk"
      className="group fixed right-5 bottom-5 z-40 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/35 bg-[#0B1120]/95 px-4 py-3 text-sm font-semibold text-[#F5F7FA] shadow-[0_12px_32px_rgba(0,0,0,0.55)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-[#11192B]"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </span>
      <MessageCircle className="h-4 w-4 text-emerald-400" />
      <span className="hidden sm:inline">Connect on WhatsApp</span>
    </a>
  );
}
