import Reveal from "../components/Reveal.jsx";
import { skillGroups } from "../data/resume.js";

/* Per-accent dark glass tokens — unchanged */
const accents = {
  sky: {
    chip:   "bg-sky/10 border border-sky/20 text-sky",
    glow:   "rgba(56,189,248,0.18)",
    dot:    "bg-sky shadow-glow-sky",
    header: "text-sky",
    card:   "border-sky/10 hover:border-sky/30 hover:shadow-glow-sky",
  },
  mint: {
    chip:   "bg-mint/10 border border-mint/20 text-mint",
    glow:   "rgba(94,234,212,0.18)",
    dot:    "bg-mint shadow-glow-mint",
    header: "text-mint",
    card:   "border-mint/10 hover:border-mint/30 hover:shadow-glow-mint",
  },
  lav: {
    chip:   "bg-lav/10 border border-lav/20 text-lav",
    glow:   "rgba(167,139,250,0.18)",
    dot:    "bg-lav shadow-glow-lav",
    header: "text-lav",
    card:   "border-lav/10 hover:border-lav/30 hover:shadow-glow-lav",
  },
  peach: {
    chip:   "bg-peach/10 border border-peach/20 text-peach",
    glow:   "rgba(253,186,154,0.18)",
    dot:    "bg-peach",
    header: "text-peach",
    card:   "border-peach/10 hover:border-peach/30",
  },
};

/*
  SCROLLING TRACK — LEFT TO RIGHT (→)
  ─────────────────────────────────────
  The track holds 8 cards: [original 4] + [duplicate 4].
  Total track width = 200% (two identical halves).

  Animation: translateX(0) → translateX(50%)
    • At t=0  the first duplicate set is at 0% (left edge of viewport)
    • At t=end it has moved to +50% (right edge, off screen right)
    • CSS resets to 0% — seamless because both halves are identical.

  Direction: cards travel → (rightward). New cards enter from the right
  because as the leading card exits right, the duplicate behind it
  (which starts just off the left of the viewport) enters from the right
  side of the loop position.

  To make cards enter from the RIGHT as requested:
    We reverse the starting position so the track begins offset to the
    left by 50%, then animates to 0%.  This way the visible window always
    sees cards arriving from the right and departing to the right.

  Correct keyframe for RIGHT-entry, RIGHT-exit, LEFT-TO-RIGHT travel:
    translateX(-50%) → translateX(0)   ← track moves right
    The CARDS therefore move left-to-right across the viewport.
*/

function SkillCard({ group }) {
  const a = accents[group.accent];
  return (
    <div
      /* fixed width so the track can be measured accurately */
      className={`skills-card glass group relative shrink-0 overflow-hidden rounded-3xl border p-6
        transition-all duration-400 ease-spring hover:-translate-y-2 ${a.card}`}
      style={{ width: "clamp(240px, 22vw, 300px)" }}
    >
      {/* Ambient corner glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle, ${a.glow}, transparent 70%)`,
          filter: "blur(16px)",
        }}
      />

      {/* Card header */}
      <div className="flex items-center gap-2.5">
        <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${a.dot}`} />
        <h3 className={`font-display text-base font-bold ${a.header}`}>{group.title}</h3>
      </div>

      {/* Skill chips */}
      <ul className="mt-5 flex flex-wrap gap-2">
        {group.skills.map((s) => (
          <li
            key={s}
            className={`rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-all duration-300
              hover:scale-105 hover:brightness-125 ${a.chip}`}
          >
            {s}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Skills() {
  /* Duplicate the four cards so the loop seam is invisible */
  const loopedGroups = [...skillGroups, ...skillGroups];

  return (
    <section id="skills" className="relative overflow-hidden py-24 sm:py-32">
      {/* Section background glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-1/2 h-[60vh] w-[80vw] -translate-x-1/2 -translate-y-1/2 opacity-10"
          style={{
            background:
              "radial-gradient(ellipse at center, rgba(94,234,212,0.5), rgba(56,189,248,0.4), transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      <div className="section-pad">
        {/* Heading — scroll-reveal preserved */}
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow bg-mint/10 border border-mint/20 text-mint">Skills</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            A practical <span className="heading-accent">MERN toolkit</span>
          </h2>
          <p className="mt-4 text-inksub">
            The technologies I use day to day to design, build and ship full-stack web applications.
          </p>
        </Reveal>
      </div>

      {/*
        Scrolling track — sits OUTSIDE section-pad so it bleeds edge-to-edge,
        but overflow-hidden on the section already clips it.
        Extra overflow-hidden here ensures no horizontal scroll leaks.
      */}
      <div
        className="mt-14 overflow-hidden"
        /* Edge fade mask so cards gracefully enter/exit */
        style={{
          WebkitMaskImage:
            "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
          maskImage:
            "linear-gradient(90deg, transparent 0%, black 6%, black 94%, transparent 100%)",
        }}
        aria-label="Skills carousel"
      >
        <div
          className="skills-track flex gap-5"
          /*
            The track is 8 cards wide (200% of a 4-card set).
            Animation shifts it +50% to the right so cards travel LEFT→RIGHT.
            We start at -50% so the "second copy" fills the screen first;
            as it scrolls right the "first copy" follows from behind on the left,
            giving the appearance of new cards always arriving from the RIGHT.
          */
          style={{
            animation: "skillsScrollLTR 22s linear infinite",
            willChange: "transform",
          }}
        >
          {loopedGroups.map((group, i) => (
            <SkillCard key={`${group.title}-${i}`} group={group} />
          ))}
        </div>
      </div>

      {/* Keyframe + reduced-motion override — scoped to this section */}
      <style>{`
        @keyframes skillsScrollLTR {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0%);   }
        }

        @media (prefers-reduced-motion: reduce) {
          .skills-track {
            animation: none !important;
            transform: translateX(0) !important;
            flex-wrap: wrap;
            justify-content: center;
            padding: 0 1.25rem;
          }
          /* In reduced-motion mode fall back to a tidy 2-column wrap,
             showing only the first 4 cards (no duplicates visible) */
          .skills-track > *:nth-child(n+5) {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
