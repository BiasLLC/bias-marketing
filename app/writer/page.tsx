import type { Metadata } from "next";
import Image from "next/image";
import { writerAppStore } from "@/lib/products";
import { WriterCompatibility } from "@/components/WriterCompatibility";
import { WriterScreens } from "@/components/WriterScreens";

export const metadata: Metadata = {
  title: "BIAS Writer — From novels to notes",
  description: "One workspace for your drafts, notes, and ideas. Organize with tags, revise with memos and omits, and give every project a home with Writer Pro.",
};
const hero = { id: "hero", label: "The writing workspace", alt: "Writer showing The Coast Road draft with tags, a highlighted editorial memo, and omitted text.", caption: "Your words, with room for the work around them." };
const faq = [
  ["What is Markdown?", "Markdown uses simple text marks for formatting, such as ## for a heading. Writer also provides formatting controls and keyboard shortcuts. Your documents remain ordinary .md files."],
  ["Can I work offline?", "Downloaded documents stay available offline. Changes sync through iCloud Drive when it becomes available again. Files still waiting to download need a connection before you can open or search them. Writer offers a review screen when iCloud versions conflict."],
  ["What can I import and export?", "Import individual .md or .markdown files through Files, Open With, or Share, or import an eligible previous Writer library. Preview one document or the whole project, choose what to include, then print or export PDF, Markdown, HTML, or plain text. Quick Export makes a clean copy of the current document. Back Up Projects creates a ZIP of your original Markdown files. Whole-project folders and backup ZIPs cannot currently be imported directly."],
  ["What happens when I archive or delete?", "Archive keeps a document available to preview and restore later. Deleting an active or archived document permanently removes its file after confirmation. There is no in-app Trash or Undo for permanent deletion."],
  ["Which devices can I use?", "Writer is designed and supported for iPhone and iPad. It is also available on Apple silicon Macs as a Designed for iPad app. See the compatibility section above for Mac typing limitations and the Sort-menu workaround."],
  ["How does the Pro trial work?", "Eligible Apple accounts can choose a 14-day introductory trial of the annual Writer Pro subscription. It starts when you confirm the subscription, not when you install Writer, and renews at the displayed annual price unless canceled. Final offers and eligibility are shown by Apple."],
];
export default function WriterPage() {
  return <div className="max-w-6xl mx-auto px-6 pb-20">
    <header className="pt-16 sm:pt-24 pb-12 max-w-3xl">
      <div className="flex items-center gap-4 mb-8"><Image src="/images/writer-icon.png" alt="" width={56} height={56} className="ring-1 ring-black rounded-xl" /><p className="text-xs font-semibold uppercase tracking-widest">BIAS Writer 2.0 · Available now</p></div>
      <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight leading-[1.04]">From novels<br />to notes.</h1>
      <p className="text-xl sm:text-2xl leading-relaxed mt-7 max-w-xl text-[var(--bias-gray)]">One workspace for your drafts, notes, and ideas. Organize with <span className="text-blue-600">#tags</span>. Keep writing.</p>
      <div className="flex flex-wrap gap-6 items-center mt-8"><a href={writerAppStore} className="bg-black text-white rounded-xl px-6 py-4 font-medium">Get Writer on the App Store →</a><a href="#plans" className="underline underline-offset-4">Writer and Writer Pro</a></div>
      <p className="mt-4 text-sm text-[var(--bias-gray)]">Designed and supported for iPhone and iPad.</p>
      <p className="mt-2 text-sm text-[var(--bias-gray)]">Also available on Apple silicon Macs as Designed for iPad. <a href="#compatibility" className="underline underline-offset-4">Mac limitations and typing support →</a></p>
    </header>
    <WriterScreens shots={[hero]} priority />
    <section className="py-16 sm:py-24 grid md:grid-cols-3 gap-8 border-b border-gray-200">
      {[['01', 'Start with a thought.', 'Open a blank document or bring in a Markdown file. Writer saves as you go.'], ['02', 'Give it some order.', 'Keep related writing within reach using tags, memos, and the document list.'], ['03', 'Make it a finished page.', 'Preview your work, choose what to include, then print or export.']].map(([n,t,d]) => <div key={n}><p className="text-sm text-blue-600 mb-4">{n}</p><h2 className="text-xl font-semibold">{t}</h2><p className="mt-3 leading-relaxed text-[var(--bias-gray)]">{d}</p></div>)}
    </section>
    <section className="py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-6 items-end mb-9"><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">A little structure.<br />A lot less searching.</h2><p className="text-lg leading-relaxed text-[var(--bias-gray)]">Organize by subject, semester, draft, or whatever makes sense to you. Filter with #tags to bring related writing together.</p></div>
      <WriterScreens shots={[{id:"tags",label:"Organize with tags",alt:"College Notes in Writer filtered by semester2 and year2, showing math, science, and literature notes.",caption:"Class notes, research, or chapters—organized your way."}]} />
    </section>
    <section className="rounded-3xl bg-[#f1f4f8] p-6 sm:p-10 lg:p-12">
      <div className="max-w-2xl mb-9"><p className="text-xs uppercase tracking-widest text-slate-500 mb-4">Room for revision</p><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">Keep the thought.<br />Reconsider the words.</h2><p className="mt-5 text-lg leading-relaxed text-[var(--bias-gray)]">Leave yourself editorial memos and set passages aside with omits. Gather them across your writing and review each one in context when you return to the draft.</p></div>
      <WriterScreens shots={[{id:"memos",label:"Memos",alt:"Writer memo search showing editorial notes grouped by document and a highlighted note in its original paragraph.",caption:"Find the notes you left for your future self."},{id:"omits",label:"Omits",alt:"Writer omits search showing set-aside passages in context with strikethrough styling.",caption:"Keep a possible cut close while you decide what belongs."}]} />
      <p className="mt-6 text-sm leading-relaxed text-slate-600">Memos and omits stay out of word counts. Choose whether to include them in Preview and exports.</p>
    </section>
    <section className="py-16 sm:py-24">
      <div className="grid md:grid-cols-2 gap-6 items-end mb-9"><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">A draft can<br />change shape.</h2><p className="text-lg leading-relaxed text-[var(--bias-gray)]">Bring smaller pieces together, or break a longer document into sections. Make room for the structure your writing needs.</p></div>
      <WriterScreens shots={[{id:"merge",label:"Merge documents",alt:"Writer merge dialog with three documents arranged into a new Coast Road Draft.",caption:"Choose your documents and their order to create a combined draft."},{id:"split",label:"Split a document",alt:"Writer split dialog previewing three documents created at second-level headings.",caption:"Split at the cursor or at headings, with a preview of the pieces."}]} />
    </section>
    <section id="plans" className="scroll-mt-24 border-t border-gray-200 pt-16 sm:pt-20">
      <div className="max-w-3xl mb-9"><p className="text-xs uppercase tracking-widest text-blue-600 mb-4">Writer and Writer Pro</p><h2 className="text-3xl sm:text-5xl font-semibold tracking-tight">One workspace.<br />Or a place for every project.</h2><p className="mt-5 text-lg leading-relaxed text-[var(--bias-gray)]">Start with one workspace organized by #tags. Pro gives each book, journal, or body of work a project of its own, with Reference Documents close at hand.</p></div>
      <WriterScreens shots={[{id:"projects",label:"Writer Pro projects",alt:"Writer project list showing Notes, Research Library, Short Stories, and The Coast Road.",caption:"Separate projects with Writer Pro."}]} />
      <div className="grid md:grid-cols-2 gap-6 mt-9">
        <div className="rounded-2xl border border-gray-200 p-7 sm:p-9"><h3 className="text-2xl font-semibold">Writer</h3><p className="text-3xl font-semibold mt-4">$3.99 <span className="text-base font-normal text-[var(--bias-gray)]">once</span></p><p className="mt-5 leading-relaxed text-[var(--bias-gray)]">One workspace for your drafts, notes, and ideas. Organize with #tags. No subscription needed.</p></div>
        <div className="rounded-2xl border border-[#dbe4ef] bg-[#eaf0f7] p-7 sm:p-9"><h3 className="text-2xl font-semibold">Writer Pro</h3><p className="text-3xl font-semibold mt-4">$29.99 <span className="text-base font-normal text-[var(--bias-gray)]">a year</span></p><p className="mt-5 leading-relaxed text-slate-700">Separate projects and Reference Documents. Eligible Apple accounts can choose a 14-day Pro subscription trial.</p></div>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-[var(--bias-gray)]">U.S. pricing. Final prices, offers, and availability are shown by Apple. The Pro trial starts upon subscription confirmation and renews annually at the displayed price unless canceled.</p>
    </section>
    <WriterCompatibility />
    <section className="py-16 sm:py-24 max-w-3xl"><h2 className="text-3xl font-semibold tracking-tight mb-7">A few useful details.</h2><div className="border-t border-gray-200">{faq.map(([q,a]) => <details key={q} className="border-b border-gray-200 py-5"><summary className="cursor-pointer font-medium text-lg">{q}</summary><p className="pt-4 leading-relaxed text-[var(--bias-gray)]">{a}</p></details>)}</div></section>
    <section className="text-center rounded-3xl bg-[#eaf0f7] px-6 py-14"><h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">Make room for your next idea.</h2><a href={writerAppStore} className="inline-block mt-7 bg-black text-white rounded-xl px-6 py-4 font-medium">Get Writer on the App Store →</a></section>
  </div>;
}
