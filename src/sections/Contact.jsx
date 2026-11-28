import { useEffect, useState } from "react";
import Reveal from "../components/Reveal.jsx";
import { site } from "../config/site.js";
import {
  Mail, Phone, MapPin, Linkedin, Github, Send, Loader2, CheckCircle2, AlertTriangle,
} from "lucide-react";

const initial = { name: "", email: "", message: "" };

export default function Contact() {
  const [form, setForm]     = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | ok | error
  const [error, setError]   = useState("");

  useEffect(() => {
    if (status === "ok" || status === "error") {
      const t = setTimeout(() => setStatus("idle"), 6000);
      return () => clearTimeout(t);
    }
  }, [status]);

  const submit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok !== true || data.mode !== "email") {
        throw new Error(data.error || "Message could not be delivered. Please email me directly.");
      }
      setStatus("ok");
      setForm(initial);
    } catch (err) {
      setError(err.message);
      setStatus("error");
    }
  };

  const socials = [
    site.linkedin && { label: "LinkedIn", href: site.linkedin, Icon: Linkedin, color: "hover:border-sky/40 hover:text-sky hover:shadow-glow-sky" },
    site.github   && { label: "GitHub",   href: site.github,   Icon: Github,   color: "hover:border-lav/40 hover:text-lav hover:shadow-glow-lav" },
  ].filter(Boolean);

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      {/* Ambient glows */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute -left-24 top-12 h-72 w-72 opacity-12 animate-drift"
          style={{ background: "radial-gradient(circle, rgba(94,234,212,0.5), transparent 70%)", filter: "blur(70px)" }}
        />
        <div
          className="absolute right-0 top-28 h-80 w-80 opacity-10"
          style={{ background: "radial-gradient(circle, rgba(167,139,250,0.5), transparent 70%)", filter: "blur(70px)", animation: "drift 17s ease-in-out infinite reverse" }}
        />
        <div
          className="absolute -bottom-20 left-1/3 h-60 w-60 opacity-10 animate-drift"
          style={{ background: "radial-gradient(circle, rgba(244,114,182,0.5), transparent 70%)", filter: "blur(70px)" }}
        />
      </div>

      <div className="section-pad relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="eyebrow bg-blush/10 border border-blush/20 text-blush">Contact</span>
          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            Let's build something{" "}
            <span className="heading-accent">together</span>
          </h2>
          <p className="mt-4 text-inksub">
            I'm open to full-stack opportunities and collaborations. Drop a message — it goes
            straight to my inbox workflow.
          </p>
        </Reveal>

        <div className="mx-auto mt-14 grid max-w-5xl gap-8 lg:grid-cols-[1fr_1.2fr]">

          {/* Info panel */}
          <Reveal className="space-y-4">
            {/* Email */}
            <a
              href={`mailto:${site.email}`}
              className="glass block rounded-3xl border border-white/8 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-sky/30 hover:shadow-glow-sky"
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white"
                  style={{ background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }}
                >
                  <Mail size={19} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-inkdim">Email</p>
                  <p className="break-words text-sm font-bold text-ink">{site.email}</p>
                </div>
              </div>
            </a>

            {/* Phone */}
            <a
              href={`tel:+91${site.phone}`}
              className="glass block rounded-3xl border border-white/8 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-lav/30 hover:shadow-glow-lav"
            >
              <div className="flex items-center gap-4">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white"
                  style={{ background: "linear-gradient(135deg,#A78BFA,#F472B6)" }}
                >
                  <Phone size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-inkdim">Phone</p>
                  <p className="text-sm font-bold text-ink">{site.phone}</p>
                </div>
              </div>
            </a>

            {/* Location */}
            <div className="glass rounded-3xl border border-white/8 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-mint/30">
              <div className="flex items-center gap-4">
                <span
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-white"
                  style={{ background: "linear-gradient(135deg,#5EEAD4,#38BDF8)" }}
                >
                  <MapPin size={19} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-inkdim">Location</p>
                  <p className="text-sm font-bold text-ink">{site.location}</p>
                </div>
              </div>
            </div>

            {/* Socials */}
            {socials.length > 0 && (
              <div className="glass rounded-3xl border border-white/8 p-5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-inkdim">Profiles</p>
                <div className="mt-3 flex gap-3">
                  {socials.map(({ label, href, Icon, color }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={label}
                      className={`grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-white/[0.04] text-inksub transition-all duration-300 hover:-translate-y-0.5 ${color}`}
                    >
                      <Icon size={18} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            )}
          </Reveal>

          {/* Form */}
          <Reveal delay={110}>
            <form
              onSubmit={submit}
              className="glass-strong rounded-3xl border border-white/10 p-6 sm:p-8"
              noValidate={false}
            >
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-inkdim">Name</span>
                  <input
                    required
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder-inkdim outline-none transition-all duration-200
                      focus:border-sky/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-sky/15
                      hover:border-white/15"
                    placeholder="Your name"
                  />
                </label>
                <label className="block">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-inkdim">Email</span>
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder-inkdim outline-none transition-all duration-200
                      focus:border-sky/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-sky/15
                      hover:border-white/15"
                    placeholder="you@example.com"
                  />
                </label>
              </div>

              <label className="mt-4 block">
                <span className="text-[11px] font-bold uppercase tracking-wider text-inkdim">Message</span>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="mt-1.5 w-full resize-none rounded-xl border border-white/8 bg-white/[0.04] px-4 py-3 text-sm text-ink placeholder-inkdim outline-none transition-all duration-200
                    focus:border-sky/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-sky/15
                    hover:border-white/15"
                  placeholder="Tell me about your project or role…"
                />
              </label>

              <button
                type="submit"
                disabled={status === "sending"}
                className="btn-primary mt-5 w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? (
                  <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</>
                ) : status === "ok" ? (
                  <><CheckCircle2 size={16} aria-hidden="true" /> Message sent</>
                ) : (
                  <><Send size={15} aria-hidden="true" /> Send Message</>
                )}
              </button>

              {status === "ok" && (
                <p
                  role="status"
                  className="mt-3 rounded-xl border border-mint/20 bg-mint/10 px-4 py-3 text-sm font-semibold text-mint"
                >
                  Thanks! Your message was received — I usually reply within a day.
                </p>
              )}
              {status === "error" && (
                <p
                  role="alert"
                  className="mt-3 flex items-start gap-2 rounded-xl border border-blush/20 bg-blush/10 px-4 py-3 text-sm font-semibold text-blush"
                >
                  <AlertTriangle size={15} className="mt-0.5 shrink-0" aria-hidden="true" />
                  {error} Alternatively, email me directly at {site.email}.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
