"use client";

import Image from "next/image";
import Link from "next/link";
import type { HeroJournalItem } from "./heroJournalItems";
import { DEFAULT_HERO_JOURNAL } from "./heroJournalItems";

const staggerClass = {
  none: "",
  mid: "md:mt-16 lg:mt-20",
  subtle: "md:mt-8 lg:mt-10",
} as const;

function JournalImageTile({ item }: { item: HeroJournalItem }) {
  return (
    <div
      className={`overflow-hidden rounded-[2.5rem] border border-line bg-[#1A1A18] shadow-[0_2px_40px_rgba(0,0,0,0.06)] sm:rounded-[2.75rem] ${staggerClass[item.stagger]}`}
    >
      <div className="relative aspect-[9/16] w-full max-h-[min(70vh,40rem)]">
        <Image
          src={item.src}
          alt={`${item.category}: ${item.title}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="bg-canvas px-5 py-6 sm:px-6 sm:py-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
          {item.category}
        </p>
        <h3 className="mt-2 text-[17px] font-medium leading-snug tracking-tight text-ink">
          {item.title}
        </h3>
      </div>
    </div>
  );
}

type HeroJournalProps = {
  items?: HeroJournalItem[];
};

export function HeroJournal({ items = DEFAULT_HERO_JOURNAL }: HeroJournalProps) {
  const tiles = items.length > 0 ? items : DEFAULT_HERO_JOURNAL;

  return (
    <div className="overflow-hidden rounded-[2.5rem] border border-line bg-canvas shadow-card sm:rounded-[3rem]">
      <div className="flex flex-col gap-12 px-6 py-12 sm:gap-14 sm:px-10 sm:py-16 lg:gap-16 lg:px-14 lg:py-20">
        <header
          id="journal"
          className="flex scroll-mt-28 flex-col gap-8 md:flex-row md:items-start md:justify-between"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-[28px] font-medium italic leading-[1.08] tracking-tight text-ink md:text-[clamp(2.5rem,6vw,3.75rem)]">
              The Journal
            </h2>
            <p className="mt-4 text-[10px] font-normal uppercase tracking-[0.12em] text-label">
              Reflections on influence &amp; aesthetics
            </p>
          </div>
          <Link
            href="#journal"
            className="shrink-0 self-start text-[12px] font-semibold uppercase tracking-[0.08em] text-label transition hover:text-ink md:pt-2"
          >
            View archives
          </Link>
        </header>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-6 lg:gap-8">
          {tiles.map((item) => (
            <article key={item.title} className="min-w-0">
              <JournalImageTile item={item} />
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
