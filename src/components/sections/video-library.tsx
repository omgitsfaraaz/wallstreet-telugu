"use client";

import { useState } from "react";
import { ArrowUpRight, Clock, Play } from "lucide-react";
import { YOUTUBE_VIDEOS, type VideoResource } from "@/data/trading-data";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<"All" | VideoResource["category"]> = [
  "All",
  "Live NY Session",
  "Market Structure",
  "Risk Management",
  "Beginner Foundations",
];

export function VideoLibrary() {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>("All");

  const filtered =
    activeCategory === "All"
      ? YOUTUBE_VIDEOS
      : YOUTUBE_VIDEOS.filter((v) => v.category === activeCategory);

  return (
    <div className="space-y-8">
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActiveCategory(category)}
            className={cn(
              "rounded-lg border px-4 py-2 text-xs font-semibold transition-colors",
              activeCategory === category
                ? "border-[#D4AF37] bg-[#D4AF37] text-[#060911]"
                : "border-white/10 bg-[#0B1120] text-[#94A3B8] hover:border-[#D4AF37]/40 hover:text-[#F5F7FA]"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Video Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((video) => (
          <a
            key={video.id}
            href={video.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B1120] p-5 transition-all hover:-translate-y-0.5 hover:border-[#D4AF37]/40"
          >
            <div>
              {/* Clean Editorial Video Thumbnail Card */}
              <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-white/[0.07] bg-gradient-to-br from-[#17223A] via-[#0B1120] to-[#060911]">
                <div className="bg-institutional-grid absolute inset-0 opacity-70" />
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/50 bg-[#060911]/90 text-[#E6C975] shadow-lg transition-transform group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" />
                </div>
                <span className="absolute top-3 left-3 rounded-md border border-white/10 bg-[#060911]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E6C975]">
                  {video.category}
                </span>
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-md bg-[#060911]/90 px-2 py-1 font-mono text-[11px] text-[#F5F7FA]">
                  <Clock className="h-3 w-3 text-[#D4AF37]" />
                  {video.duration}
                </span>
              </div>

              <div className="mt-4 flex items-center justify-between text-[11px] text-[#64748B]">
                <span>{video.publishedLabel}</span>
                <span className="rounded border border-white/10 px-2 py-0.5 text-[#94A3B8]">
                  {video.level}
                </span>
              </div>

              <h3 className="mt-2 font-serif text-xl font-semibold leading-snug text-[#F5F7FA] group-hover:text-[#E6C975]">
                {video.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]">
                {video.summary}
              </p>
            </div>

            <div className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#E6C975]">
              <span>Watch on YouTube</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
