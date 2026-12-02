import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      <div
        className={cn(
          "inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.22em] text-[#D4AF37]",
          align === "center" && "justify-center"
        )}
      >
        <span className="h-px w-6 bg-[#D4AF37]/60" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#F5F7FA] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#94A3B8] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
