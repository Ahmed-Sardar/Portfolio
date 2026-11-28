import Reveal from "../components/Reveal.jsx";
import { experience, education } from "../data/resume.js";
import { Briefcase, GraduationCap } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-hidden py-24 sm:py-32">
      {/* Ambient glow */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-20 h-80 w-80 -translate-x-1/2 opacity-10"
          style={{ background: "radial-gradient(circle, rgba(56,189,248,0.6), transparent 70%)", filter: "blur(80px)" }}
        />
      </div>

      <div className="section-pad">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow bg-sky/10 border border-sky/20 text-sky">Experience & Education</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            The road <span className="heading-accent">so far</span>
          </h2>
        </Reveal>

        <div className="relative mx-auto mt-14 max-w-3xl">
          {/* Timeline spine */}
          <div
            aria-hidden="true"
            className="absolute left-[19px] top-2 h-[calc(100%-16px)] w-px sm:left-1/2"
            style={{ background: "linear-gradient(to bottom, rgba(56,189,248,0.5), rgba(167,139,250,0.5), rgba(253,186,154,0.5))" }}
          />

          {/* Work */}
          <Reveal className="relative mb-14 sm:grid sm:grid-cols-2 sm:gap-12">
            <div className="sm:col-start-1 sm:row-start-1 sm:text-right">
              <div className="glass group inline-block rounded-3xl border border-sky/15 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-sky/35 hover:shadow-glow-sky w-full sm:w-auto">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-white"
                    style={{ background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }}
                  >
                    <Briefcase size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">{experience.role}</h3>
                    <p className="text-xs font-semibold text-inksub">
                      {experience.company} · {experience.location}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-sky">
                  {experience.period}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {experience.points.map((pt) => (
                    <li key={pt} className="flex gap-2 text-sm leading-relaxed text-inksub">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-mint shadow-glow-mint"
                        style={{ flexShrink: 0 }}
                      />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Timeline node */}
            <span
              aria-hidden="true"
              className="absolute left-[13px] top-8 h-3.5 w-3.5 rounded-full border-[3px] shadow-glow-sky sm:left-1/2 sm:-translate-x-1/2"
              style={{ borderColor: "#080B18", background: "#38BDF8" }}
            />
          </Reveal>

          {/* Education */}
          <Reveal className="relative sm:grid sm:grid-cols-2 sm:gap-12">
            <div className="sm:col-start-2">
              <div className="glass group inline-block w-full rounded-3xl border border-gold/15 p-6 text-left transition-all duration-300 hover:-translate-y-1 hover:border-gold/35">
                <div className="flex items-center gap-3">
                  <span
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl text-white"
                    style={{ background: "linear-gradient(135deg,#F5C76A,#FDBA9A)" }}
                  >
                    <GraduationCap size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-bold text-ink">{education.degree}</h3>
                    <p className="text-xs font-semibold text-inksub">{education.school}</p>
                  </div>
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-wider text-gold">
                  {education.period} · CGPA {education.cgpa}
                </p>
              </div>
            </div>

            {/* Timeline node */}
            <span
              aria-hidden="true"
              className="absolute left-[13px] top-8 h-3.5 w-3.5 rounded-full border-[3px] sm:left-1/2 sm:-translate-x-1/2"
              style={{ borderColor: "#080B18", background: "#F5C76A" }}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
