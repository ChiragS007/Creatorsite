/**
 * “Reliability is Luxury” — gauge + profile strip (light, editorial).
 */
export function ReliabilityShowcase() {
  const r = 52;
  const c = 2 * Math.PI * r;
  const score = 0.92;
  const dash = score * c;

  return (
    <section id="reliability" className="relative z-10 bg-canvas section-y">
      <div className="section-content">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-[28px] font-bold leading-[1.15] tracking-tight text-ink md:text-4xl lg:text-[52px]">
            Reliability is luxury.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-[17px] font-normal leading-relaxed text-muted">
            No more ghosting. No more missed deadlines.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col items-center rounded-[2rem] border border-line bg-surface px-8 py-10 shadow-card lg:py-12">
            <div className="relative h-44 w-44 sm:h-52 sm:w-52">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 120 120" aria-hidden>
                <circle
                  cx="60"
                  cy="60"
                  r={r}
                  fill="none"
                  stroke="var(--color-text-tertiary)"
                  strokeOpacity={0.35}
                  strokeWidth="6"
                />
                <circle
                  cx="60"
                  cy="60"
                  r={r}
                  fill="none"
                  stroke="var(--color-accent)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray={`${dash} ${c}`}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-4xl font-semibold text-ink sm:text-5xl">
                  9.2
                </span>
              </div>
            </div>
            <h3 className="mt-8 font-display text-xl font-medium text-ink sm:text-2xl">
              Creator Score
            </h3>
            <p className="mt-3 max-w-xs text-center text-sm leading-relaxed text-muted">
              Calculated from delivery speed, communication, and content quality.
            </p>
          </div>

          <div className="rounded-[2rem] border border-line bg-surface p-8 shadow-card sm:p-10">
            <div className="flex items-start justify-between gap-4">
              <div className="flex gap-4">
                <div className="relative shrink-0" aria-hidden>
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8E5DF] text-[14px] font-medium text-muted">
                    JV
                  </div>
                  <span
                    className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-[#22C55E] ring-2 ring-white"
                    aria-hidden
                  />
                </div>
                <div>
                  <p className="font-display text-xl font-medium text-ink">Julian V.</p>
                  <p className="mt-1 text-sm text-muted">Design &amp; lifestyle curator</p>
                </div>
              </div>
              <span className="shrink-0 text-[9px] font-semibold uppercase tracking-[0.2em] text-[#22C55E] sm:text-[10px]">
                Verified
              </span>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-label">
                  On-time
                </p>
                <p className="mt-1 font-display text-[22px] font-semibold text-ink">100%</p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-label">
                  Response
                </p>
                <p className="mt-1 font-display text-[22px] font-semibold text-ink">
                  &lt; 2hrs
                </p>
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-label">
                  Campaigns
                </p>
                <p className="mt-1 font-display text-[22px] font-semibold text-ink">
                  48{" "}
                  <span className="text-sm font-sans font-normal text-label">active</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
