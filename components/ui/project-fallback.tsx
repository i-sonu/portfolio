import { cn } from "@/lib/utils";
import type { ProjectItem } from "@/lib/projects";

const HUE_BG: Record<ProjectItem["fallbackHue"], string> = {
  "deep-blue":
    "bg-[radial-gradient(120%_90%_at_30%_20%,#155977_0%,#0a3854_45%,#072c42_100%)]",
  "deep-purple":
    "bg-[radial-gradient(120%_90%_at_30%_20%,#4a2a7a_0%,#2e1956_45%,#1a0e35_100%)]",
  "warm-amber":
    "bg-[radial-gradient(120%_90%_at_30%_20%,#a06b1f_0%,#6b3f12_45%,#3a2208_100%)]",
  steel:
    "bg-[radial-gradient(120%_90%_at_30%_20%,#3a4a55_0%,#26323a_45%,#161d22_100%)]",
};

export function ProjectFallback({
  initials,
  hue,
  className,
}: {
  initials: string;
  hue: ProjectItem["fallbackHue"];
  className?: string;
}) {
  return (
    <div
      className={cn(
        "absolute inset-0 flex items-center justify-center overflow-hidden",
        HUE_BG[hue],
        className,
      )}
      aria-hidden="true"
    >
      {/* faint grid for engineered feel */}
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(80% 60% at 50% 50%, black 0%, transparent 90%)",
          WebkitMaskImage:
            "radial-gradient(80% 60% at 50% 50%, black 0%, transparent 90%)",
        }}
      />
      <span className="relative font-mono text-7xl font-medium tracking-[-0.04em] text-white/80">
        {initials}
      </span>
    </div>
  );
}
