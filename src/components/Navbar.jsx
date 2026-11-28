import { useEffect, useState } from "react";
import { Menu, X, Mail } from "lucide-react";
import { site, navLinks } from "../config/site.js";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close mobile menu on Escape */
  useEffect(() => {
    if (!open) return;
    const handler = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-4">
      <nav
        aria-label="Primary"
        className={`glass-nav flex w-full max-w-5xl items-center justify-between rounded-full transition-all duration-500 ${
          scrolled ? "px-5 py-2.5 shadow-glass" : "px-6 py-3"
        }`}
      >
        {/* Logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 font-display font-bold text-ink transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[13px] font-extrabold text-white shadow-glow-sky"
            style={{ background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }}
          >
            AS
          </span>
          <span className="hidden sm:block text-[15px] tracking-tight text-ink/90">Ahmed Sardar</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 md:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="nav-link relative rounded-full px-4 py-2 text-sm font-semibold text-inksub transition-colors duration-200 hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li className="ml-3">
            <a href="#contact" className="btn-primary !px-5 !py-2 text-[13px]">
              <Mail size={14} aria-hidden="true" />
              Hire Me
            </a>
          </li>
        </ul>

        {/* Mobile hamburger */}
        <button
          className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-inksub transition-colors hover:border-sky/40 hover:text-sky md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-4 top-[76px] z-40 md:hidden"
          style={{ animation: "fadeUp .25s cubic-bezier(.22,1,.36,1) both" }}
        >
          <div className="glass-strong rounded-3xl p-2">
            <ul className="flex flex-col">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-2xl px-5 py-3.5 text-sm font-semibold text-inksub transition-colors hover:bg-white/5 hover:text-ink"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="mt-2 p-1">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="btn-primary block w-full justify-center text-center"
                >
                  <Mail size={14} aria-hidden="true" className="inline mr-1.5" />
                  Hire Me
                </a>
              </li>
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
