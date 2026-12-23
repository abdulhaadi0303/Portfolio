"use client";

import { useState, type ReactNode } from "react";
import { labels } from "@/content/labels";
import type { Locale } from "@/content/locale";
import type { ProjectGroup } from "@/content/projects";

type Filter = "all" | ProjectGroup;
const groups: readonly Filter[] = ["all", "software", "automation", "transformation", "data"];

export function ProjectGallery({ cards, locale }: { cards: { slug: string; groups: readonly ProjectGroup[]; card: ReactNode }[]; locale: Locale }) {
  const [active, setActive] = useState<Filter>("all");
  const text = labels[locale].study;
  const visibleCount = active === "all"
    ? cards.length
    : cards.filter((card) => card.groups.includes(active)).length;

  return (
    <>
      <div className="project-gallery-toolbar">
        <div className="project-filters" role="group" aria-label={text.filter}>
          {groups.map((group) => (
            <button type="button" key={group} aria-pressed={active === group} aria-controls="project-results" onClick={() => setActive(group)}>
              {text[group]}
            </button>
          ))}
        </div>
        <p className="project-filter-count" role="status">{visibleCount} of {cards.length} projects</p>
      </div>
      <div className="project-grid project-gallery" id="project-results" data-filtered={active !== "all" || undefined}>
        {cards.map(({ slug, groups: memberships, card }) => (
          <div key={slug} data-project-tile={slug} hidden={active !== "all" && !memberships.includes(active)}>{card}</div>
        ))}
      </div>
    </>
  );
}
