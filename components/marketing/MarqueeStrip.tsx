export function MarqueeStrip() {
  const segment = (
    <>
      <span>AUDIENCE INTELLIGENCE</span>
      <span className="dot">◆</span>
      <span>CREATOR RELIABILITY</span>
      <span className="dot">◆</span>
      <span>ESCROW PAYMENTS</span>
      <span className="dot">◆</span>
      <span>VERIFIED SCORES</span>
      <span className="dot">◆</span>
      <span>BRAND MATCHING</span>
      <span className="dot">◆</span>
    </>
  );

  return (
    <div className="marquee-strip">
      <div className="marquee-track" aria-hidden>
        {segment}
        {segment}
      </div>
    </div>
  );
}
