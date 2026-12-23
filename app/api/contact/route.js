import { NextResponse } from "next/server";

/**
 * Contact form endpoint.
 *
 * Delivers messages through Resend (https://resend.com) when these
 * environment variables are set (see .env.example):
 *   RESEND_API_KEY      required
 *   CONTACT_TO_EMAIL    where messages go (defaults to the site email)
 *   CONTACT_FROM_EMAIL  sender, e.g. "Portfolio <onboarding@resend.dev>"
 *
 * Without RESEND_API_KEY it returns { delivered: false } and the form falls back to opening
 * the visitor's email app (mailto) — it never pretends a message was sent.
 */

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const escape = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const name = String(body.name || "").trim().slice(0, 100);
  const email = String(body.email || "").trim().slice(0, 200);
  const subject = String(body.subject || "").trim().slice(0, 150);
  const message = String(body.message || "").trim().slice(0, 5000);

  // Honeypot filled → silently accept (bots), but send nothing
  if (body.website) return NextResponse.json({ ok: true });

  if (!name || !subject || !message) {
    return NextResponse.json({ error: "Fill in your name, a subject and a message." }, { status: 400 });
  }
  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: "Enter a valid email address so I can reply." }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    // 200 with delivered:false keeps the browser console clean; the client opens mailto instead.
    return NextResponse.json({ delivered: false, fallback: "mailto" });
  }

  const to = process.env.CONTACT_TO_EMAIL || "mjahanzaibirshad11@gmail.com";
  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio: ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `<p><strong>From:</strong> ${escape(name)} &lt;${escape(email)}&gt;</p><p style="white-space:pre-wrap">${escape(message)}</p>`,
    }),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    console.error("Resend error", res.status, detail);
    return NextResponse.json(
      { error: "The email service rejected the message. Please email me directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, delivered: true });
}
