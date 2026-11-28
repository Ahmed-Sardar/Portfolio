import Reveal from "../components/Reveal.jsx";
import TiltCard from "../components/TiltCard.jsx";
import CrmMockup from "../components/mockups/CrmMockup.jsx";
import EcomMockup from "../components/mockups/EcomMockup.jsx";
import ErpMockup from "../components/mockups/ErpMockup.jsx";
import Marquee from "../components/Marquee.jsx";
import { projects } from "../data/resume.js";
import { site } from "../config/site.js";
import { Check, Github, ExternalLink, ArrowUpRight } from "lucide-react";

const MOCKUPS = { crm: CrmMockup, ecommerce: EcomMockup, erp: ErpMockup };

/* Dark glass project theme tokens */
const THEMES = {
  crm: {
    glow:    "rgba(56,189,248,0.20)",
    border:  "rgba(56,189,248,0.20)",
    hoverBorder: "rgba(56,189,248,0.45)",
    accent:  "#38BDF8",
    badge:   "bg-sky/10 border-sky/25 text-sky",
    counter: "text-sky",
    check:   "bg-sky/15 text-sky",
    mockupBg: "from-sky/10 via-lav/5 to-transparent",
  },
  ecommerce: {
    glow:    "rgba(244,114,182,0.20)",
    border:  "rgba(244,114,182,0.20)",
    hoverBorder: "rgba(244,114,182,0.45)",
    accent:  "#F472B6",
    badge:   "bg-blush/10 border-blush/25 text-blush",
    counter: "text-blush",
    check:   "bg-blush/15 text-blush",
    mockupBg: "from-blush/10 via-lav/5 to-transparent",
  },
  erp: {
    glow:    "rgba(94,234,212,0.20)",
    border:  "rgba(94,234,212,0.20)",
    hoverBorder: "rgba(94,234,212,0.45)",
    accent:  "#5EEAD4",
    badge:   "bg-mint/10 border-mint/25 text-mint",
    counter: "text-mint",
    check:   "bg-mint/15 text-mint",
    mockupBg: "from-mint/10 via-sky/5 to-transparent",
  },
};

const MARQUEE_ITEMS = [
  "CRM System",
  "E-Commerce Platform",
  "ERP System",
  "Full Stack MERN",
  "REST APIs",
  "JWT Authentication",
  "MongoDB · Express · React · Node",
];

export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden py-24 sm:py-32">
      {/* Ambient background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute right-0 top-32 h-72 w-72 opacity-15"
          style={{ background: "radial-gradient(circle, rgba(244,114,182,0.5), transparent 70%)", filter: "blur(80px)" }}
        />
        <div
          className="absolute left-0 bottom-32 h-64 w-64 opacity-12"
          style={{ background: "radial-gradient(circle, rgba(94,234,212,0.5), transparent 70%)", filter: "blur(80px)" }}
        />
      </div>

      <div className="section-pad">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow bg-peach/10 border border-peach/20 text-peach">Featured Work</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Projects I've{" "}
            <span className="heading-accent">built and shipped</span>
          </h2>
          <p className="mt-4 text-inksub">
            Three full-stack MERN applications — each solving a different kind of business problem.
          </p>
        </Reveal>

        {/* Marquee */}
        <Marquee
          items={MARQUEE_ITEMS}
          speed="normal"
          accentClass="text-peach"
          className="mt-12 mb-4"
        />

        <div className="mt-16 space-y-28 sm:space-y-36">
          {projects.map((p, i) => {
            const flipped = i % 2 === 1;
            const t = THEMES[p.id] || THEMES.crm;
            return (
              <Reveal key={p.id} y={44}>
                <article className="grid items-center gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-16">

                  {/* Copy */}
                  <div className={flipped ? "lg:order-2" : ""}>
                    {/* Counter badge */}
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] ${t.badge}`}
                    >
                      0{i + 1} · {p.stack}
                    </span>

                    {/* Title */}
                    <h3
                      className="mt-4 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl transition-colors duration-300"
                      style={{ "--accent": t.accent }}
                    >
                      {p.name}
                    </h3>

                    <p className="mt-3 text-sm font-semibold text-inksub sm:text-base">{p.tagline}</p>
                    <p className="mt-3 leading-relaxed text-inkdim">{p.description}</p>

                    {/* Feature list */}
                    <ul className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-[13px] font-semibold text-inksub">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full ${t.check}`}
                          >
                            <Check size={11} strokeWidth={3.2} aria-hidden="true" />
                          </span>
                          {f}
                        </li>
                      ))}
                    </ul>

                    {/* Links */}
                    {(site.github || site.linkedin) && (
                      <div className="mt-7 flex flex-wrap gap-3">
                        {site.github && (
                          <a
                            href={`${site.github}?tab=repositories`}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="btn-ghost !py-2.5 group"
                          >
                            <Github size={15} aria-hidden="true" />
                            Repository
                            <ArrowUpRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                        {site.linkedin && (
                          <a
                            href={site.linkedin}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="btn-ghost !py-2.5 group"
                          >
                            <ExternalLink size={15} aria-hidden="true" />
                            Case Study
                            <ArrowUpRight size={13} aria-hidden="true" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </a>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Mockup card */}
                  <div className={flipped ? "lg:order-1" : ""}>
                    <TiltCard>
                      <div
                        className="group relative rounded-3xl border p-5 sm:p-7 transition-all duration-500"
                        style={{
                          background: `radial-gradient(80% 80% at 15% 5%, ${t.glow} 0%, transparent 60%)`,
                          borderColor: t.border,
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.borderColor = t.hoverBorder;
                          e.currentTarget.style.boxShadow = `0 0 40px ${t.glow}, 0 12px 48px rgba(0,0,0,0.4)`;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.borderColor = t.border;
                          e.currentTarget.style.boxShadow = "";
                        }}
                      >
                        {/* Corner accent blobs */}
                        <span
                          aria-hidden="true"
                          className="absolute -left-3 top-10 h-14 w-14 rounded-2xl opacity-50 blur-md"
                          style={{ background: t.accent }}
                        />
                        <span
                          aria-hidden="true"
                          className="absolute -right-4 bottom-8 h-16 w-16 rounded-full opacity-35 blur-lg"
                          style={{ background: t.accent }}
                        />
                        <ProjectMockup id={p.mockup} />
                      </div>
                    </TiltCard>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ProjectMockup({ id }) {
  const M = MOCKUPS[id];
  return <M />;
}
