"use client";

import Image from "next/image";
import Link from "next/link";
import type { HeroJournalItem } from "./heroJournalItems";
import { DEFAULT_HERO_JOURNAL } from "./heroJournalItems";

function JournalCard({
  item,
  index,
  className = "",
}: {
  item: HeroJournalItem;
  index: number;
  className?: string;
}) {
  return (
    <article
      data-animate
      data-delay={String((index + 1) * 0.1)}
      className={`journal-card group cursor-pointer rounded-token-lg bg-white shadow-card transition-[transform,box-shadow] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-2 hover:scale-[1.01] hover:shadow-card-hover ${className}`}
    >
      <div
        className="relative w-full overflow-hidden"
        style={{ height: item.imageHeightPx }}
      >
        <Image
          src={item.src}
          alt={`${item.category}: ${item.title}`}
          fill
          loading="lazy"
          className="object-cover transition-transform duration-[600ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6">
        <p className="mb-2.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-accent">
          {item.category}
        </p>
        <h3 className="mb-0 text-lg font-semibold leading-[1.3] tracking-[-0.01em] text-[#111]">
          {item.title}
        </h3>
      </div>
    </article>
  );
}

type HeroJournalProps = {
  items?: HeroJournalItem[];
};

export function HeroJournal({ items = DEFAULT_HERO_JOURNAL }: HeroJournalProps) {
  const tiles = items.length > 0 ? items : DEFAULT_HERO_JOURNAL;

  return (
    <div className="w-full">
      <header
        id="journal"
        data-animate
        data-delay="0"
        className="mb-14 flex scroll-mt-28 flex-col items-start justify-between gap-8 md:flex-row md:items-end"
      >
        <div className="max-w-3xl">
          <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-[#888]">
            The Journal
          </p>
          <h2 className="font-display text-[clamp(32px,4vw,52px)] font-normal italic leading-[1.1] tracking-[-0.028em] text-[#111]">
            Reflections on Influence &amp; Aesthetics
          </h2>
        </div>
        <Link
          href="#journal"
          className="shrink-0 text-[11px] uppercase tracking-[0.1em] text-[#888] no-underline transition-colors hover:text-[#111]"
        >
          View archives →
        </Link>
      </header>

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-3 md:gap-6">
        {tiles.map((item, index) => (
          <JournalCard
            key={item.title}
            item={item}
            index={index}
            className={index === 1 ? "md:-mt-10" : ""}
          />
        ))}
      </div>
    </div>
  );
}
