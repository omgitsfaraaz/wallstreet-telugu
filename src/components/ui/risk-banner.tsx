import { ShieldAlert } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export function RiskBanner({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-xl border border-[#D4AF37]/20 bg-[#0B1120]/90 px-4 py-3.5 text-xs leading-relaxed text-[#94A3B8]",
        className
      )}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#D4AF37]" />
        <div>
          <span className="font-semibold text-[#E6C975]">
            Performance Transparency &amp; Risk Disclosure:{" "}
          </span>
          {compact
            ? "Historical P&L figures and documented trade setups represent past market performance only and must be clearly distinguished from guaranteed or expected future returns. Leveraged Forex trading involves substantial risk of loss."
            : SITE_CONFIG.riskDisclosure}
        </div>
      </div>
    </div>
  );
}
