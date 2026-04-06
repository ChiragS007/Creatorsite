"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function AuthShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";
  const isLogin = pathname.includes("/login");
  const isSignup = pathname.includes("/signup");

  return (
    <div className="relative flex min-h-screen flex-col">
      <header className="relative z-20 border-b border-line bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-site items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10 xl:px-14 2xl:px-[min(5vw,5rem)]">
          <Link
            href="/"
            className="font-heading text-lg font-bold tracking-tight text-ink sm:text-xl"
          >
            [Name Placeholder]
          </Link>
          <nav className="flex items-center gap-4 text-sm font-semibold">
            {isLogin && (
              <Link
                href="/auth/signup"
                className="text-muted transition hover:text-accent"
              >
                Create account
              </Link>
            )}
            {isSignup && (
              <Link
                href="/auth/login"
                className="text-muted transition hover:text-accent"
              >
                Log in
              </Link>
            )}
            {!isLogin && !isSignup && (
              <Link href="/" className="text-muted transition hover:text-accent">
                Back to home
              </Link>
            )}
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto flex w-full max-w-site flex-1 flex-col px-4 py-10 sm:px-6 sm:py-14 lg:px-10 xl:px-14 2xl:px-[min(5vw,5rem)]">
        {children}
      </main>

      <footer className="relative z-10 mt-auto border-t border-line bg-surface/90 px-4 py-6 text-center text-xs text-muted backdrop-blur-sm sm:px-6 lg:px-10 xl:px-14 2xl:px-[min(5vw,5rem)]">
        Audience fit and creator reliability — one workspace for brands and
        creators.
      </footer>
    </div>
  );
}
