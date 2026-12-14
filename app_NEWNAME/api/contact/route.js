import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { supabase } from "../../../lib/supabase";

export async function POST(req) {
  const d = await req.json().catch(() => ({}));
  if (d.website) return NextResponse.json({ ok: true }); // honeypot: bots fill this
  const name = String(d.name || "").trim().slice(0, 100);
  const email = String(d.email || "").trim().slice(0, 200);
  const service = String(d.service || "").slice(0, 60);
  const message = String(d.message || "").trim().slice(0, 2000);
  if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 10)
    return NextResponse.json({ error: "Please complete every field." }, { status: 400 });

  const { error } = await supabase.from("leads").insert({ name, email, service, message });
  if (error) return NextResponse.json({ error: "Could not save your enquiry." }, { status: 500 });

  if (process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD) {
    try {
      await nodemailer.createTransport({
        host: "smtp.gmail.com", port: 465, secure: true,
        auth: { user: process.env.GMAIL_USER, pass: process.env.GMAIL_APP_PASSWORD },
      }).sendMail({
        from: process.env.GMAIL_USER,
        to: process.env.NOTIFY_EMAIL || process.env.GMAIL_USER,
        replyTo: email,
        subject: `New enquiry: ${service}`,
        text: `${name} <${email}>\n\n${message}`,
      });
    } catch (e) { console.error("Email failed", e); } // lead is already saved
  }
  return NextResponse.json({ ok: true });
}
