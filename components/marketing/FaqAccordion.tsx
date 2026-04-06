"use client";

import { useState } from "react";

type Item = { q: string; a: string };

export function FaqAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mt-8 divide-y divide-[rgba(0,0,0,0.08)] rounded-2xl border border-[rgba(0,0,0,0.08)] bg-surface shadow-soft">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-[15px] font-medium text-ink outline-none"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              {item.q}
              <span
                className={`shrink-0 text-accent transition duration-200 ${isOpen ? "rotate-45" : ""}`}
                aria-hidden
              >
                +
              </span>
            </button>
            {isOpen && (
              <p className="border-t border-[rgba(0,0,0,0.08)] px-5 pb-4 pt-3 text-[14px] leading-[1.7] text-muted">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
