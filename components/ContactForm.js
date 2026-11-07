"use client";
import { useState } from "react";

export default function ContactForm() {
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    const f = e.currentTarget;
    setBusy(true); setMsg("Sending…");
    const body = Object.fromEntries(new FormData(f));
    const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    setBusy(false);
    if (r.ok) {
      f.reset(); setMsg("Thanks. We’ll reply within one working day.");
      window.gtag?.("event", "generate_lead", { service: body.service });
    } else setMsg(j.error || "Something went wrong. Please email us instead.");
  }
  return (
    <form onSubmit={submit}>
      <label>Your name<input name="name" required autoComplete="name" /></label>
      <label>Email<input name="email" type="email" required autoComplete="email" /></label>
      <label>What do you need?
        <select name="service"><option>Business website</option><option>Landing page</option><option>E-commerce website</option><option>Website maintenance</option></select>
      </label>
      <label>Project details<textarea name="message" required minLength={10} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} aria-hidden="true" />
      <button className="btn" disabled={busy}>Send enquiry</button>
      <p role="status">{msg}</p>
    </form>
  );
}
