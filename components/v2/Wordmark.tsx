/** The name set edge to edge: SVG text stretched to the exact width of its box. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1000 228" className={`block w-full ${className}`} aria-hidden>
      <text
        x="0"
        y="221"
        textLength="1000"
        lengthAdjust="spacingAndGlyphs"
        fontSize="300"
        fontWeight="800"
        fill="var(--v2-accent)"
        style={{ fontFamily: "var(--font-v2-display)", letterSpacing: "-0.04em" }}
      >
        SURAJ
      </text>
    </svg>
  );
}
