import Link from "next/link";
import { CtaEmailForm } from "@/components/marketing/CtaEmailForm";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { HeroJournal } from "@/components/marketing/HeroJournal";
import { HeroSection } from "@/components/marketing/HeroSection";
import { ReliabilityShowcase } from "@/components/marketing/ReliabilityShowcase";
import { Navbar } from "@/components/shared/Navbar";

const bentoTiles = [
  {
    kicker: "Intelligence",
    title: "Audience match",
    tone: "dark" as const,
    shell: "bg-[#1A1A18]",
  },
  {
    kicker: "Trust",
    title: "Reliability",
    tone: "dark" as const,
    shell: "bg-[#1C3830]",
  },
  {
    kicker: "Commercial",
    title: "Escrow & offers",
    tone: "dark" as const,
    shell: "bg-[#2D1A0E]",
  },
  {
    kicker: "System",
    title: "One workspace",
    tone: "light" as const,
    shell: "bg-canvas border border-[rgba(0,0,0,0.1)]",
  },
];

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
];

const stats = [
  { value: "4+", label: "Signals in every match score" },
  { value: "2.5%", label: "Platform fee on release (planned)" },
  { value: "24hr", label: "— average time from post to payout" },
  { value: "100%", label: "FTC-friendly disclosure prompts" },
];

const network = [
  { name: "Alex M.", initials: "AM", role: "Growth · SaaS", score: "9.2" },
  { name: "Jordan K.", initials: "JK", role: "Lifestyle · Commerce", score: "9.6" },
  { name: "S.L.", initials: "SL", role: "Beauty · Commerce", score: "9.4" },
];

const faq = [
  {
    q: "What do I get access to?",
    a: "Brand and creator workspaces with matching, offers, messaging, and (where enabled) payouts through Stripe Connect — scoped to what we ship in each phase.",
  },
  {
    q: "How is this different from a creator database?",
    a: "We weight audience–buyer fit and post-campaign reliability — not raw follower counts or scraped bios alone.",
  },
  {
    q: "Who is this for?",
    a: "Founding teams who want repeatable creator partnerships without an agency retainer or hundreds of hours of manual outreach.",
  },
];

/** Section titles: 28px mobile → scale up on larger breakpoints */
const h2Section =
  "font-display text-[28px] font-bold tracking-tight text-ink md:text-3xl lg:text-4xl";

