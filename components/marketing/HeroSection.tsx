"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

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

function MatchScoreMockup({ animateIn }: { animateIn: boolean }) {
  return (
    <div
      className={`hero-enter hero-enter-card relative max-w-[380px] rounded-[20px] bg-white p-7 ${
        animateIn ? "animate-in" : ""
      }`}
      style={{ boxShadow: "var(--shadow-float)" }}
    >
      <div className="flex items-start gap-4">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#f0ede8] text-[14px] font-semibold text-[#111]"
          aria-hidden
        >
          MC
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-sans text-base font-semibold text-[#111]">Maya Chen</p>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#f3f3f1] px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wide text-[#444]">
              SaaS · B2B
            </span>
            <span className="inline-flex items-center gap-1 text-[13px] text-[#666]">
              <InstagramIcon className="text-[#666]" />
              <span className="tabular-nums">128K</span>
              <span className="text-[#9a9a9a]">followers</span>
            </span>
          </div>
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-[#666]">Audience match</span>
          <span className="font-medium tabular-nums text-[#c84b1f]">94%</span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-[#f0f0ed]">
          <div
            className="h-1 rounded-full bg-[#c84b1f] transition-[width] duration-[1200ms] ease-out"
            style={{ width: animateIn ? "94%" : "0%" }}
          />
        </div>
      </div>

      <div className="mt-6">
        <div className="mb-2 flex items-center justify-between gap-3 text-sm">
          <span className="text-[#666]">Reliability</span>
          <span className="font-medium tabular-nums text-[#111]">9.2 / 10</span>
        </div>
        <div className="flex gap-1" role="presentation" aria-hidden>
          {Array.from({ length: 10 }).map((_, i) => (
            <div
              key={i}
              className={`h-2 w-2 shrink-0 rounded-full ${i < 9 ? "bg-[#c84b1f]" : "bg-[#e0e0e0]"}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const [animateIn, setAnimateIn] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => setAnimateIn(true), 80);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <div className="grid min-h-[780px] grid-cols-1 items-center gap-12 lg:min-h-[max(780px,calc(100vh-var(--navbar-height)))] lg:grid-cols-2 lg:gap-16">
      <div className="order-1">
        <span
          className={`hero-label hero-enter hero-enter-label mb-5 block text-[11px] font-medium uppercase tracking-[0.12em] text-[#888] ${
            animateIn ? "animate-in" : ""
          }`}
        >
          Influencer intelligence platform
        </span>
        <h1
          className={`hero-enter hero-enter-headline mb-6 max-w-[20ch] font-display text-[var(--text-hero)] font-bold leading-[1.05] tracking-[-0.03em] text-[#111] sm:max-w-none ${
            animateIn ? "animate-in" : ""
          }`}
        >
          Find creators whose audience is your customer.
        </h1>
        <p
          className={`hero-enter hero-enter-sub mb-10 max-w-[420px] text-[17px] leading-[1.65] text-[#666] ${
            animateIn ? "animate-in" : ""
          }`}
        >
          Audience-buyer matching, verified reliability scores, and built-in escrow — in one
          workspace.
        </p>
        <div
          className={`hero-enter hero-enter-cta flex flex-col gap-3 sm:flex-row sm:items-center ${
            animateIn ? "animate-in" : ""
          }`}
        >
          <Link
            href="/auth/signup"
            className="btn inline-flex items-center justify-center rounded-full border-none bg-[#c84b1f] px-7 py-3.5 text-[14px] font-medium text-white transition-all duration-[250ms] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(200,75,31,0.35)]"
          >
            Apply as brand
          </Link>
          <Link
            href="/auth/signup"
            className="btn inline-flex items-center justify-center rounded-full border-[1.5px] border-[#ddd] bg-transparent px-7 py-3.5 text-[14px] font-medium text-[#333] transition-colors duration-200 sm:ml-3 hover:border-[#999] hover:text-[#111]"
          >
            Join as creator
          </Link>
        </div>
      </div>

      <div className="relative order-2 flex min-h-[320px] justify-center lg:min-h-0 lg:justify-end">
        <span
          className="hero-float-badge hero-float-badge-delayed absolute left-0 top-6 z-20 rounded-full bg-[#111] px-3.5 py-2 text-[12px] font-medium text-white sm:left-2"
          aria-hidden
        >
          @maya.chen
        </span>
        <span
          className="hero-float-badge hero-float-badge-delayed-2 absolute bottom-8 right-0 z-20 rounded-full bg-[#111] px-3.5 py-2 text-[12px] font-medium text-white sm:bottom-6 sm:right-2"
          aria-hidden
        >
          94% Match ✓
        </span>
        <div className="hero-float relative z-10 w-full max-w-[380px]">
          <MatchScoreMockup animateIn={animateIn} />
        </div>
      </div>
    </div>
  );
}
