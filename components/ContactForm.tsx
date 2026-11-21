"use client";
import { useState, type FormEvent } from "react";
import Link from "next/link";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [notice, setNotice] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    setState("sending"); setNotice("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values), signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Your message could not be sent. Please try again.");
      form.reset(); setState("success"); setNotice("Thanks! Your message has been submitted.");
    } catch (error) {
      setState("error"); setNotice(error instanceof Error && error.name !== "TimeoutError" ? error.message : "Your message could not be sent. Please try again.");
    }
  }
  const field = "mt-2 block w-full rounded-lg border border-gray-300 bg-white px-4 py-3";
  return <form onSubmit={submit} className="space-y-6">
    <fieldset disabled={state === "sending"} className="space-y-6">
      <div><label htmlFor="contact-name" className="text-sm font-medium">Name</label><input className={field} id="contact-name" name="name" autoComplete="name" maxLength={120} required /></div>
      <div><label htmlFor="contact-email" className="text-sm font-medium">Email address</label><input className={field} id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required /></div>
      <div><label htmlFor="contact-message" className="text-sm font-medium">Message</label><textarea className={field} id="contact-message" name="message" rows={6} maxLength={5000} required /></div>
      <div className="absolute -left-[10000px]" aria-hidden="true"><label htmlFor="contact-website">Leave this empty</label><input id="contact-website" name="website" tabIndex={-1} autoComplete="off" /></div>
      <div><label htmlFor="contact-answer" className="text-sm font-medium">Quick bot check: what is 3 + 4?</label><input className={field + " max-w-32"} id="contact-answer" name="answer" inputMode="numeric" autoComplete="off" maxLength={2} required /></div>
      <p className="text-xs text-[var(--bias-gray)]">We use your details to respond to your message. <Link href="/privacy" className="underline">Privacy policy</Link></p>
      <button type="submit" className="rounded-lg bg-black text-white px-6 py-3 font-medium disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
    </fieldset>
    <p role="status" aria-live="polite" className={state === "error" ? "text-red-700" : "text-green-800"}>{notice}</p>
  </form>;
}
