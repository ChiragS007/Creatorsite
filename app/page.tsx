import Link from "next/link";
import { CtaEmailForm } from "@/components/marketing/CtaEmailForm";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { HeroJournal } from "@/components/marketing/HeroJournal";
import { HeroSection } from "@/components/marketing/HeroSection";
import { FlowCompareStats } from "@/components/marketing/FlowCompareStats";
import { MarqueeStrip } from "@/components/marketing/MarqueeStrip";
import { MarketingLandingEffects } from "@/components/marketing/MarketingLandingEffects";
import { PlatformBento } from "@/components/marketing/PlatformBento";
import { ReliabilityShowcase } from "@/components/marketing/ReliabilityShowcase";
import { Navbar } from "@/components/shared/Navbar";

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

export default function HomePage() {
  return (
    <div className="relative pt-[var(--navbar-height)]">
      <MarketingLandingEffects />
      <Navbar />

      <section
        id="top"
        className="flex min-h-[calc(100vh-var(--navbar-height))] flex-col justify-center bg-canvas py-16"
      >
        <div className="section-content">
          <HeroSection />
        </div>
      </section>

      <MarqueeStrip />

      <section className="relative bg-canvas section-y">
        <div className="section-content">
          <HeroJournal />
        </div>
      </section>

      <section id="work" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <PlatformBento />
        </div>
      </section>

      <ReliabilityShowcase />

      <FlowCompareStats />

      <section id="proof" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
            <div data-animate data-delay="0" className="max-w-[400px]">
              <p className="text-[11px] uppercase tracking-[0.12em] text-[#888]">Network</p>
              <h2 className="mt-3 font-sans text-[clamp(28px,4vw,44px)] font-bold leading-[1.15] tracking-[-0.028em] text-[#111]">
                Proof compounds.
              </h2>
              <p className="mt-4 text-sm text-muted sm:text-base">
                Reliability scores reward creators who deliver — so brands invest in partners who earn
                trust.
              </p>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {network.map((p, i) => (
                <div
                  key={p.name}
                  data-animate
                  data-delay={String(0.1 + i * 0.1)}
                  className={`flex items-center gap-3.5 rounded-2xl border-[1.5px] border-[#eeeeec] bg-white px-6 py-5 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-[#e0e0dd] hover:shadow-card-hover ${
                    i === 2 ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0ede8] text-[13px] font-semibold text-[#111]">
                    {p.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[15px] font-semibold text-[#111]">{p.name}</p>
                    <p className="truncate text-[12px] text-[#888]">{p.role}</p>
                  </div>
                  <p className="ml-auto shrink-0 text-[14px] font-bold text-accent">{p.score}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="relative z-10 bg-canvas section-y">
        <div className="section-content">
          <h2
            data-animate
            data-delay="0"
            className="mb-8 font-sans text-[clamp(32px,4vw,52px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#111]"
          >
            FAQ
          </h2>
          <div data-animate="fade" data-delay="0.1">
            <FaqAccordion items={faq} />
          </div>
        </div>
      </section>

      <section id="get-started" className="relative z-10 bg-canvas py-16">
        <div className="section-content">
          <div className="cta-closing mb-6 rounded-[24px] bg-[#0f0f0f] px-6 py-12 sm:px-10 sm:py-16 md:px-12 md:py-20 lg:px-16 lg:py-24 xl:px-[80px] xl:py-[80px]">
            <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-16">
              <div data-animate data-delay="0">
                <p className="mb-3 text-[11px] uppercase tracking-[0.12em] text-white/40">
                  Contact
                </p>
                <h2 className="font-sans text-[clamp(28px,4vw,48px)] font-bold leading-[1.1] tracking-[-0.028em] text-white">
                  Request early access.
                </h2>
                <p className="mt-3 max-w-md text-[15px] leading-[1.65] text-white/50">
                  Tell us your email — we’ll route you to the right onboarding.
                </p>
              </div>
              <div data-animate data-delay="0.1" className="rounded-2xl border border-white/10 bg-white/[0.05] p-8">
                <CtaEmailForm variant="closing" />
                <p className="mt-3 text-center text-[13px] text-white/40">
                  Already registered?{" "}
                  <Link
                    href="/auth/login"
                    className="cursor-pointer text-white/70 underline decoration-white/40 underline-offset-2 transition hover:text-white"
                  >
                    Log in
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="relative z-10 bg-canvas pb-24 pt-[120px]">
        <div className="section-content">
          <div data-animate data-delay="0" className="rounded-[20px] bg-white p-12">
            <a
              href="mailto:hello@creatorsite.com"
              className="block font-sans text-[clamp(24px,3vw,40px)] font-bold tracking-[-0.025em] text-[#111] no-underline transition-colors duration-200 hover:text-accent"
            >
              hello@creatorsite.com
            </a>
            <div className="mt-8 flex flex-col gap-6 border-t border-[#f0f0ee] pt-6 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[13px] text-[#999]">
                © {new Date().getFullYear()} All rights reserved.
              </p>
              <nav className="flex flex-wrap gap-x-6 gap-y-2 text-[13px] text-[#888] sm:gap-x-6">
                <Link href="/#work" className="no-underline transition-colors hover:text-[#111]">
                  Platform
                </Link>
                <Link href="/#journal" className="no-underline transition-colors hover:text-[#111]">
                  Journal
                </Link>
                <Link href="/#pipeline" className="no-underline transition-colors hover:text-[#111]">
                  Flow
                </Link>
                <Link href="/auth/login" className="no-underline transition-colors hover:text-[#111]">
                  Log in
                </Link>
                <Link href="/auth/signup" className="no-underline transition-colors hover:text-[#111]">
                  Sign up
                </Link>
              </nav>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
