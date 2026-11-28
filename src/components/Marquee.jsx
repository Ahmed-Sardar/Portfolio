/**
 * Marquee – seamless horizontal scrolling text strip.
 * Uses CSS animation so it's zero-JS and GPU-composited.
 *
 * Props:
 *   items     string[]   – text items to repeat
 *   speed     "normal" | "slow"
 *   separator string     – placed between items (default "·")
 *   className string     – extra classes on the outer wrapper
 *   accentClass string   – class applied to every other item for accent colour
 */
export default function Marquee({
  items,
  speed = "normal",
  separator = "·",
  className = "",
  accentClass = "text-sky",
}) {
  const dur = speed === "slow" ? "40s" : "28s";
  // Duplicate so the seam is invisible during the loop
  const doubled = [...items, ...items];

  return (
    <div
      className={`marquee-wrap select-none overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <div
        className="marquee-track"
        style={{ "--marquee-dur": dur }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className={`mx-6 flex items-center gap-6 whitespace-nowrap text-sm font-bold uppercase tracking-[0.22em] ${
              i % 2 === 0 ? "text-inksub" : accentClass
            }`}
          >
            {item}
            <span className={`text-xs ${accentClass}/40`}>{separator}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
