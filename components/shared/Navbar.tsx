"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/#work", label: "Platform" },
  { href: "/#journal", label: "Journal" },
  { href: "/#pipeline", label: "Flow" },
  { href: "/#reliability", label: "Trust" },
];

const navLinkClass =
  "relative inline-block text-[14px] font-[450] tracking-[0.01em] text-[#444] no-underline transition-colors duration-200 after:pointer-events-none after:absolute after:bottom-[-2px] after:left-0 after:h-px after:w-0 after:bg-[#111] after:transition-[width] after:duration-[250ms] after:ease-out after:content-[''] hover:text-[#111] hover:after:w-full";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="site-navbar"
      role="banner"
      className={`fixed left-0 right-0 top-0 z-[100] w-full py-5 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        scrolled
          ? "border-b border-black/[0.06] bg-[rgba(248,248,246,0.85)] backdrop-blur-[16px] [-webkit-backdrop-filter:blur(16px)]"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="relative mx-auto flex w-full max-w-[1200px] items-center justify-between px-6 sm:px-12">
        <Link
          href="/"
          className="group flex shrink-0 items-center gap-2.5 text-[#111] no-underline"
        >
          <span
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#111]"
            aria-hidden
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path
                d="M4 12L12 4L20 12M12 20V8"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="text-[15px] font-bold tracking-[-0.02em]">[platform]</span>
        </Link>

        <nav
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((item) => (
            <Link key={item.href} href={item.href} className={navLinkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-4 sm:gap-5">
          <Link
            href="/auth/login"
            className="hidden text-[14px] text-[#666] no-underline transition-colors duration-200 hover:text-[#111] md:inline"
          >
            Log in
          </Link>
          <Link
            href="/auth/signup"
            className="btn inline-flex cursor-pointer items-center justify-center rounded-full border-none bg-[#111111] px-5 py-2 text-[13px] font-medium text-white no-underline transition-[background,transform] duration-200 hover:scale-[1.02] hover:bg-[#333333]"
          >
            Join
          </Link>
        </div>
      </div>
    </header>
  );
}
