"use client";

import { useEffect, useRef, useState } from "react";

const pipeline = [
  {
    step: "01",
    title: "Find",
    body: "Define your buyer — age, geo, interests — so search isn’t aimless scrolling.",
  },
  {
    step: "02",
    title: "Match",
    body: "Audience–buyer fit scores surface creators who actually reach customers.",
  },
  {
    step: "03",
    title: "Offer",
    body: "Structured briefs and offers keep scope, timing, and disclosure explicit.",
  },
  {
    step: "04",
    title: "Escrow",
    body: "Funds move when delivery is clear — fewer open threads about money.",
  },
  {
    step: "05",
    title: "Rate",
    body: "Reliability updates after every campaign so strong partners compound.",
  },
] as const;

type StatDef = {
  id: string;
  label: string;
  /** Target numeric value for animation */
  end: number;
  format: (n: number) => string;
};

const statDefs: StatDef[] = [
  {
    id: "s1",
    label: "Signals in every match score",
    end: 4,
    format: (n) => (n >= 3.9 ? "4+" : `${Math.max(0, Math.floor(n))}`),
  },
  {
    id: "s2",
    label: "Platform fee on release (planned)",
    end: 2.5,
    format: (n) => `${n.toFixed(1)}%`,
  },
  {
    id: "s3",
    label: "— average time from post to payout",
    end: 24,
    format: (n) => `${Math.round(n)}hr`,
  },
  {
    id: "s4",
    label: "FTC-friendly disclosure prompts",
    end: 100,
    format: (n) => `${Math.round(n)}%`,
  },
];

const COUNT_MS = 1500;

function useCountUp(target: number, active: boolean) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / COUNT_MS);
      const eased = 1 - (1 - t) ** 3;
      setValue(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
      else setValue(target);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target]);

  return value;
}

function StatValue({
  def,
  active,
}: {
  def: StatDef;
  active: boolean;
}) {
  const v = useCountUp(def.end, active);
  return (
    <p className="font-sans text-[clamp(36px,5vw,56px)] font-extrabold leading-none tracking-[-0.03em] text-white">
      {def.format(v)}
    </p>
  );
}

export function FlowCompareStats() {
  const statsRef = useRef<HTMLDivElement>(null);
  const [statsActive, setStatsActive] = useState(false);

  useEffect(() => {
    const o2 = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) setStatsActive(true);
      },
      { threshold: 0.2 },
    );
    if (statsRef.current) o2.observe(statsRef.current);
    return () => {
      o2.disconnect();
    };
  }, []);

  return (
    <section className="relative z-10 bg-canvas section-y">
      <div className="section-content">
        <div id="pipeline" className="scroll-mt-28">
          <header
            data-animate
            data-delay="0"
            className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-[#888]">Flow</p>
              <h2 className="max-w-[min(100%,640px)] font-sans text-[clamp(28px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.028em] text-[#111]">
                From search to paid — in five steps.
              </h2>
            </div>
            <p className="max-w-[320px] text-right text-sm leading-[1.65] text-[#888] md:text-right">
              Five steps. One surface. Same incentives for brands and creators.
            </p>
          </header>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {pipeline.map((p, i) => (
              <article
                key={p.title}
                data-animate
                data-delay={String(0.1 + i * 0.1)}
                className="group cursor-default rounded-2xl border-[1.5px] border-[#eeeeec] bg-white px-5 py-6 transition-[opacity,transform,border-color,background-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-[#c84b1f] hover:bg-[#fef9f7] hover:shadow-[0_12px_32px_rgba(200,75,31,0.1)]"
              >
                <p className="mb-3 text-[13px] font-bold text-[#bbb] transition-colors duration-300 group-hover:text-[#c84b1f]">
                  {p.step}
                </p>
                <h3 className="mb-2.5 text-[15px] font-semibold text-[#111]">{p.title}</h3>
                <p className="text-[13px] leading-[1.65] text-[#777]">{p.body}</p>
              </article>
            ))}
          </div>
        </div>

        <div
          id="compare"
          data-animate
          data-delay="0.1"
          className="mt-8 scroll-mt-28 rounded-[24px] bg-white p-12 shadow-card"
        >
          <h2 className="text-2xl font-bold tracking-[-0.028em] text-[#111]">
            Built for buyers, not bulk lists
          </h2>
          <p className="mb-9 mt-2 text-[15px] text-[#888]">
            We optimize for who actually buys — and who shows up when it counts.
          </p>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-[14px] border-[1.5px] border-[rgba(200,75,31,0.2)] bg-[#fef9f7] p-6">
              <p className="text-[13px] font-semibold text-[#111]">
                <span
                  className="mr-2 inline-block h-2 w-2 rounded-full bg-[#c84b1f] align-middle"
                  aria-hidden
                />
                This platform
              </p>
              <ul className="mt-4 space-y-0 text-[13px] leading-[2] text-[#444]">
                <li className="flex gap-2">
                  <span className="shrink-0 text-[#c84b1f]">✓</span>
                  <span>Audience–buyer fit + reliability</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0 text-[#c84b1f]">✓</span>
                  <span>Offers, chat, escrow-shaped flows</span>
                </li>
                <li className="flex gap-2">
                  <span className="shrink-0 text-[#c84b1f]">✓</span>
                  <span>Founder-speed</span>
                </li>
              </ul>
            </div>
            <div className="rounded-[14px] p-6">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#888]">
                Agencies
              </p>
              <ul className="mt-4 space-y-0 text-[13px] leading-[2] text-[#999]">
                <li>Retainers before results</li>
                <li>Opaque picks</li>
                <li>Slow cycles</li>
              </ul>
            </div>
            <div className="rounded-[14px] p-6">
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#888]">
                DIY inboxes
              </p>
              <ul className="mt-4 space-y-0 text-[13px] leading-[2] text-[#999]">
                <li>Infinite scroll</li>
                <li>No shared score</li>
                <li>One-off DMs</li>
              </ul>
            </div>
          </div>
        </div>

        <div
          ref={statsRef}
          data-animate="scale-in"
          data-delay="0.1"
          className="mt-8 rounded-[20px] bg-[#0f0f0f] px-6 py-10 sm:px-12"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {statDefs.map((def, i) => (
              <div
                key={def.id}
                className={`px-3 py-2 text-center sm:px-4 ${
                  i % 2 === 1 ? "border-l border-white/[0.08]" : ""
                } ${i < 2 ? "border-b border-white/[0.08] lg:border-b-0" : ""} ${
                  i > 0 ? "lg:border-l lg:border-white/[0.08]" : ""
                }`}
              >
                <StatValue def={def} active={statsActive} />
                <p className="mt-1.5 text-xs leading-[1.4] text-white/[0.45]">{def.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
