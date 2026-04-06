import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[1.75rem] border border-line bg-surface p-6 shadow-soft sm:rounded-2xl sm:p-8 ${className}`}
    >
      {children}
    </div>
  );
}
