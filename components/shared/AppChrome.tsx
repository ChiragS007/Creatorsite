"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SignOutButton } from "@/components/shared/SignOutButton";

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const roleLabel = pathname.startsWith("/brand")
    ? "Brand"
    : pathname.startsWith("/creator")
      ? "Creator"
      : "";

  return (
    <div className="relative z-[1] min-h-screen">
      <header className="sticky top-0 z-30 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-site items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-[min(5vw,5rem)]">
          <Link
            href="/"
            className="font-heading text-lg font-bold tracking-tight text-ink sm:text-xl"
          >
            [Name Placeholder]
          </Link>
          <div className="flex items-center gap-2 sm:gap-4">
            {roleLabel ? (
              <span className="hidden rounded-full border border-line bg-canvas px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted sm:inline">
                {roleLabel}
              </span>
            ) : null}
            <Link
              href="/"
              className="text-sm font-semibold text-muted transition hover:text-ink"
            >
              Site
            </Link>
            <SignOutButton />
          </div>
        </div>
      </header>

      <div className="relative mx-auto w-full max-w-site px-4 py-10 sm:px-6 sm:py-12 lg:px-10 xl:px-14 2xl:px-[min(5vw,5rem)]">
        {children}
      </div>
    </div>
  );
}
