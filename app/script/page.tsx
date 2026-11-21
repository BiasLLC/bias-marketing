import type { Metadata } from "next";
import Image from "next/image";
import { ScriptSignup } from "@/components/ScriptSignup";
import { FeatureList } from "@/components/Feature";

export const metadata: Metadata = {
  title: "BIAS Script — Write for Screen or Stage",
  description: "Meet BIAS Script: Fountain writing, a full-screen outline, scene notes, and patent-pending search for screenwriters and playwrights. Coming soon.",
};
const steps = [
  { title: "1. Start your story", description: "Create a Film, Stage Play, or TV Multi-Cam script, or bring in an existing Fountain or Final Draft file." },
  { title: "2. Let the words flow", description: "Write in Fountain and let Script recognize scenes, action, and dialogue as you type. Choose an element yourself when you need to, with character and scene-heading autocomplete to keep names consistent." },
  { title: "3. Shape and share", description: "Expand the outline, move scenes, and add notes. Search your draft, review revisions, and export to PDF, Fountain, or Final Draft." },
];
const features = [
  { title: "An outline that follows your script", description: "The scene sidebar follows your place in the screenplay. Open the full-screen outline to see scene headings and notes together, then add, rename, or reorder scenes. Changes to the structure carry through to the script." },
  { title: "Notes without cluttering the page", description: "Scene notes stay beside your screenplay, separate from its printable text. Use Fountain annotations, tags, and boneyard passages—text set aside from the active script—to keep continuity questions and alternate exchanges close at hand." },
  { title: "Find what matters to the next draft", description: "Patent-pending search brings script text, scene notes, tags, and set-aside material into one workflow. Narrow your search to dialogue, action, characters, or scene headings when you know where to look." },
  { title: "A record of your revisions", description: "Save named snapshots, set a revision baseline, and see marks beside changed lines in the editor. Review earlier work or restore it as a separate copy. Revision marks are not currently included in exported PDFs." },
  { title: "Space to focus", description: "Hide sidebars with Focus Mode, choose your font and zoom, and keep track of progress with writing statistics and approximate page counts. Scene numbering and number locking help you keep your bearings through revisions." },
];

export default function ScriptPage() {
  return <div className="max-w-5xl mx-auto px-6 py-20">
    <Image src="/images/script-icon.png" alt="" width={80} height={80} className="ring-1 ring-black rounded-2xl mb-8" />
    <p className="text-sm uppercase tracking-widest text-[var(--bias-gray)] mb-4">Coming soon</p>
    <h1 className="text-5xl sm:text-6xl font-semibold tracking-tight">BIAS Script</h1>
    <p className="text-2xl mt-6">Write for screen or stage.</p>
    <p className="text-lg leading-relaxed max-w-2xl mt-4 text-[var(--bias-gray)]">A focused Fountain writing and outlining app for screenwriters and playwrights. Write in readable, portable text while Script handles the formatting and keeps your scenes, notes, and revisions together.</p>
    <a href="#beta" className="inline-block mt-8 bg-black text-white rounded-xl px-6 py-4 font-medium">Join the public-beta list →</a>
    <section className="mt-16 border-t border-gray-200 pt-10">
      <h2 className="text-3xl font-semibold mb-6">How it works</h2>
      <div className="grid md:grid-cols-3 gap-8">{steps.map(step => <div key={step.title}><h3 className="text-xl font-semibold mb-3">{step.title}</h3><p className="leading-relaxed text-[var(--bias-gray)]">{step.description}</p></div>)}</div>
    </section>
    <section className="mt-16 max-w-3xl">
      <h2 className="text-3xl font-semibold mb-6">Keep the whole story in view</h2>
      <FeatureList features={features} />
    </section>
    <section className="mt-12 border-t border-gray-200 pt-10 max-w-3xl">
      <h2 className="text-2xl font-semibold">Write on iPad and Mac.</h2>
      <p className="mt-4 leading-relaxed text-[var(--bias-gray)]">Script v1 is for iPad and supported Apple silicon Macs as a Designed for iPad app. iPhone support is on the roadmap and will not be included in v1.</p>
      <p className="mt-4 leading-relaxed text-[var(--bias-gray)]">Scripts use iCloud when available, with local storage as a fallback. Downloaded scripts can be edited offline and sync when connectivity returns.</p>
      <h3 className="text-xl font-semibold mt-8">From your draft to their desk</h3>
      <p className="mt-3 leading-relaxed text-[var(--bias-gray)]">Import Fountain or Final Draft files. Export PDF, Fountain, or Final Draft, or print your screenplay and outline separately. Customize PDF output with a title page, page range, draft watermark, and header.</p>
      <p className="mt-4 text-sm leading-relaxed text-[var(--bias-gray)]">Final Draft conversion supports standard script elements and title-page information. Advanced revisions, production metadata, custom styles, and unsupported elements may not carry over unchanged. Imported scripts start in Film format, which you can change afterward.</p>
    </section>
    <section className="mt-16 border-t border-gray-200 pt-10 max-w-xl scroll-mt-24" id="beta">
      <h2 className="text-2xl font-semibold mb-4">Be first to try Script.</h2>
      <p className="text-[var(--bias-gray)] mb-6">Coming soon. Sign up for an email when the public beta is ready. Pricing to be announced.</p>
      <ScriptSignup />
    </section>
  </div>;
}
