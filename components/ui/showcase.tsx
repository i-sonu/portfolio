"use client";

import * as React from "react";
import { CardStack, type CardStackItem } from "@/components/ui/card-stack";
import { ProjectCard } from "@/components/ui/project-card";
import { ProjectMobileCard } from "@/components/ui/project-mobile-card";
import { ProjectDetailModal } from "@/components/ui/project-detail-modal";
import { projects, type ProjectItem } from "@/lib/projects";

/**
 * The CardStack expects a CardStackItem-shaped object.
 * We satisfy its required surface while keeping the full ProjectItem
 * accessible inside renderCard via a lookup table.
 */
type ShowcaseItem = CardStackItem & { __projectId: number };

const stackItems: ShowcaseItem[] = projects.map((p) => ({
  id: p.id,
  title: p.title,
  description: p.shortDescription,
  imageSrc: p.imageSrc,
  href: p.href ?? undefined,
  ctaLabel: p.ctaLabel ?? undefined,
  tag: p.tag,
  __projectId: p.id,
}));

const projectById = new Map(projects.map((p) => [p.id, p]));

export function Showcase() {
  const [openProject, setOpenProject] = React.useState<ProjectItem | null>(
    null,
  );

  const handleOpen = React.useCallback((item: ProjectItem) => {
    setOpenProject(item);
  }, []);

  const handleClose = React.useCallback(() => {
    setOpenProject(null);
  }, []);

  return (
    <>
      {/* Desktop / tablet: 3D fanned card stack */}
      <div className="hidden md:block">
        <CardStack
          items={stackItems}
          cardWidth={520}
          cardHeight={340}
          autoAdvance={false}
          loop
          showDots
          renderCard={(item, state) => {
            const project = projectById.get(item.__projectId);
            if (!project) return null;
            return (
              <ProjectCard
                item={project}
                active={state.active}
                onOpen={handleOpen}
              />
            );
          }}
        />
      </div>

      {/* Mobile: vertically stacked cards — graceful fallback */}
      <div className="md:hidden">
        <ul className="flex flex-col gap-4">
          {projects.map((p) => (
            <li key={p.id}>
              <ProjectMobileCard item={p} onOpen={handleOpen} />
            </li>
          ))}
        </ul>
      </div>

      <ProjectDetailModal project={openProject} onClose={handleClose} />
    </>
  );
}
