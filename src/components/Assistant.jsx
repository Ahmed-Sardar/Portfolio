import { useEffect, useRef, useState } from "react";
import { Bot, X, SendHorizonal, Sparkles } from "lucide-react";
import { site } from "../config/site.js";
import { skillGroups, projects, experience, education, about } from "../data/resume.js";

/*
  Portfolio AI assistant — dark glassmorphism edition.
  Falls back to local resume-grounded answers when no API key is configured.
  Nothing is invented — every answer comes from real resume data.
*/

const STARTERS = [
  "What's your tech stack?",
  "Tell me about your projects",
  "What do you do at Datavalley.ai?",
  "How can I contact you?",
];

export default function Assistant() {
  const [open, setOpen]   = useState(false);
  const [msgs, setMsgs]   = useState([
    {
      role: "assistant",
      text: `Hi! I'm ${site.name.split(" ")[0]}'s portfolio assistant. Ask me about his skills, experience, education or projects.`,
    },
  ]);
  const [busy, setBusy]   = useState(false);
  const [input, setInput] = useState("");
  const scrollRef         = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [msgs, open]);

  /* Close on Escape */
  useEffect(() => {
    if (!open) return;
    const handler = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  const ask = async (question) => {
    if (!question.trim() || busy) return;
    setMsgs((m) => [...m, { role: "user", text: question }]);
    setBusy(true);
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (res.ok) {
        const data = await res.json();
        setMsgs((m) => [...m, { role: "assistant", text: data.answer }]);
      } else {
        setMsgs((m) => [...m, { role: "assistant", text: localAnswer(question) }]);
      }
    } catch {
      setMsgs((m) => [...m, { role: "assistant", text: localAnswer(question) }]);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-[60] flex flex-col items-end">
      {open ? (
        /* ── Chat panel ── */
        <div
          className="mb-3 flex h-[26rem] w-[21rem] max-w-[calc(100vw-2.5rem)] flex-col overflow-hidden rounded-3xl shadow-glass-lg"
          style={{
            background: "rgba(255,255,255,0.92)",
            border: "1px solid rgba(115,91,153,0.15)",
            backdropFilter: "blur(24px) saturate(1.4)",
            WebkitBackdropFilter: "blur(24px) saturate(1.4)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center gap-3 px-4 py-3"
            style={{ borderBottom: "1px solid rgba(115,91,153,0.15)", background: "rgba(255,255,255,0.03)" }}
          >
            <span
              className="grid h-9 w-9 shrink-0 place-items-center rounded-2xl text-white"
              style={{ background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }}
            >
              <Sparkles size={16} aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <p className="font-display text-sm font-bold text-ink">Portfolio Assistant</p>
              <p className="text-[10px] font-semibold text-inkdim">
                Answers from the resume — nothing invented
              </p>
            </div>
            <button
              onClick={() => setOpen(false)}
              aria-label="Close assistant"
              className="rounded-full p-1.5 text-inkdim transition-colors hover:bg-white/10 hover:text-ink"
            >
              <X size={16} />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
            {msgs.map((m, i) => (
              <div
                key={i}
                className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <p
                  className={`max-w-[85%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed ${
                    m.role === "user"
                      ? "text-white"
                      : "text-inksub"
                  }`}
                  style={
                    m.role === "user"
                      ? { background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }
                      : {
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(115,91,153,0.15)",
                        }
                  }
                >
                  {m.text}
                </p>
              </div>
            ))}

            {/* Thinking dots */}
            {busy && (
              <div className="flex justify-start">
                <div
                  className="rounded-2xl px-3.5 py-3"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(115,91,153,0.15)",
                  }}
                >
                  <span className="inline-flex items-end gap-1">
                    {[0, 1, 2].map((n) => (
                      <span
                        key={n}
                        className="h-1.5 w-1.5 rounded-full animate-floaty"
                        style={{
                          background: ["#38BDF8", "#A78BFA", "#5EEAD4"][n],
                          animationDelay: `${n * 180}ms`,
                        }}
                      />
                    ))}
                  </span>
                </div>
              </div>
            )}

            {/* Starter prompts */}
            {msgs.length <= 2 && !busy && (
              <div className="flex flex-wrap gap-1.5 pt-1">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    onClick={() => ask(s)}
                    className="rounded-full px-3 py-1.5 text-[11px] font-bold text-sky transition-all duration-200 hover:-translate-y-0.5"
                    style={{
                      border: "1px solid rgba(56,189,248,0.25)",
                      background: "rgba(56,189,248,0.08)",
                    }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
              setInput("");
            }}
            className="flex items-center gap-2 px-3 py-2.5"
            style={{ borderTop: "1px solid rgba(115,91,153,0.15)", background: "rgba(255,255,255,0.02)" }}
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about skills, projects…"
              aria-label="Ask the assistant"
              className="w-full rounded-full px-4 py-2 text-sm text-ink placeholder-inkdim outline-none transition-all duration-200 focus:ring-2 focus:ring-sky/25"
              style={{
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(115,91,153,0.15)",
              }}
              onFocus={(e) => {
                e.currentTarget.style.borderColor = "rgba(56,189,248,0.45)";
              }}
              onBlur={(e) => {
                e.currentTarget.style.borderColor = "rgba(115,91,153,0.15)";
              }}
            />
            <button
              type="submit"
              aria-label="Send"
              disabled={busy || !input.trim()}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-glow-sky disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ background: "linear-gradient(135deg,#38BDF8,#A78BFA)" }}
            >
              <SendHorizonal size={15} aria-hidden="true" />
            </button>
          </form>
        </div>
      ) : (
        /* ── Floating trigger button ── */
        <button
          onClick={() => setOpen(true)}
          aria-label="Open portfolio assistant"
          className="group flex items-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-glow-sky"
          style={{
            background: "linear-gradient(135deg,#38BDF8,#A78BFA)",
            boxShadow: "0 8px 24px rgba(56,189,248,0.28)",
          }}
        >
          <Bot size={19} aria-hidden="true" />
          <span>Ask AI</span>
        </button>
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────── */
/*  Local resume-grounded fallback (no API key required)               */
/* ─────────────────────────────────────────────────────────────────── */
function localAnswer(q) {
  const s = q.toLowerCase();

  if (/(project|crm|ecommerce|e-commerce|erp|work|built)/.test(s)) {
    return (
      "Ahmed's featured projects, all built with the MERN stack:\n" +
      projects.map((p) => `• ${p.name} — ${p.description}`).join("\n") +
      "\n\nGitHub links will appear here once his profile URL is configured."
    );
  }
  if (/(skill|tech|stack|tools|know)/.test(s)) {
    return (
      "Ahmed works with:\n" +
      skillGroups.map((g) => `• ${g.title}: ${g.skills.join(", ")}`).join("\n")
    );
  }
  if (/(experience|work|job|intern|datavalley|role|career)/.test(s)) {
    return `${experience.role} at ${experience.company} (${experience.period}). ${experience.points[0]}`;
  }
  if (/(education|college|study|degree|btech|cgpa|graduate)/.test(s)) {
    return `${education.degree} from ${education.school} (${education.period}) — CGPA ${education.cgpa}.`;
  }
  if (/(contact|email|reach|hire|touch)/.test(s)) {
    return `You can reach Ahmed at ${site.email} — he's based in ${site.location}.`;
  }
  if (/(about|who|introduce|background)/.test(s)) return about.intro;

  return `I can answer questions about ${site.name}'s skills, experience (${experience.company} since Aug 2025), education (${education.school}), or his three featured projects. For anything else, please use the contact form or email ${site.email}.`;
}
