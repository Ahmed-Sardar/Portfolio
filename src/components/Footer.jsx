import { navLinks, site } from "../config/site.js";
import { Linkedin, Github, Mail } from "lucide-react";
import { useEffect, useState } from "react";
import Reveal from "./Reveal.jsx";

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());
  useEffect(() => setYear(new Date().getFullYear()), []);

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06]">
      {/* Subtle top glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-px w-3/4 -translate-x-1/2"
        style={{ background: "linear-gradient(90deg, transparent, rgba(56,189,248,0.25), rgba(167,139,250,0.25), transparent)" }}
      />

      <div className="section-pad py-12">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            {/* Logo */}
            <a href="#top" className="flex items-center gap-2.5 transition-opacity hover:opacity-70">
              <span
                aria-hidden="true"
                className="grid h-8 w-8 place-items-center rounded-full text-[11px] font-extrabold text-white"
                style={{ background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }}
              >
                AS
              </span>
              <span className="font-display text-sm font-bold text-ink">Ahmed Sardar</span>
            </a>

            {/* Nav */}
            <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="text-xs font-semibold text-inkdim transition-colors duration-200 hover:text-sky"
                >
                  {l.label}
                </a>
              ))}
            </nav>

            {/* Social icons */}
            <div className="flex items-center gap-2">
              <a
                href={`mailto:${site.email}`}
                aria-label="Email"
                className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-inksub transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/40 hover:text-sky hover:shadow-glow-sky"
              >
                <Mail size={15} aria-hidden="true" />
              </a>
              {site.linkedin && (
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="LinkedIn"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-inksub transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/40 hover:text-sky hover:shadow-glow-sky"
                >
                  <Linkedin size={15} aria-hidden="true" />
                </a>
              )}
              {site.github && (
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label="GitHub"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-inksub transition-all duration-300 hover:-translate-y-0.5 hover:border-lav/40 hover:text-lav hover:shadow-glow-lav"
                >
                  <Github size={15} aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>

        {/* Divider */}
        <div className="section-divider mt-8" />

        <p className="mt-5 text-center text-xs text-inkdim">
          © {year} Ahmed Sardar · Full Stack Developer (MERN) · Hyderabad, India
        </p>
      </div>
    </footer>
  );
}
