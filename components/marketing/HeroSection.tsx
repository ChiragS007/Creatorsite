import Link from "next/link";

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
    </svg>
  );
}

function MatchScoreMockup() {
  return (
    <div className="rounded-2xl border border-line bg-surface p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)]">
      <div className="flex items-start gap-4">
        <div
          className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/10 text-sm font-semibold text-accent"
          aria-hidden
        >
          MC
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-display text-lg font-semibold text-ink">Maya Chen</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-line bg-canvas px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted">
              SaaS · B2B
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] text-muted">
              <InstagramIcon className="text-muted" />
              <span className="tabular-nums">128K</span>
              <span className="text-label">followers</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-muted">Audience match</span>
          <span className="font-semibold tabular-nums text-accent">94%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-canvas">
          <div
            className="h-full rounded-full bg-accent"
            style={{ width: "94%" }}
          />
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-muted">Reliability</span>
          <span className="font-semibold tabular-nums text-ink">9.2 / 10</span>
        </div>
        <div className="flex gap-1" role="presentation" aria-hidden>
          {[0, 1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-2 min-w-0 flex-1 overflow-hidden rounded-sm bg-canvas"
            >
              <div
                className="h-full rounded-sm bg-accent"
                style={{
                  width:
                    i < 4 ? "100%" : i === 4 ? "92%" : "0%",
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-5 lg:gap-16">
      <div className="order-1 lg:col-span-3">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-label">
          Influencer intelligence platform
        </p>
        <h1 className="mt-4 max-w-[20ch] font-display text-[36px] font-bold leading-[1.1] tracking-tight text-ink sm:max-w-none lg:text-[clamp(2.75rem,4.5vw,4rem)]">
          Find creators whose
          <br />
          audience is your customer.
        </h1>
        <p className="mt-5 max-w-[480px] text-[18px] leading-relaxed text-muted">
          Audience-buyer matching, verified reliability scores, and built-in escrow
          — in one workspace.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center rounded-md bg-accent px-6 py-3 text-[15px] font-semibold text-white transition hover:bg-accent-hover"
          >
            Apply as brand
          </Link>
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center rounded-md border border-line bg-transparent px-6 py-3 text-[15px] font-semibold text-ink transition hover:bg-canvas"
          >
            Join as creator
          </Link>
        </div>
      </div>

      <div className="order-2 lg:col-span-2">
        <div className="mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
          <MatchScoreMockup />
        </div>
      </div>
    </div>
  );
}
