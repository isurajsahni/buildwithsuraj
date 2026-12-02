/** The SVG box the name is drawn in. */
export const WORDMARK_VIEWBOX = { width: 1000, height: 228 };

/** The name as SVG text, stretched to the exact width of the box. */
export function WordmarkText({ fill }: { fill?: string }) {
  return (
    <text
      x="0"
      y="221"
      textLength={WORDMARK_VIEWBOX.width}
      lengthAdjust="spacingAndGlyphs"
      fontSize="300"
      fontWeight="800"
      fill={fill}
      style={{ fontFamily: "var(--font-v2-display)", letterSpacing: "-0.04em" }}
    >
      SURAJ
    </text>
  );
}

/** The name set edge to edge. */
export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${WORDMARK_VIEWBOX.width} ${WORDMARK_VIEWBOX.height}`} className={`block w-full ${className}`} aria-hidden>
      <WordmarkText fill="var(--v2-accent)" />
    </svg>
  );
}
