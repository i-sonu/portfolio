"use client";

import * as React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Circle } from "lucide-react";
import type { ProjectItem } from "@/lib/projects";
import { ProjectFallback } from "@/components/ui/project-fallback";
import { cn } from "@/lib/utils";

type Props = {
  item: ProjectItem;
  active: boolean;
  onOpen: (item: ProjectItem) => void;
};

export function ProjectCard({ item, active, onOpen }: Props) {
  const reduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = React.useState(false);
  const pointerStartRef = React.useRef<{ x: number; y: number } | null>(null);

  // Only the active card opens the modal — and only on a true tap (no drag).
  const handlePointerDown = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!active) return;
      pointerStartRef.current = { x: e.clientX, y: e.clientY };
    },
    [active],
  );

  const handlePointerUp = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (!active) return;
      const start = pointerStartRef.current;
      pointerStartRef.current = null;
      if (!start) return;
      const dx = Math.abs(e.clientX - start.x);
      const dy = Math.abs(e.clientY - start.y);
      if (dx < 6 && dy < 6) {
        onOpen(item);
      }
    },
    [active, item, onOpen],
  );

  const showBadge = item.status === "in-progress" || item.status === "ongoing";
  const badgeText = item.status === "in-progress" ? "IN PROGRESS" : "ONGOING";

  return (
    <div
      className="relative h-full w-full"
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
    >
      {/* Image (or fallback) — image-forward, no glass on the card itself. */}
      <div className="absolute inset-0">
        {item.imageSrc && !imgFailed ? (
          <Image
            src={item.imageSrc}
            alt={item.title}
            fill
            sizes="(max-width: 640px) 92vw, 520px"
            className="object-cover"
            onError={() => setImgFailed(true)}
            priority={active}
            draggable={false}
          />
        ) : (
          <ProjectFallback initials={item.initials} hue={item.fallbackHue} />
        )}
      </div>

      {/* Bottom gradient for text legibility (preserved from default card). */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

      {/* Top-left: tag chip (real glass). */}
      <div className="absolute left-3.5 top-3.5 z-20">
        <span
          className={cn(
            "glass-chip inline-flex items-center rounded-full px-2.5 py-1",
            "font-mono text-[10px] uppercase tracking-[0.14em] text-white/95",
          )}
        >
          {item.tag}
        </span>
      </div>

      {/* Top-right: status badge with pulsing dot, when relevant. */}
      {showBadge ? (
        <div className="absolute right-3.5 top-3.5 z-20">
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
                fill={item.status === "in-progress" ? "#f5b740" : "#5ad59f"}
                stroke="none"
              />
            </motion.span>
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/95">
              {badgeText}
            </span>
          </span>
        </div>
      ) : null}

      {/* Bottom: title + 1-line description (white). */}
      <div className="relative z-10 flex h-full flex-col justify-end p-5">
        <div className="font-sans text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] text-white">
          {item.title}
        </div>
        <div className="mt-1.5 line-clamp-2 text-[0.82rem] leading-snug text-white/80">
          {item.shortDescription}
        </div>
      </div>

      {/* Hairline highlight on the very top edge — adds a tactile sheen. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/35 to-transparent"
      />
    </div>
  );
}
