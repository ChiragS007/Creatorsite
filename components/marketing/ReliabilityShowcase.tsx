"use client";

import { useEffect, useRef, useState } from "react";

const C = 2 * Math.PI * 50;
/** 9.2 / 10 of the ring filled */
const DASH_OFFSET_FILLED = C * (1 - 9.2 / 10);

export function ReliabilityShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const [sectionVisible, setSectionVisible] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSectionVisible(true);
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="reliability"
      className="relative z-10 bg-canvas section-y"
    >
      <div className="section-content">
        <div
          data-animate
          data-delay="0"
          className="mx-auto max-w-[900px] text-center"
        >
          <h2 className="mb-3 font-sans text-[clamp(36px,5vw,64px)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#111]">
            Reliability is luxury.
          </h2>
          <p className="mb-16 text-base leading-[1.65] text-[#888]">
            No more ghosting. No more missed deadlines.
          </p>
        </div>

        <div className="mx-auto grid max-w-[900px] grid-cols-1 gap-5 md:grid-cols-[1fr_1.2fr]">
          {/* Left — Creator Score */}
          <div
            data-animate="from-left"
            data-delay="0"
            className="reliability-card-left rounded-[24px] bg-white p-12 text-center shadow-card"
          >
            <div className="flex justify-center">
              <svg
                viewBox="0 0 120 120"
                width="160"
                height="160"
                className="shrink-0"
                aria-hidden
              >
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#f0f0f0"
                  strokeWidth="8"
                />
                <circle
                  cx="60"
                  cy="60"
                  r="50"
                  fill="none"
                  stroke="#c84b1f"
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={C}
                  strokeDashoffset={sectionVisible ? DASH_OFFSET_FILLED : C}
                  transform="rotate(-90 60 60)"
                  style={{
                    transition:
                      "stroke-dashoffset 1.5s cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                />
                <text
                  x="60"
                  y="55"
                  textAnchor="middle"
                  fill="#111"
                  fontSize="28"
                  fontWeight="800"
                  fontFamily="system-ui, sans-serif"
                >
                  9.2
                </text>
                <text
                  x="60"
                  y="72"
                  textAnchor="middle"
                  fontSize="10"
                  fill="#999"
                  fontFamily="system-ui, sans-serif"
                >
                  /10
                </text>
              </svg>
            </div>
            <h3 className="mt-5 text-base font-semibold text-[#111]">Creator Score</h3>
            <p className="mx-auto mt-2 max-w-[200px] text-[13px] leading-relaxed text-[#888]">
              Calculated from delivery speed, communication, and content quality.
            </p>
          </div>

          {/* Right — Profile */}
          <div
            data-animate="from-right"
            data-delay="0.1"
            className="reliability-card-right rounded-[24px] bg-white p-9 shadow-card"
          >
            <div className="flex items-start gap-4">
              <div className="relative shrink-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#e8e4de] text-[15px] font-semibold text-[#111]">
                  JV
                </div>
                <span
                  className="absolute bottom-0.5 right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-[#22c55e]"
                  aria-hidden
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-lg font-semibold text-[#111]">Julian V.</p>
                <p className="mt-0.5 text-[13px] text-[#888]">
                  Design &amp; lifestyle curator
                </p>
              </div>
              <span className="ml-auto shrink-0 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#15803d]">
                Verified
              </span>
            </div>

            <div className="mt-10 grid grid-cols-3 gap-4 border-t border-[#e8e8e6] pt-8">
              <div>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.1em] text-[#999]">
                  On-time
                </p>
                <p className="text-[22px] font-bold text-[#111]">100%</p>
              </div>
              <div>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.1em] text-[#999]">
                  Response
                </p>
                <p className="text-[22px] font-bold text-[#111]">&lt; 2hrs</p>
              </div>
              <div>
                <p className="mb-1.5 text-[10px] uppercase tracking-[0.1em] text-[#999]">
                  Campaigns
                </p>
                <p className="text-[22px] font-bold text-[#111]">
                  48{" "}
                  <span className="text-sm font-normal text-[#999]">active</span>
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          data-animate
          data-delay="0.2"
          className="mx-auto mt-5 max-w-[900px] rounded-[20px] bg-[#f8f8f6] px-10 py-10 text-center"
        >
          <p className="text-lg font-medium leading-[1.65] text-[#333]">
            Discovery, outreach, and proof — in one system. No spreadsheet theater.
          </p>
        </div>
      </div>
    </section>
  );
}
