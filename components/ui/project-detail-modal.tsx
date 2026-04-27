"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SquareArrowOutUpRight, X, Circle } from "lucide-react";
import type { ProjectItem } from "@/lib/projects";
import { ProjectFallback } from "@/components/ui/project-fallback";

type Props = {
  project: ProjectItem | null;
  onClose: () => void;
};

export function ProjectDetailModal({ project, onClose }: Props) {
  const reduceMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = React.useState(false);

  // Reset image error state whenever project changes.
  React.useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  // ESC to close.
  React.useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  // Lock body scroll while open.
  React.useEffect(() => {
    if (!project) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [project]);

  const showStatus =
    project &&
    (project.status === "ongoing" || project.status === "in-progress");
  const statusText =
    project?.status === "in-progress" ? "IN PROGRESS" : "ONGOING";
  const statusColor =
    project?.status === "in-progress" ? "#f5b740" : "#5ad59f";

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="detail-modal"
          className="fixed inset-0 z-50 flex items-center justify-center px-4 py-8 sm:px-6"
          initial={reduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          aria-modal="true"
          role="dialog"
          aria-label={project.title}
        >
          {/* Heavy backdrop blur — page recedes. */}
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-2xl"
          />

          {/* Glass pane — landscape on desktop, stacked on mobile. */}
          <motion.div
            initial={
              reduceMotion
                ? false
                : { opacity: 0, y: 18, scale: 0.95 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{
              type: "spring",
              stiffness: 320,
              damping: 30,
              mass: 0.8,
            }}
            className="glass-pane relative z-10 flex w-full max-w-[900px] flex-col overflow-hidden rounded-glass md:flex-row"
            style={{ maxHeight: "min(86vh, 620px)" }}
          >
            {/* Subtle vibrancy bleed — deep teal washing through */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10"
              style={{
                background:
                  "radial-gradient(80% 60% at 0% 0%, rgba(13,68,102,0.32) 0%, transparent 60%), radial-gradient(70% 50% at 100% 100%, rgba(74,42,122,0.18) 0%, transparent 65%)",
              }}
            />

            {/* Image — left ~55% */}
            <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden md:aspect-auto md:h-auto md:w-[55%]">
              {project.imageSrc && !imgFailed ? (
                <Image
                  src={project.imageSrc}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 92vw, 495px"
                  className="object-cover"
                  onError={() => setImgFailed(true)}
                  priority
                />
              ) : (
                <ProjectFallback
                  initials={project.initials}
                  hue={project.fallbackHue}
                />
              )}
              {/* Hairline edge between image and content panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 hidden w-px bg-gradient-to-b from-white/0 via-white/25 to-white/0 md:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-white/0 via-white/25 to-white/0 md:hidden"
              />
            </div>

            {/* Content — right ~45% */}
            <div className="relative flex flex-col gap-4 overflow-y-auto p-6 md:w-[45%] md:p-7">
              {/* Tag + status row */}
              <div className="flex items-center justify-between gap-2">
                <span className="glass-chip inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/95">
                  {project.tag}
                </span>
                {showStatus ? (
                  <span className="glass-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1">
                    <motion.span
                      aria-hidden="true"
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              scale: [1, 1.35, 1],
                              opacity: [0.85, 1, 0.85],
                            }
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
                        fill={statusColor}
                        stroke="none"
                      />
                    </motion.span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/95">
                      {statusText}
                    </span>
                  </span>
                ) : null}
              </div>

              <div>
                <h2 className="font-sans text-[1.55rem] font-semibold leading-tight tracking-[-0.025em] text-bone-50 sm:text-[1.75rem]">
                  {project.title}
                </h2>
              </div>

              <p className="text-[0.92rem] leading-relaxed text-bone-100/85">
                {project.fullDescription}
              </p>

              {/* Tech stack pills */}
              <div className="flex flex-wrap gap-1.5">
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="glass-chip inline-flex items-center rounded-full px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-50/90"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* CTA */}
              {project.href && project.ctaLabel ? (
                <div className="mt-auto pt-2">
                  <Link
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-cta inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.82rem] font-medium tracking-tight"
                  >
                    {project.ctaLabel}
                    <SquareArrowOutUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <div className="mt-auto pt-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-bone-300">
                    No public link · ask for details
                  </span>
                </div>
              )}
            </div>

            {/* Close button (top-right, glass circle) */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="glass-circle absolute right-3.5 top-3.5 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full text-bone-50"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Top inner highlight strip — the "glass catches light" detail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
            />
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
