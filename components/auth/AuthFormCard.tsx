import type { ReactNode } from "react";

export function AuthFormCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-[2.5rem] border border-line bg-canvas p-1.5 shadow-lift sm:p-2 ${className}`}
    >
      <div className="rounded-[2rem] border border-line bg-surface px-6 py-8 sm:px-9 sm:py-10">
        {children}
      </div>
    </div>
  );
}
