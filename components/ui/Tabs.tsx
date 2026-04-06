"use client";

import { useState } from "react";

export function Tabs({
  tabs,
  initialId,
}: {
  tabs: { id: string; label: string; content: React.ReactNode }[];
  initialId?: string;
}) {
  const [active, setActive] = useState(initialId ?? tabs[0]?.id ?? "");
  const current = tabs.find((t) => t.id === active);
  return (
    <div>
      <div className="flex gap-2 border-b border-line">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setActive(t.id)}
            className={`border-b-2 px-3 py-2 text-[13px] font-medium ${
              active === t.id
                ? "border-accent text-ink"
                : "border-transparent text-muted"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="pt-4">{current?.content}</div>
    </div>
  );
}
