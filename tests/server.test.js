import { test } from "node:test";
import assert from "node:assert/strict";
import net from "node:net";

// Never use real credentials or providers during tests.
Object.assign(process.env, {
  SMTP_HOST: "", SMTP_USER: "", SMTP_PASS: "", TRUST_PROXY: "",
  GEMINI_API_KEY: "", OPENAI_API_KEY: "",
});
const { app } = await import("../server/index.js");

test("production server and public APIs", async (t) => {
  const server = app.listen(0, "127.0.0.1");
  await new Promise(resolve => server.once("listening", resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const post = (route, body) => fetch(base + route, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  const contact = { name: "Test Visitor", email: "visitor@example.com", message: "A local test message for the portfolio." };
  try {
    await t.test("serves the built frontend, assets and SPA routes", async () => {
      for (const route of ["/", "/portfolio"]) {
        const response = await fetch(base + route);
        assert.equal(response.status, 200);
        assert.match(await response.text(), /<div id="root">/);
      }
      assert.equal((await fetch(base + "/portraits/hero-front.jpg")).status, 200);
      assert.equal((await fetch(base + "/missing.js")).status, 404);
      const missing = await fetch(base + "/api/missing");
      assert.equal(missing.status, 404);
      assert.deepEqual(await missing.json(), { error: "API route not found." });
      assert.equal((await fetch(base + "/.env")).status, 404);
    });

    await t.test("rejects malformed, oversized and incorrectly typed requests safely", async () => {
      const malformed = await fetch(base + "/api/assistant", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: "{",
      });
      assert.equal(malformed.status, 400);
      assert.deepEqual(await malformed.json(), { error: "Invalid request body." });
      const oversized = await post("/api/assistant", { question: "x".repeat(17000) });
      assert.equal(oversized.status, 413);
      assert.equal((await post("/api/assistant", { question: 42 })).status, 400);
      assert.equal((await post("/api/assistant", { question: null })).status, 400);
      assert.equal((await post("/api/contact", { ...contact, name: {} })).status, 400);
    });

    await t.test("does not claim delivery when SMTP is unconfigured", async () => {
      const response = await post("/api/contact", contact);
      assert.equal(response.status, 503);
      assert.match((await response.json()).error, /email me directly/);
    });

    await t.test("delivers through SMTP and reports SMTP rejection", async () => {
      let rejectRecipient = false;
      let delivered = "";
      const smtp = net.createServer(socket => {
        socket.setEncoding("utf8");
        socket.write("220 localhost ESMTP\r\n");
        let pending = "", data = false;
        socket.on("data", chunk => {
          pending += chunk;
          let end;
          while ((end = pending.indexOf("\r\n")) !== -1) {
            const line = pending.slice(0, end);
            pending = pending.slice(end + 2);
            if (data) {
              if (line === ".") { data = false; socket.write("250 Accepted\r\n"); }
              else delivered += line + "\n";
            } else if (/^EHLO/.test(line)) socket.write("250-localhost\r\n250 AUTH PLAIN\r\n");
            else if (/^AUTH/.test(line)) socket.write("235 Authenticated\r\n");
            else if (/^RCPT/.test(line) && rejectRecipient) socket.write("550 Recipient rejected\r\n");
            else if (/^DATA/.test(line)) { data = true; socket.write("354 Send data\r\n"); }
            else if (/^QUIT/.test(line)) socket.end("221 Bye\r\n");
            else socket.write("250 OK\r\n");
          }
        });
      });
      await new Promise(resolve => smtp.listen(0, "127.0.0.1", resolve));
      Object.assign(process.env, { SMTP_HOST: "127.0.0.1", SMTP_PORT: String(smtp.address().port), SMTP_USER: "test@example.com", SMTP_PASS: "local-test", CONTACT_TO: "owner@example.com" });
      try {
        const accepted = await post("/api/contact", contact);
        assert.equal(accepted.status, 200);
        assert.deepEqual(await accepted.json(), { ok: true, mode: "email" });
        assert.match(delivered, /Reply-To: visitor@example.com/);
        assert.match(delivered, /A local test message/);
        rejectRecipient = true;
        const rejected = await post("/api/contact", contact);
        assert.equal(rejected.status, 502);
        assert.match((await rejected.json()).error, /could not be delivered/);
      } finally {
        await new Promise(resolve => smtp.close(resolve));
        process.env.SMTP_HOST = "";
      }
    });

    await t.test("limits repeated contact and assistant requests independently", async () => {
      assert.equal((await post("/api/assistant", { question: "Skills?" })).status, 503);
      let response;
      for (let i = 0; i < 6; i++) response = await post("/api/contact", contact);
      assert.equal(response.status, 429);
      assert.ok(response.headers.get("retry-after"));
      for (let i = 0; i < 31; i++) response = await post("/api/assistant", { question: "Skills?" });
      assert.equal(response.status, 429);
      assert.match((await response.json()).error, /Too many requests/);
      assert.equal((await fetch(base + "/api/health")).status, 200);
    });
  } finally {
    server.closeAllConnections();
    await new Promise(resolve => server.close(resolve));
  }
});
