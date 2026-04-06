export function AuthFormSkeleton() {
  return (
    <div className="w-full animate-pulse rounded-[2.5rem] border border-line bg-canvas p-1.5 sm:p-2">
      <div className="rounded-[2rem] border border-line bg-surface px-6 py-8 sm:px-9 sm:py-10">
        <div className="mx-auto mb-6 h-7 max-w-[12rem] rounded-lg bg-canvas" />
        <div className="mb-8 h-4 max-w-full rounded bg-canvas" />
        <div className="mb-4 h-11 rounded-xl bg-canvas" />
        <div className="mb-6 h-11 rounded-xl bg-canvas" />
        <div className="h-12 rounded-md bg-canvas" />
      </div>
    </div>
  );
}
