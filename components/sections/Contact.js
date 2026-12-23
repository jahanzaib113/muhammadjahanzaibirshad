"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { LuMail, LuPhone, LuMapPin, LuSend, LuCopy, LuCheck, LuCircleAlert } from "react-icons/lu";
import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa6";
import { site } from "@/config/site";
import { Reveal, SectionHeading } from "@/components/animations/Reveal";

const empty = { name: "", email: "", subject: "", message: "", website: "" };

function mailtoHref(f) {
  const body = `${f.message}\n\n— ${f.name} (${f.email})`;
  return `mailto:${site.email}?subject=${encodeURIComponent(f.subject || "Hello from your portfolio")}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [form, setForm] = useState(empty);
  // idle | sending | sent | fallback | error
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const prefill = (e) => setForm((f) => ({ ...f, subject: e.detail?.subject || f.subject }));
    window.addEventListener("contact:prefill", prefill);
    return () => window.removeEventListener("contact:prefill", prefill);
  }, []);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.delivered !== false) {
        setStatus("sent");
        setForm(empty);
        return;
      }
      if (res.ok && data.fallback === "mailto") {
        // Email service not configured yet → hand the message to the visitor's email app.
        setStatus("fallback");
        window.location.href = mailtoHref(form);
        return;
      }
      setError(data.error || "The message could not be sent. Check the fields and try again.");
      setStatus("error");
    } catch {
      setError("Network error — the message was not sent. You can email me directly instead.");
      setStatus("error");
    }
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  const channels = [
    { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: LuMail },
    { label: "Phone / WhatsApp", value: site.phone, href: `tel:${site.phoneInternational.replace(/\s/g, "")}`, icon: LuPhone },
    { label: "Location", value: site.location, icon: LuMapPin },
  ];

  return (
    <section id="contact" className="section contact">
      <div className="container contact__grid">
        <div className="contact__info">
          <SectionHeading
            kicker="Contact"
            title="Let's build something together"
            intro={site.goal}
          />
          <Reveal className="channels">
            {channels.map((c) => (
              <div key={c.label} className="channel">
                <span className="channel__icon"><c.icon aria-hidden="true" /></span>
                <div>
                  <span className="channel__label">{c.label}</span>
                  {c.href ? <a href={c.href}>{c.value}</a> : <strong>{c.value}</strong>}
                </div>
                {c.label === "Email" && (
                  <button type="button" className="icon-btn icon-btn--sm" onClick={copyEmail} aria-label="Copy email address" title="Copy email">
                    {copied ? <LuCheck aria-hidden="true" /> : <LuCopy aria-hidden="true" />}
                  </button>
                )}
              </div>
            ))}
          </Reveal>
          <Reveal className="socials" delay={0.1}>
            <a className="social social--wa" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp aria-hidden="true" /> WhatsApp
            </a>
            <a className="social" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              <FaLinkedinIn aria-hidden="true" /> LinkedIn
            </a>
            <a className="social" href={site.github} target="_blank" rel="noopener noreferrer">
              <FaGithub aria-hidden="true" /> GitHub
            </a>
          </Reveal>
        </div>

        <Reveal className="contact__form-wrap" delay={0.1}>
          <form className="form glass" onSubmit={onSubmit} noValidate={false}>
            <div className="form__row">
              <label className="field">
                <span>Name</span>
                <input required name="name" autoComplete="name" value={form.name} onChange={update("name")} maxLength={100} />
              </label>
              <label className="field">
                <span>Email</span>
                <input required type="email" name="email" autoComplete="email" value={form.email} onChange={update("email")} maxLength={200} />
              </label>
            </div>
            <label className="field">
              <span>Subject</span>
              <input required name="subject" value={form.subject} onChange={update("subject")} maxLength={150} />
            </label>
            <label className="field">
              <span>Message</span>
              <textarea required name="message" rows={6} value={form.message} onChange={update("message")} maxLength={5000} />
            </label>
            {/* Honeypot: hidden from people, bots fill it in */}
            <label className="hp" aria-hidden="true">
              Website
              <input tabIndex={-1} autoComplete="off" name="website" value={form.website} onChange={update("website")} />
            </label>

            <button type="submit" className="btn btn--primary btn--lg form__submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
              <LuSend aria-hidden="true" />
            </button>

            <AnimatePresence mode="wait">
              {status === "sent" && (
                <m.p key="sent" className="form__note form__note--ok" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <LuCheck aria-hidden="true" /> Message sent. I&apos;ll reply to the email you provided.
                </m.p>
              )}
              {status === "fallback" && (
                <m.p key="fb" className="form__note" role="status" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  Your email app should open with the message filled in — press send there.{" "}
                  Nothing opened? <a href={mailtoHref(form)}>Open it again</a> or write to{" "}
                  <a href={`mailto:${site.email}`}>{site.email}</a>.
                </m.p>
              )}
              {status === "error" && (
                <m.p key="err" className="form__note form__note--err" role="alert" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  <LuCircleAlert aria-hidden="true" /> {error}
                </m.p>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
