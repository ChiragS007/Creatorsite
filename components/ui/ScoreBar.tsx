export function ScoreBar({
  label,
  value,
  className = "",
}: {
  label: string;
  value: number;
  className?: string;
}) {
  const pct = Math.min(100, Math.max(0, value));
  return (
    <div className={className}>
      <div className="mb-1 flex items-center justify-between text-[11px] font-semibold text-muted">
        <span>{label}</span>
        <span className="text-ink">{pct}%</span>
      </div>
      <div className="h-1.5 w-full overflow-hidden rounded-[100px] bg-canvas">
        <div
          className="h-full rounded-[100px] bg-accent"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
