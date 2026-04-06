export function MatchScore({ value }: { value: number }) {
  return (
    <span className="rounded-[100px] bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
      Match {value}%
    </span>
  );
}
