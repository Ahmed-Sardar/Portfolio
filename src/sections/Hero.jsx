import { useEffect, useRef } from "react";
import { ArrowDown, FolderKanban, Mail, MapPin, Atom, Code2, Database, Server } from "lucide-react";
import { site } from "../config/site.js";
import "../styles/hero.css";

/*
  CINEMATIC PORTRAIT TURN
  -----------------------
  Sequential real portrait frames crossfaded on scroll while the card
  swells into a large cinematic background. Implemented with GSAP ScrollTrigger.
  Dark glassmorphism edition — no mix-blend-mode multiply on dark background.
*/
const FRAMES = [
  "/portraits/hero-front.jpg",
  "/portraits/2-quarter.jpg",
  "/portraits/3-quarter-far.jpg",
  "/portraits/4-profile.jpg",
];

const REDUCED =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function Hero() {
  const stageRef = useRef(null);

  useEffect(() => {
    if (REDUCED) return;
    const ctx = gsapContext();
    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={stageRef} className="relative" aria-label="Introduction">
      <div
        id="cinema"
        className="relative h-screen w-full overflow-hidden"
        style={{ perspective: "1200px" }}
      >
        {/* Subtle background grid */}
        <div className="hero-grid" aria-hidden="true" />

        {/* Ambient light blobs */}
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="light-blob light-mint" />
          <div className="light-blob light-sky" />
          <div className="light-blob light-lav" />
          <div className="light-blob light-peach" />
        </div>

        {/* Cinematic name (decorative duplicate on scroll reveal) */}
        <div
          aria-hidden="true"
          className="cinema-name pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-end pb-[16vh] text-center"
        >
          <span className="cinema-role eyebrow bg-white/5 border border-white/10 text-inksub shadow-glass backdrop-blur-md">
            Full Stack Developer (MERN)
          </span>
          <h2 className="cinema-big mt-4 font-display font-extrabold leading-[0.95] text-name-gradient text-[clamp(2.6rem,9vw,7.5rem)]">
            <span className="cinema-word">Ahmed</span>{" "}
            <span className="cinema-word">Sardar</span>
          </h2>
        </div>

        {/* Portrait stage */}
        <div className="portrait-stage absolute z-20 top-1/2 left-1/2">
          <div className="relative h-full w-full" style={{ transformStyle: "preserve-3d" }}>
            {/* Dark glass shell */}
            <div className="card-shell absolute -inset-4 rounded-[2.2rem]" aria-hidden="true" />
            <div className="card-shell absolute -inset-4 rounded-[2.2rem]" aria-hidden="true">
              <div className="absolute inset-0 rounded-[2.2rem] border border-white/10 bg-white/[0.04] backdrop-blur-md" />
              <div className="absolute -right-5 top-7 h-full w-full -z-10 rounded-[2.4rem] bg-gradient-to-br from-sky/10 via-lav/10 to-mint/10 opacity-80 blur-md" />
            </div>
            {FRAMES.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                aria-hidden="true"
                className={`frame absolute inset-0 h-full w-full object-cover rounded-[1.8rem] ${
                  i === 0 ? "is-initial" : ""
                }`}
                decoding="async"
                draggable="false"
              />
            ))}
          </div>
        </div>

        {/* Foreground hero copy */}
        <div className="hero-copy absolute inset-0 z-40 flex items-center">
          <div className="section-pad grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_1fr]">
            <div className="hero-text max-w-xl">
              {/* Eyebrow chip */}
              <span className="hero-eyebrow eyebrow glass border-sky/20 text-sky/90">
                <Atom size={13} aria-hidden="true" className="text-sky" />
                Available for opportunities
              </span>

              {/* Name headline */}
              <h1 className="hero-name mt-5 font-display text-[clamp(2.4rem,5.6vw,4.4rem)] font-extrabold leading-[1.02] tracking-tight">
                <span className="hero-name-inner text-name-gradient block">Ahmed</span>
                <span className="hero-name-inner text-name-gradient block">Sardar</span>
              </h1>

              {/* Role */}
              <p className="hero-role mt-3 font-display text-lg font-bold text-inksub sm:text-xl">
                {site.role}
              </p>

              {/* Tagline */}
              <p className="hero-tagline mt-4 text-[15px] leading-relaxed text-inkdim sm:text-base">
                {site.tagline}
              </p>

              {/* Stack badges */}
              <div className="hero-badges mt-5 flex flex-wrap gap-2">
                {[
                  { label: "React", Icon: Code2, color: "text-sky border-sky/30 bg-sky/5" },
                  { label: "Node.js", Icon: Server, color: "text-mint border-mint/30 bg-mint/5" },
                  { label: "MongoDB", Icon: Database, color: "text-lav border-lav/30 bg-lav/5" },
                ].map(({ label, Icon, color }) => (
                  <span
                    key={label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-wide ${color}`}
                  >
                    <Icon size={11} aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div className="hero-cta mt-7 flex flex-wrap items-center gap-3">
                <a href="#projects" className="btn-primary">
                  <FolderKanban size={17} aria-hidden="true" /> Explore My Work
                </a>
                <a href="#contact" className="btn-ghost">
                  <Mail size={16} aria-hidden="true" /> Contact Me
                </a>
                <span className="glass inline-flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs font-semibold text-inksub">
                  <MapPin size={13} className="text-sky" aria-hidden="true" /> {site.location}
                </span>
              </div>
            </div>
            <div className="lg:hidden" aria-hidden="true" />
          </div>
        </div>

        {/* Settle veil */}
        <div className="cinema-veil" aria-hidden="true" />

        {/* Floating glass chips */}
        <div
          className="hero-chip hero-chip-1 float-chip animate-floaty absolute z-30 hidden items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold sm:flex"
          aria-hidden="true"
        >
          <span className="h-2 w-2 rounded-full bg-sky shadow-glow-sky" />
          MERN Stack
        </div>
        <div
          className="hero-chip hero-chip-2 float-chip animate-floaty absolute z-30 hidden items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold sm:flex"
          aria-hidden="true"
        >
          <span className="h-2 w-2 rounded-full bg-mint shadow-glow-mint" />
          React · Node · MongoDB
        </div>

        {/* Scroll indicator */}
        <div className="hero-scroll absolute bottom-7 left-1/2 z-40 -translate-x-1/2 flex-col items-center gap-2 text-inkdim">
          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-inksub">Scroll</span>
          <span className="grid h-9 w-9 place-items-center rounded-full glass" aria-hidden="true">
            <ArrowDown size={15} className="animate-floaty text-inksub" />
          </span>
        </div>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────── */
/*  GSAP timeline (dark)                                              */
/* ────────────────────────────────────────────────────────────────── */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function gsapContext() {
  const mm = gsap.matchMedia();

  mm.add(
    { isDesktop: "(min-width: 768px)", isMobile: "(max-width: 767px)" },
    (ctx) => {
      const { isDesktop } = ctx.conditions;
      const tl = gsap.timeline({ defaults: { ease: "none" } });
      const stage = document.getElementById("cinema");
      const portrait    = stage.querySelector(".portrait-stage");
      const frames      = stage.querySelectorAll(".frame");
      const cards       = stage.querySelectorAll(".card-shell");
      const chips       = stage.querySelectorAll(".hero-chip");
      const copy        = stage.querySelector(".hero-copy");
      const heroNameWords = stage.querySelectorAll(".hero-name-inner");
      const heroSubs    = stage.querySelectorAll(".hero-eyebrow,.hero-role,.hero-tagline,.hero-cta,.hero-badges");
      const scrollInd   = stage.querySelector(".hero-scroll");
      const cinemaName  = stage.querySelector(".cinema-big");
      const cinemaRole  = stage.querySelector(".cinema-role");
      const cinemaWords = stage.querySelectorAll(".cinema-word");
      const blobs = {
        mint:  stage.querySelector(".light-mint"),
        sky:   stage.querySelector(".light-sky"),
        lav:   stage.querySelector(".light-lav"),
        peach: stage.querySelector(".light-peach"),
      };

      /* Apply stage sizing */
      const applyStage = () => {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const cardSize = isDesktop
          ? Math.round(Math.min(vw * 0.27, 340))
          : Math.round(vw * 0.62);
        gsap.set(portrait, {
          width:    cardSize,
          height:   cardSize * (isDesktop ? 1.78 : 1.5),
          xPercent: -50,
          yPercent: -50,
          x:  isDesktop ? vw * 0.185 : 0,
          y:  isDesktop ? 0 : vh * 0.19,
          rotateY: isDesktop ? -7 : 0,
          transformPerspective: 1200,
        });
      };
      applyStage();

      let resizeT;
      const onResize = () => {
        clearTimeout(resizeT);
        resizeT = setTimeout(() => { applyStage(); ScrollTrigger.refresh(); }, 180);
      };
      window.addEventListener("resize", onResize);

      const endScale = isDesktop ? 2.45 : 1.55;

      /* ── Early scroll ── */
      tl.to(portrait, { x: 0, y: isDesktop ? window.innerHeight * -0.04 : -window.innerHeight * 0.08, rotateY: 0, scale: 1.35, duration: 0.3 }, 0)
        .to(heroNameWords, { yPercent: -55, opacity: 0, duration: 0.22, stagger: 0.03, ease: "power2.in" }, 0.02)
        .to(heroSubs,      { opacity: 0, y: -18, duration: 0.2 }, 0.04)
        .to(chips,         { opacity: 0, scale: 0.85, duration: 0.15 }, 0.03)
        .to(scrollInd,     { opacity: 0, y: 12, duration: 0.1 }, 0)
        .to(cards,         { opacity: 0, duration: 0.25 }, 0.12);

      /* ── Portrait turn (real angle crossfades) ── */
      tl.to(frames[0],  { opacity: 0, scale: 1.04, duration: 0.1 }, 0.3)
        .to(frames[1],  { opacity: 1, duration: 0.1 }, 0.3)
        .to(frames[1],  { opacity: 0, scale: 1.03, duration: 0.09 }, 0.44)
        .to(frames[2],  { opacity: 1, duration: 0.09 }, 0.44)
        .to(frames[2],  { opacity: 0, scale: 1.03, duration: 0.09 }, 0.57)
        .to(frames[3],  { opacity: 1, duration: 0.09 }, 0.57)
        .to(portrait,   { scale: endScale * 0.78, duration: 0.34 }, 0.3)
        .fromTo(blobs.mint,  { opacity: 0.45, scale: 1 }, { opacity: 0.9,  scale: 1.4, duration: 0.3, ease: "power1.inOut" }, 0.3)
        .fromTo(blobs.sky,   { opacity: 0.35, scale: 1 }, { opacity: 0.85, scale: 1.35, duration: 0.3 }, 0.36)
        .fromTo(blobs.lav,   { opacity: 0.3,  scale: 1 }, { opacity: 0.8,  scale: 1.45, duration: 0.3 }, 0.42);

      /* ── Cinematic name reveal ── */
      tl.fromTo(stage.querySelector(".cinema-name"), { opacity: 0 }, { opacity: 1, duration: 0.06 }, 0.38)
        .fromTo(cinemaName,  { opacity: 0, y: 90, scale: 0.94 }, { opacity: 1, y: 0, scale: 1, duration: 0.22, ease: "power2.out" }, 0.4)
        .fromTo(cinemaRole,  { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.14 }, 0.48)
        .fromTo(cinemaWords, { y: 34, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.045, duration: 0.12 }, 0.44);

      /* ── Later: portrait merges ── */
      tl.to(portrait, { scale: endScale, y: isDesktop ? window.innerHeight * 0.02 : 0, duration: 0.34 }, 0.56)
        .fromTo(blobs.peach, { opacity: 0.2, scale: 0.9 }, { opacity: 0.65, scale: 1.25, duration: 0.3 }, 0.62)
        .to(cinemaName, { letterSpacing: "0.01em", duration: 0.2 }, 0.66);

      /* ── Final settle ── */
      tl.to(portrait, { opacity: 0.82, duration: 0.12 }, 0.9)
        .fromTo(stage.querySelector(".cinema-veil"), { opacity: 0 }, { opacity: 1, duration: 0.14 }, 0.88);

      ScrollTrigger.create({
        trigger: "#cinema",
        start: "top top",
        end: "+=240%",
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        animation: tl,
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        window.removeEventListener("resize", onResize);
        tl.kill();
      };
    }
  );

  return { revert: () => mm.revert() };
}