export default function HomePage() {
  return (
    <div className="relative">
      <Navbar />

      <section id="top" className="bg-canvas section-y">
        <div className="section-content">
          <HeroSection />
        </div>
      </section>

      <section className="relative bg-canvas section-y">
        <div className="section-content">
          <HeroJournal />
        </div>
      </section>

      <section id="work" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-label">
                PLATFORM
              </p>
              <h2 className={`mt-2 ${h2Section}`}>Everything in one place</h2>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-muted md:text-right">
              Everything that matters — match, trust, money, and control — in one bento.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {bentoTiles.map((tile) => (
              <div
                key={tile.title}
                className={`relative flex min-h-[280px] flex-col items-start justify-end overflow-hidden rounded-[20px] p-8 shadow-bento sm:p-10 ${tile.shell}`}
              >
                <div className="relative z-10 w-full max-w-sm">
                  {tile.tone === "dark" ? (
                    <div className="inline-block rounded-2xl bg-white/[0.12] px-5 py-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-white">
                        {tile.kicker}
                      </p>
                      <p className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                        {tile.title}
                      </p>
                    </div>
                  ) : (
                    <div className="inline-block rounded-2xl px-5 py-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.05em] text-ink">
                        {tile.kicker}
                      </p>
                      <p className="mt-2 font-display text-xl font-bold text-ink sm:text-2xl">
                        {tile.title}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ReliabilityShowcase />

      <section id="hook" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="rounded-[2.5rem] border border-line bg-white px-6 py-12 text-center shadow-card sm:rounded-[3rem] sm:px-12 sm:py-14">
            <p className="mx-auto max-w-[640px] font-display text-[18px] font-medium leading-snug text-ink md:text-[20px]">
              Discovery, outreach, and proof — in one system. No spreadsheet theater.
            </p>
          </div>
        </div>
      </section>

      <section id="pipeline" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="mb-10 md:flex md:items-end md:justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-label">
                FLOW
              </p>
              <h2 className={`mt-3 ${h2Section}`}>From search to paid — in five steps.</h2>
            </div>
            <p className="mt-4 max-w-md text-sm text-muted md:mt-0 md:text-right">
              Five steps. One surface. Same incentives for brands and creators.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-2 md:grid-cols-3 lg:grid-cols-5">
            {pipeline.map((p) => (
              <article
                key={p.title}
                className="flex flex-col rounded-[0_12px_12px_0] border-l-2 border-l-accent bg-white py-5 pl-[18px] pr-5 shadow-soft"
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-accent">
                  {p.step}
                </span>
                <h3 className="mt-3 text-base font-semibold text-ink">{p.title}</h3>
                <p className="mt-3 flex-1 text-[13px] leading-[1.6] text-muted">{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="rounded-[2.5rem] border border-line bg-surface px-6 py-12 shadow-card sm:rounded-[3rem] sm:px-10 sm:py-14">
            <h2 className="font-display text-[28px] font-bold leading-tight text-ink md:text-3xl">
              Built for buyers, not bulk lists
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
              We optimize for who actually buys — and who shows up when it counts.
            </p>
            <div className="mt-10 grid gap-5 lg:grid-cols-3">
              <div className="rounded-2xl border border-line bg-canvas p-6">
                <p className="flex items-center gap-2 text-[11px] font-semibold text-ink">
                  <span
                    className="inline-block h-2 w-2 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  This platform
                </p>
                <ul className="mt-4 space-y-2.5 text-[14px] text-muted">
                  <li>Audience–buyer fit + reliability</li>
                  <li>Offers, chat, escrow-shaped flows</li>
                  <li>Founder-speed</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-label">
                  Agencies
                </p>
                <ul className="mt-4 space-y-2.5 text-[14px] text-muted">
                  <li>Retainers before results</li>
                  <li>Opaque picks</li>
                  <li>Slow cycles</li>
                </ul>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-label">
                  DIY inboxes
                </p>
                <ul className="mt-4 space-y-2.5 text-[14px] text-muted">
                  <li>Infinite scroll</li>
                  <li>No shared score</li>
                  <li>One-off DMs</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="proof" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="grid grid-cols-2 gap-0 rounded-[2.5rem] border border-line bg-surface px-4 py-10 shadow-card sm:rounded-[3rem] sm:px-8 lg:grid-cols-4 lg:px-10 lg:py-12">
            {stats.map((s, i) => (
              <div
                key={s.label}
                className={`border-[rgba(0,0,0,0.06)] px-2 py-3 text-center sm:px-4 lg:py-2 ${
                  i >= 1 ? "lg:border-l" : ""
                } ${i === 1 ? "max-lg:border-l" : ""} ${i === 2 ? "max-lg:border-t" : ""} ${
                  i === 3 ? "max-lg:border-l max-lg:border-t" : ""
                }`}
              >
                <p className="font-display text-[48px] font-bold leading-none text-ink">{s.value}</p>
                <p className="mt-3 text-[13px] leading-snug text-muted">{s.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-label">
                Network
              </p>
              <h2 className="mt-3 font-display text-[28px] font-bold leading-tight text-ink lg:text-[36px]">
                Proof compounds
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Reliability scores reward creators who deliver — so brands invest in partners who earn
                trust.
              </p>
            </div>
            <div className="grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-3">
              {network.map((p) => (
                <div
                  key={p.name}
                  className="flex min-w-[200px] items-center gap-3 rounded-2xl border border-line bg-surface p-4 shadow-soft"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E8E5DF] text-[11px] font-bold text-muted">
                    {p.initials}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-ink">{p.name}</p>
                    <p className="truncate text-xs text-muted">{p.role}</p>
                    <p className="mt-0.5 text-base font-semibold text-accent">{p.score} reliability</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <h2 className={h2Section}>FAQ</h2>
          <FaqAccordion items={faq} />
        </div>
      </section>

      <section id="get-started" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="overflow-hidden rounded-[2.5rem] border border-line bg-surface shadow-lift sm:rounded-[3rem]">
            <div className="grid gap-10 px-6 py-12 sm:gap-12 sm:px-10 sm:py-14 lg:grid-cols-2 lg:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-label">
                  Contact
                </p>
                <h2 className={`mt-4 ${h2Section}`}>Request early access.</h2>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  Tell us your email — we’ll route you to the right onboarding.
                </p>
              </div>
              <div className="rounded-[2rem] border border-line bg-surface/95 p-6 shadow-soft backdrop-blur-sm sm:p-8">
                <CtaEmailForm variant="premium" />
                <p className="mt-6 text-center text-[13px] text-muted lg:text-left">
                  Already registered?{" "}
                  <Link href="/auth/login" className="font-medium text-ink no-underline hover:text-ink">
                    Log in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="rounded-[2.5rem] border border-line bg-surface px-6 py-12 shadow-soft sm:rounded-[3rem] sm:px-10 sm:py-14">
            <a
              href="mailto:hello@creatorsite.com"
              className="font-display text-[28px] font-semibold tracking-tight text-ink transition hover:text-accent"
            >
              hello@creatorsite.com
            </a>
            <div className="mt-10 flex flex-col gap-8 border-t border-line pt-10 sm:flex-row sm:items-start sm:justify-between">
              <p className="text-[12px] text-label">
                © {new Date().getFullYear()} Creatorsite. All rights reserved.
              </p>
              <div className="flex flex-wrap gap-x-8 gap-y-2 text-[14px] text-muted">
                <Link href="/#work" className="no-underline transition hover:text-ink">
                  Platform
                </Link>
                <Link href="/#journal" className="no-underline transition hover:text-ink">
                  Journal
                </Link>
                <Link href="/#pipeline" className="no-underline transition hover:text-ink">
                  Flow
                </Link>
                <Link href="/auth/login" className="no-underline transition hover:text-ink">
                  Log in
                </Link>
                <Link href="/auth/signup" className="no-underline transition hover:text-ink">
                  Sign up
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
