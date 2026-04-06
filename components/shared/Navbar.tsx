import Link from "next/link";

const navLinks = [
  { href: "/#work", label: "Platform" },
  { href: "/#journal", label: "Journal" },
  { href: "/#pipeline", label: "Flow" },
  { href: "/#reliability", label: "Trust" },
];

export function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-black/[0.06] bg-[rgba(242,240,235,0.92)] backdrop-blur-[12px]"
      role="banner"
    >
      <div className="relative mx-auto flex h-14 w-full max-w-section items-center justify-between px-10">
        <Link href="/" className="shrink-0 text-[15px] font-semibold text-ink">
          Creatorsite
        </Link>

        <nav
          className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-8 md:flex"
          aria-label="Primary"
        >
          {navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[14px] text-muted no-underline transition-colors hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4">
          <Link
            href="/auth/login"
            className="hidden text-[14px] text-muted no-underline transition-colors hover:text-ink md:inline"
          >
            Log in
          </Link>
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center rounded-md bg-ink px-4 py-2 text-[13px] font-medium text-white no-underline transition-opacity hover:opacity-90"
          >
            Join
          </Link>
        </div>
      </div>
    </header>
  );
}
