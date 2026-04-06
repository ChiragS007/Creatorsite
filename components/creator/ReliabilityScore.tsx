export function ReliabilityScore({ value }: { value: number }) {
  return (
    <span className="rounded-[100px] border border-accent/25 bg-accent/10 px-3 py-1 text-[11px] font-semibold text-accent">
      Reliability {value.toFixed(1)}/10
    </span>
  );
}
