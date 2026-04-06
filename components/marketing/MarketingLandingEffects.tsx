"use client";

import { useEffect } from "react";

function parseDelay(el: HTMLElement) {
  const raw = el.dataset.delay;
  if (raw === undefined || raw === "") return 0;
  const n = parseFloat(raw);
  return Number.isFinite(n) ? n : 0;
}

export function MarketingLandingEffects() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-animate]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = parseDelay(el);
          window.setTimeout(() => {
            el.classList.add("is-visible");
          }, delay * 1000);
          observer.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const btn = target.closest("button, .btn");
      if (!btn || !(btn instanceof HTMLElement)) return;
      const ripple = document.createElement("span");
      const rect = btn.getBoundingClientRect();
      ripple.style.cssText = `
        position:absolute;border-radius:50%;pointer-events:none;
        width:100px;height:100px;
        left:${e.clientX - rect.left - 50}px;
        top:${e.clientY - rect.top - 50}px;
        background:rgba(255,255,255,0.3);
        transform:scale(0);animation:ripple 0.5s ease-out forwards;
      `;
      btn.appendChild(ripple);
      window.setTimeout(() => ripple.remove(), 500);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest("a[href]");
      if (!a || !(a instanceof HTMLAnchorElement)) return;
      const href = a.getAttribute("href");
      if (!href) return;

      let id: string | null = null;
      if (href.startsWith("#") && href.length > 1) {
        id = href.slice(1);
      } else if (href.startsWith("/#") && href.length > 2 && window.location.pathname === "/") {
        id = href.slice(2);
      }
      if (!id) return;

      const el = document.getElementById(id);
      if (!el) return;

      e.preventDefault();
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.replaceState(null, "", `#${id}`);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
