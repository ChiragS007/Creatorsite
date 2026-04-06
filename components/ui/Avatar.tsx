export function Avatar({
  src,
  alt,
  size = 40,
  className = "",
}: {
  src?: string | null;
  alt: string;
  size?: number;
  className?: string;
}) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={size}
        height={size}
        className={`rounded-full object-cover ${className}`}
      />
    );
  }
  return (
    <div
      className={`flex items-center justify-center rounded-full bg-accent/10 text-[11px] font-semibold text-accent ${className}`}
      style={{ width: size, height: size }}
      aria-hidden
    >
      {alt.slice(0, 1).toUpperCase()}
    </div>
  );
}
