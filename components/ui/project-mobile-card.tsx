"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Circle } from "lucide-react";
import type { ProjectItem } from "@/lib/projects";
import { ProjectFallback } from "@/components/ui/project-fallback";

type Props = {
  item: ProjectItem;
  onOpen: (item: ProjectItem) => void;
};

export function ProjectMobileCard({ item, onOpen }: Props) {
  const reduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = React.useState(false);

  const showBadge = item.status === "in-progress" || item.status === "ongoing";
  const badgeText = item.status === "in-progress" ? "IN PROGRESS" : "ONGOING";
  const badgeColor =
    item.status === "in-progress" ? "#f5b740" : "#5ad59f";

  return (
    <button
      type="button"
      onClick={() => onOpen(item)}
      className="relative h-[220px] w-full overflow-hidden rounded-2xl border border-white/10 text-left shadow-xl transition active:scale-[0.99]"
    >
      {item.imageSrc && !imgFailed ? (
        <Image
          src={item.imageSrc}
          alt={item.title}
          fill
          sizes="92vw"
          className="object-cover"
          onError={() => setImgFailed(true)}
        />
      ) : (
        <ProjectFallback initials={item.initials} hue={item.fallbackHue} />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

      <div className="absolute left-3 top-3 z-10">
        <span className="glass-chip inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/95">
          {item.tag}
        </span>
      </div>

      {showBadge ? (
        <div className="absolute right-3 top-3 z-10">
          <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1">
            <motion.span
              aria-hidden="true"
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.35, 1], opacity: [0.85, 1, 0.85] }
              }
              transition={{
                duration: 1.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="inline-flex"
            >
              <Circle
                className="h-2 w-2"
                fill={badgeColor}
                stroke="none"
              />
            </motion.span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/95">
              {badgeText}
            </span>
          </span>
        </div>
      ) : null}

      <div className="absolute inset-x-0 bottom-0 z-10 p-4">
        <div className="font-sans text-[1.2rem] font-semibold leading-tight tracking-[-0.02em] text-white">
          {item.title}
        </div>
        <div className="mt-1 line-clamp-2 text-[0.78rem] leading-snug text-white/80">
          {item.shortDescription}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
    </button>
  );
}
