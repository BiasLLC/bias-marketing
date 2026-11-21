"use client";
import { useId, useState, type FormEvent } from "react";
import Link from "next/link";

export function ScriptSignup() {
  const id = useId();
  const [state, setState] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const data = new FormData(event.currentTarget);
    setState("sending"); setMessage("");
    try {
      const response = await fetch("/api/script-signup", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: data.get("email"), website: data.get("website"), consent: data.get("consent") === "on" }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Signup is unavailable. Please try again later.");
      setState("success"); setMessage("You’re on the list. We’ll email you when the Script public beta is ready.");
    } catch (error) {
      setState("error"); setMessage(error instanceof Error ? error.message : "Please try again later.");
    }
  }
  return <form onSubmit={submit} className="space-y-3">
    {state !== "success" && <>
      <label htmlFor={id} className="block text-sm font-medium">Email address</label>
      <input id={id} name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" className="w-full min-w-0 px-4 py-3 rounded-lg border border-gray-300 bg-white" disabled={state === "sending"} />
      <div hidden aria-hidden="true"><label>Leave this empty<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex gap-2 items-start text-xs leading-relaxed text-[var(--bias-gray)]"><input name="consent" type="checkbox" required className="mt-1" disabled={state === "sending"} />Email me when the Script public beta is ready.</label>
      <button type="submit" disabled={state === "sending"} className="rounded-lg px-5 py-3 text-sm font-medium bg-black text-white disabled:opacity-60">{state === "sending" ? "Signing up…" : "Notify me about Script"}</button>
      <p className="text-xs text-[var(--bias-gray)]">Script beta updates only. Unsubscribe anytime. <Link href="/privacy" className="underline">Privacy</Link></p>
    </>}
    <p role="status" aria-live="polite" className={`text-sm ${state === "error" ? "text-red-700" : "text-green-800"}`}>{message}</p>
    {state === "error" && <a href="mailto:info@bias.pub?subject=Script%20beta%20interest" className="block text-sm underline">Contact us by email</a>}
  </form>;
}
