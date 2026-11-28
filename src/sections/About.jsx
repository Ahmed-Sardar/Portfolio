import Reveal from "../components/Reveal.jsx";
import Marquee from "../components/Marquee.jsx";
import { about, experience, education } from "../data/resume.js";
import { GraduationCap, Briefcase } from "lucide-react";

const MARQUEE_ITEMS = [
  "MERN Stack Developer",
  "Full Stack Development",
  "React · Node.js · Express · MongoDB",
  "Building Digital Experiences",
  "REST APIs",
  "Clean Architecture",
];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-24 sm:py-32"
    >
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -right-32 -top-32 h-80 w-80 rounded-full opacity-30"
          style={{ background: "radial-gradient(circle, rgba(167,139,250,0.4), transparent 70%)", filter: "blur(60px)" }}
        />
        <div
          className="absolute -left-20 bottom-0 h-64 w-64 rounded-full opacity-25"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.35), transparent 70%)", filter: "blur(60px)" }}
        />
      </div>

      {/* Marquee strip */}
      <Marquee
        items={MARQUEE_ITEMS}
        speed="slow"
        accentClass="text-lav"
        className="mb-16 py-2"
      />

      <div className="section-pad">
        <div className="grid items-start gap-14 lg:grid-cols-[1fr_1.1fr]">

          {/* Portrait */}
          <Reveal className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28">
            <div className="relative">
              {/* Glow halo */}
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-[2.4rem] opacity-60"
                style={{
                  background: "radial-gradient(ellipse at center, rgba(167,139,250,0.25) 0%, rgba(56,189,248,0.15) 50%, transparent 80%)",
                  filter: "blur(20px)",
                }}
              />
              <div className="relative overflow-hidden rounded-[2rem] border border-white/10 shadow-glass-lg group">
                <img
                  src="/portraits/2-quarter.jpg"
                  alt="Ahmed Sardar, three-quarter portrait"
                  loading="lazy"
                  decoding="async"
                  className="relative w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {/* Subtle overlay */}
                <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-t from-canvas/40 to-transparent" />
              </div>
              {/* Info chip */}
              <div className="glass absolute -bottom-5 -right-3 rounded-2xl px-5 py-3 sm:-right-7">
                <p className="font-display text-sm font-bold text-ink">{experience.company}</p>
                <p className="text-xs text-inksub">{experience.period}</p>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <span className="eyebrow bg-lav/10 border border-lav/20 text-lav">About Me</span>
              <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Turning complex workflows into{" "}
                <span className="heading-accent">intuitive experiences</span>
              </h2>
            </Reveal>

            <Reveal delay={90}>
              <p className="mt-6 text-base leading-relaxed text-inksub sm:text-lg">{about.intro}</p>
              <p className="mt-4 text-base leading-relaxed text-inksub sm:text-lg">{about.detail}</p>
            </Reveal>

            {/* Highlight cards */}
            <Reveal delay={160}>
              <dl className="mt-9 grid grid-cols-2 gap-3 sm:gap-4">
                {about.highlights.map((h, i) => {
                  const borderColors = ["border-sky/20", "border-lav/20", "border-mint/20", "border-peach/20"];
                  const textColors   = ["text-sky",    "text-lav",    "text-mint",    "text-peach"];
                  return (
                    <div
                      key={h.label}
                      className={`glass group rounded-2xl border px-4 py-3.5 transition-all duration-300
                        hover:-translate-y-0.5 hover:shadow-glass ${borderColors[i % 4]}`}
                    >
                      <dt className={`text-[11px] font-bold uppercase tracking-wider ${textColors[i % 4]}/70`}>
                        {h.label}
                      </dt>
                      <dd className="mt-1 font-display text-sm font-bold text-ink">{h.value}</dd>
                    </div>
                  );
                })}
              </dl>
            </Reveal>

            {/* Education */}
            <Reveal delay={220}>
              <div className="glass mt-8 flex items-start gap-4 rounded-3xl border border-gold/20 p-5 hover-glow-lav transition-all duration-300 hover:-translate-y-0.5">
                <span
                  aria-hidden="true"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white"
                  style={{ background: "linear-gradient(135deg,#F5C76A,#FDBA9A)" }}
                >
                  <GraduationCap size={20} />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink">
                    {education.degree} · {education.school}
                  </p>
                  <p className="mt-0.5 text-xs text-inksub">
                    {education.period} · CGPA {education.cgpa}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
