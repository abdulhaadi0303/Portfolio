"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { hobbies } from "@/content/profile";
import { labels } from "@/content/labels";
import type { Locale } from "@/content/locale";
import { Icon } from "./icon";

function HobbyCard({ name, image, alt, note }: { name: string; image: string; alt: string; note: string }) {
  const descriptionId = useId();
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const expanded = pinned || hovered;
  const action = pinned ? "Hide details about" : hovered ? "Keep details open for" : "Show details about";

  return (
    <li
      className="hobby-card"
      data-expanded={expanded}
      data-reveal
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={() => setHovered(false)}
    >
      <div className="hobby-faces">
        <div className="hobby-front">
          <Image
            src={`/images/hobbies/${image}.webp`}
            alt={alt}
            width={480}
            height={320}
            sizes="(max-width: 560px) min(90vw, 416px), (max-width: 880px) 46vw, 320px"
          />
          <strong>{name}</strong>
        </div>
        <div className="hobby-back" id={descriptionId} aria-hidden={!expanded}>
          <strong>{name}</strong>
          <p>{note.split("*").map((part, index) => index % 2 ? <em key={part}>{part}</em> : part)}</p>
        </div>
      </div>
      <button
        type="button"
        className="hobby-toggle"
        aria-label={`${action} ${name}`}
        aria-expanded={expanded}
        aria-controls={descriptionId}
        onClick={() => {
          setPinned(!pinned);
          setHovered(false);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && expanded) {
            event.stopPropagation();
            setPinned(false);
            setHovered(false);
          }
        }}
      >
        <span className="hobby-toggle-icon"><Icon name={pinned ? "check" : "arrow"} /></span>
      </button>
    </li>
  );
}

export function HobbyGallery({ locale }: { locale: Locale }) {
  return (
    <ul className="hobby-gallery" aria-label={labels[locale].supporting.hobbies}>
      {hobbies.map((hobby) => <HobbyCard key={hobby.name} {...hobby} />)}
    </ul>
  );
}
