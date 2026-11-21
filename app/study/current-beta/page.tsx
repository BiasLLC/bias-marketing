import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { studyBeta } from "@/lib/products";
export const metadata: Metadata = {
  title: "BIAS Study — Historical Beta Reference",
  description: "Quiz yourself on your own material. Local question banks and progress, with optional online AI imports and explanations.",
  robots: { index: false, follow: true },
};
export default function StudyPage() {
  return <div className="max-w-5xl mx-auto px-6 py-20">
    <Image src="/images/study-icon.png" alt="" width={80} height={80} className="ring-1 ring-black rounded-2xl mb-8" />
    <p className="text-sm uppercase tracking-widest text-blue-700 mb-4">Historical reference · Version 1.3 (13)</p>
    <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight">BIAS Study</h1>
    <p className="text-xl leading-relaxed max-w-2xl mt-6">Quiz yourself on your own material.</p>
    <p className="text-lg leading-relaxed max-w-2xl mt-4 text-[var(--bias-gray)]">Import question banks from CSV files and track your progress locally. Optional online AI can help extract questions from your material and explain answers.</p>
    <a href={studyBeta} className="inline-block mt-8 bg-black text-white rounded-xl px-6 py-4 font-medium">Open the current Study beta on TestFlight →</a>
    <aside className="my-10 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed">Historical reference for TestFlight 1.3 (13). The current beta is 1.4 (14); this page does not describe that build. The proposed age-sensitive update is not released. Current voice features can use cloud services; youth access, purchase details, and revised privacy disclosures remain under review.</aside>
    <div className="grid md:grid-cols-2 gap-8 mt-12">
      <section><h2 className="text-2xl font-semibold mb-4">Free study tools</h2>
        <ul className="list-disc pl-5 space-y-3 text-[var(--bias-gray)]">
          <li>Local CSV import, question banks, quizzes, progress, and quiz history.</li>
          <li>20 bundled AI explanations per calendar month. Explanations in the first sample quiz do not count.</li>
          <li>Three bundled AI-assisted imports total per local installation or data store. This allowance does not renew monthly.</li>
        </ul>
        <p className="mt-4 text-sm text-[var(--bias-gray)]">Allowances are tracked on your device. The explanation allowance resets when Study next checks usage in a new calendar month.</p>
      </section>
      <section><h2 className="text-2xl font-semibold mb-4">Study Pro and AI Voice</h2>
        <p className="leading-relaxed text-[var(--bias-gray)]">Pro removes the app&apos;s free explanation and import limits and includes bundled AI voice. Provider limits, service availability, and abuse controls still apply.</p>
        <p className="leading-relaxed text-[var(--bias-gray)] mt-4">The current build also recognizes a separate Voice subscription and supports personal AI provider keys. Prices and available offers are pending App Store confirmation.</p>
      </section>
    </div>
    <section className="mt-14 max-w-3xl rounded-2xl border border-gray-200 p-6 sm:p-8">
      <h2 className="text-2xl font-semibold">Make your own question bank</h2>
      <p className="mt-4 leading-relaxed text-[var(--bias-gray)]">Download the CSV template, replace the example questions with your own, and import the file into Study. Keep the column headings unchanged and enter A, B, C, or D in the correct column to mark the answer.</p>
      <a href="/downloads/bias-study-question-template.csv" download="bias-study-question-template.csv" className="inline-block mt-5 font-semibold underline underline-offset-4">Download the CSV template ↓</a>
    </section>
    <section className="mt-14 max-w-3xl space-y-4 leading-relaxed">
      <h2 className="text-2xl font-semibold">Know what goes online</h2>
      <p>CSV import is local. PDF extraction and image OCR run on your device; invoking AI import sends extracted text and instructions to an online provider. Bundled imports and explanations use Anthropic through BIAS&apos;s processing service.</p>
      <p>Current bundled AI voice uses Google Gemini. Spoken-answer recognition is not restricted to on-device processing. Personal API-key requests for explanations and imports go directly to your selected provider; keys are stored in Apple Keychain.</p>
      <p>Question banks and progress are stored locally. Study does not currently sync libraries through iCloud. Provider processing and retention are separate from local storage and BIAS&apos;s proxy handling.</p>
      <Link href="/privacy" className="inline-block underline underline-offset-4">Read the privacy policy →</Link>
    </section>
  </div>;
}
