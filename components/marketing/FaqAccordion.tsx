"use client";

import { useState } from "react";

type Item = { q: string; a: string };

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 text-[#999] transition-transform duration-300 ease-out ${open ? "rotate-180" : ""}`}
      aria-hidden
    >
      <path
        d="M6 9l6 6 6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FaqAccordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="faq-accordion overflow-hidden rounded-[20px] bg-white shadow-card">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={`faq-item border-b border-[#f0f0ee] last:border-b-0 ${isOpen ? "open" : ""}`}
          >
            <button
              type="button"
              className="faq-question flex w-full cursor-pointer items-center justify-between gap-4 px-7 py-[22px] text-left transition-colors duration-200 outline-none hover:bg-[#fafaf8]"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
            >
              <span className="text-[15px] font-medium text-[#111]">{item.q}</span>
              <Chevron open={isOpen} />
            </button>
            <div
              className={`overflow-hidden transition-[max-height,padding] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? "max-h-[320px] px-7 pb-6 pt-0" : "max-h-0 px-7 py-0"
              }`}
            >
              <p className="text-[14px] leading-[1.7] text-[#666]">{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
