"use client";

const noiseSvg = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="4" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)"/></svg>`,
);

const tileInnerClass =
  "group relative h-full min-h-[240px] overflow-hidden rounded-[20px] p-8 transition-all duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_20px_60px_rgba(0,0,0,0.15)] md:min-h-0";

const labelChipDark =
  "rounded-xl border border-white/[0.1] bg-white/[0.08] px-[18px] py-3";

export function PlatformBento() {
  const barHeights = [42, 58, 48, 72, 55, 100];

  return (
    <>
      <header
        data-animate
        data-delay="0"
        className="mb-10 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end"
      >
        <div>
          <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-[#888]">
            Platform
          </p>
          <h2 className="max-w-[min(100%,520px)] font-sans text-[clamp(28px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.028em] text-[#111]">
            Everything in one place
          </h2>
        </div>
        <p className="max-w-[260px] text-[14px] leading-[1.65] text-[#888] md:text-right">
          Everything that matters — match, trust, money, and control — in one bento.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.4fr_1fr] md:auto-rows-[280px] md:gap-4">
        {/* Tile 1 — Audience match */}
        <div data-animate data-delay="0" data-index={0}>
          <div className={`${tileInnerClass} flex flex-col justify-between bg-[#0f0f0f]`}>
            <div
              className="pointer-events-none absolute inset-0 rounded-[20px] opacity-[0.03]"
              style={{
                backgroundImage: `url("data:image/svg+xml,${noiseSvg}")`,
                backgroundSize: "200px 200px",
              }}
              aria-hidden
            />
            <div className="relative z-10 flex min-h-0 flex-1 flex-col justify-between">
              <div className="flex h-[120px] items-end justify-between gap-1.5 sm:gap-2">
                {barHeights.map((h, i) => (
                  <div
                    key={i}
                    className="flex h-full min-h-0 min-w-0 flex-1 items-end"
                  >
                    <div
                      className="w-full rounded-sm"
                      style={{
                        height: `${h}%`,
                        backgroundColor:
                          i === barHeights.length - 1
                            ? "rgba(200, 75, 31, 0.6)"
                            : "rgba(255, 255, 255, 0.1)",
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className={`${labelChipDark} mt-6 w-fit`}>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.1em] text-white/50">
                  Intelligence
                </p>
                <p className="text-lg font-semibold text-white">Audience match</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tile 2 — Reliability */}
        <div data-animate data-delay="0.1" data-index={1}>
          <div className={`${tileInnerClass} bg-[#1a2e22]`}>
            <p
              className="pointer-events-none absolute bottom-5 right-5 select-none font-sans text-[80px] font-extrabold leading-none text-white/[0.15]"
              aria-hidden
            >
              9.2
            </p>
            <div className="relative z-10 flex h-full min-h-[200px] flex-col justify-end md:min-h-0">
              <div className={`${labelChipDark} w-fit`}>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.1em] text-white/50">
                  Trust
                </p>
                <p className="text-lg font-semibold text-white">Reliability</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tile 3 — Escrow & offers */}
        <div data-animate data-delay="0.2" data-index={2}>
          <div className={`${tileInnerClass} bg-[#1c0e05]`}>
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="flex flex-col gap-2">
                <div className="w-fit rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-[12px] text-white/70">
                  $2,400 · 3 posts · 14 days
                </div>
                <div className="w-fit rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-[12px] text-white/70">
                  $800 · Story · 48hrs
                </div>
                <div className="w-fit rounded-full border border-white/10 bg-white/[0.07] px-4 py-2 text-[12px] text-white/70">
                  $1,200 · Reel · 7 days
                </div>
              </div>
              <div className={`${labelChipDark} mt-4 w-fit`}>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.1em] text-white/50">
                  Commercial
                </p>
                <p className="text-lg font-semibold text-white">Escrow &amp; offers</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tile 4 — One workspace */}
        <div data-animate data-delay="0.3" data-index={3}>
          <div
            className={`${tileInnerClass} border-[1.5px] border-[#e8e8e6] bg-white`}
          >
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div className="space-y-2">
                {[
                  { w: "w-20" },
                  { w: "w-[72px]" },
                  { w: "w-16" },
                ].map((row, i) => (
                  <div key={i} className="flex h-9 items-center gap-2.5">
                    <div
                      className="h-7 w-7 shrink-0 rounded-full bg-[#f0ede8]"
                      aria-hidden
                    />
                    <div
                      className={`h-2.5 rounded-sm bg-[#e8e8e6] ${row.w}`}
                      aria-hidden
                    />
                    <span
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22c55e]"
                      aria-hidden
                    />
                  </div>
                ))}
              </div>
              <div className="rounded-xl border border-[#e8e8e6] bg-white px-[18px] py-3">
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.1em] text-[#888]">
                  System
                </p>
                <p className="text-lg font-semibold text-[#111]">One workspace</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
