import express from "express";
import "dotenv/config";
import nodemailer from "nodemailer";
import { rateLimit } from "express-rate-limit";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { RESUME_CONTEXT } from "./resume-context.js";

const app = express();
app.disable("x-powered-by");
// Leave unset for direct hosting; configure only the actual trusted proxy chain.
if (process.env.TRUST_PROXY) app.set("trust proxy", process.env.TRUST_PROXY);
const limiter = (limit) => rateLimit({
  windowMs: 15 * 60 * 1000,
  limit,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: { error: "Too many requests. Please try again later." },
});
app.use("/api/contact", limiter(5));
app.use("/api/assistant", limiter(30));
app.use(express.json({ limit: "16kb" }));

const PORT = Number(process.env.PORT) > 0 ? Number(process.env.PORT) : 5000;

/* ------------------------------------------------------------------ */
/*  Health                                                             */
/* ------------------------------------------------------------------ */
app.get("/api/health", (_req, res) => res.json({ ok: true, ai: Boolean(AI_KEY()) }));

/* ------------------------------------------------------------------ */
/*  Contact form                                                       */
/*  Success means SMTP accepted the email. Never acknowledge log-only   */
/*  submissions as delivered messages.                                 */
/* ------------------------------------------------------------------ */
app.post("/api/contact", async (req, res) => {
  const { name = "", email = "", message = "" } = req.body || {};
  const clean = (v) => typeof v === "string" ? v.trim() : "";

  if (!clean(name) || clean(name).length > 120) {
    return res.status(400).json({ error: "Please provide a valid name." });
  }
  if (clean(email).length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean(email))) {
    return res.status(400).json({ error: "Please provide a valid email address." });
  }
  if (!clean(message) || clean(message).length < 10 || clean(message).length > 4000) {
    return res.status(400).json({ error: "Message should be between 10 and 4000 characters." });
  }

  const smtpConfigured = Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
  if (smtpConfigured) {
    try {
      const transport = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT || 587) === 465,
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 20000,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      const delivery = await transport.sendMail({
        from: `"Portfolio Contact" <${process.env.SMTP_USER}>`,
        to: process.env.CONTACT_TO || "sardar.ahmed51103@gmail.com",
        replyTo: clean(email),
        subject: `Portfolio message from ${clean(name)}`,
        text: clean(message),
      });
      if (!delivery.accepted?.length) throw new Error("SMTP did not accept a recipient");
      return res.json({ ok: true, mode: "email" });
    } catch (err) {
      console.error("[contact] SMTP delivery failed:", err.message);
      return res.status(502).json({ error: "Message could not be delivered. Please email me directly." });
    }
  }

  res.status(503).json({ error: "Contact email is unavailable. Please email me directly." });
});

/* ------------------------------------------------------------------ */
/*  AI assistant                                                       */
/*  Uses an LLM only when a key is configured; grounded strictly in the */
/*  real resume context. The client falls back to local answers.        */
/* ------------------------------------------------------------------ */
function AI_KEY() {
  return process.env.GEMINI_API_KEY || process.env.OPENAI_API_KEY || "";
}

app.post("/api/assistant", async (req, res) => {
  const { question = "" } = req.body || {};
  if (typeof question !== "string" || !question.trim() || question.length > 500) {
    return res.status(400).json({ error: "Invalid question." });
  }

  const key = AI_KEY();
  if (!key) return res.status(503).json({ error: "assistant_not_configured" });

  const system =
    "You are the portfolio assistant for Ahmed Sardar. Answer ONLY using the context below. " +
    "Never invent employers, skills, metrics, links or achievements. If asked about something not in the context, " +
    "say the visitor can use the contact form. Keep answers under 120 words.\n\nCONTEXT:\n" +
    RESUME_CONTEXT;

  try {
    if (process.env.GEMINI_API_KEY) {
      const r = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          method: "POST",
          signal: AbortSignal.timeout(20000),
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: "user", parts: [{ text: String(question) }] }],
          }),
        }
      );
      if (!r.ok) throw new Error(`AI provider returned ${r.status}`);
      const data = await r.json();
      const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!answer) throw new Error("empty answer");
      return res.json({ answer });
    }
    // OpenAI-compatible
    const r = await fetch(process.env.OPENAI_BASE_URL || "https://api.openai.com/v1/chat/completions", {
      method: "POST",
      signal: AbortSignal.timeout(20000),
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [
          { role: "system", content: system },
          { role: "user", content: String(question) },
        ],
        max_tokens: 300,
      }),
    });
    if (!r.ok) throw new Error(`AI provider returned ${r.status}`);
    const data = await r.json();
    const answer = data?.choices?.[0]?.message?.content;
    if (!answer) throw new Error("empty answer");
    return res.json({ answer });
  } catch (err) {
    console.error("[assistant]", err.message);
    return res.status(502).json({ error: "assistant_error" });
  }
});

// Keep unknown API routes out of the SPA fallback.
app.use("/api", (_req, res) => res.status(404).json({ error: "API route not found." }));
const dist = fileURLToPath(new URL("../dist/", import.meta.url));
app.use(express.static(dist));
app.get("/{*path}", (req, res, next) => {
  if (path.extname(req.path) || req.path.split("/").some(part => part.startsWith("."))) return next();
  res.sendFile(path.join(dist, "index.html"));
});
app.use((_req, res) => res.status(404).json({ error: "Not found." }));
app.use((err, _req, res, _next) => {
  const status = err.status === 413 ? 413 : err.status === 400 ? 400 : 500;
  if (status === 500) console.error("[server]", err.message);
  res.status(status).json({ error: status === 413 ? "Request is too large." : status === 400 ? "Invalid request body." : "An unexpected error occurred." });
});

export { app };
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));
}
