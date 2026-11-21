import Image from "next/image";
import Link from "next/link";
import { writerBeta, studyBeta } from "@/lib/products";
import { ScriptSignup } from "@/components/ScriptSignup";

export default function Home() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <header className="pt-16 pb-10 sm:pt-24">
        <h1 className="text-5xl sm:text-7xl font-semibold tracking-tight text-center">Get it Write.</h1>
      </header>
      <section aria-labelledby="writer-title" className="rounded-3xl bg-[#eaf0f7] border border-[#dbe4ef] p-7 sm:p-12 my-6">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <Image src="/images/writer-icon.png" alt="" width={64} height={64} className="ring-1 ring-black rounded-2xl" />
          <p className="text-xs font-semibold tracking-widest uppercase">Writer 2.0 · Public beta</p>
        </div>
        <div className="grid md:grid-cols-[1.3fr_1fr] gap-10 items-end">
          <div>
            <h2 id="writer-title" className="text-4xl sm:text-6xl font-semibold tracking-tight">From novels to notes.</h2>
            <p className="text-lg leading-relaxed mt-5 max-w-xl">A focused writing app for iPhone and iPad. One workspace for your drafts, notes, and ideas, organized with #tags. Planned launch price: $3.99 once. No subscription needed.</p>
            <div className="flex flex-wrap items-center gap-5 mt-8">
              <a href={writerBeta} className="rounded-xl px-6 py-3 bg-[var(--bias-black)] text-white font-medium">Try Writer 2.0 on TestFlight →</a>
              <Link href="/writer" className="font-medium underline underline-offset-4">Explore Writer</Link>
            </div>
          </div>
          <div className="border-t md:border-t-0 md:border-l border-slate-300 pt-6 md:pt-0 md:pl-8">
            <h3 className="text-xl font-semibold">Make it Pro.</h3>
            <p className="mt-3 leading-relaxed text-slate-700">Give each book, journal, or body of work its own project. Pro adds separate projects and Reference Documents, with planned launch pricing of $29.99 a year.</p>
            <p className="mt-5 text-sm text-slate-600">Eligible accounts can choose a 14-day Pro subscription trial. Renews annually unless canceled. Final offers shown by Apple.</p>
          </div>
        </div>
        <Link href="/writer" aria-label="Explore Writer screenshots and features" className="block relative mt-12 pb-5 sm:pb-8 pr-10 sm:pr-16">
          <Image src="/images/writer/hero-ipad.png" alt="Writer on iPad with a draft, tagged documents, and editorial notes." width={2752} height={2064} sizes="(max-width: 640px) 85vw, 950px" className="w-full h-auto rounded-xl sm:rounded-2xl border border-black/10 shadow-xl" />
          <Image src="/images/writer/hero-iphone.png" alt="The Writer editor on iPhone." width={1320} height={2868} sizes="(max-width: 640px) 25vw, 240px" className="absolute right-0 bottom-0 w-[25%] h-auto rounded-xl sm:rounded-2xl border border-black/15 shadow-xl" />
        </Link>
      </section>
      <section aria-label="Study and Script" className="pt-14 pb-8">
        <div className="grid md:grid-cols-2 gap-6">
          <article className="rounded-3xl border border-gray-200 bg-white p-7 sm:p-9">
            <Image src="/images/study-icon.png" alt="" width={56} height={56} className="ring-1 ring-black rounded-xl mb-6" />
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-3">Public beta</p>
            <h3 className="text-3xl font-semibold">BIAS Study</h3>
            <p className="mt-4 mb-7 text-[var(--bias-gray)] leading-relaxed">Build and import your own CSV question banks, or use AI to turn PDFs and photos into quizzes. Keep your question banks and progress on your device.</p>
            <a href={studyBeta} className="inline-block font-semibold underline underline-offset-4">Try Study 1.4 on TestFlight →</a>
            <p className="mt-4"><Link href="/study" className="text-sm text-[var(--bias-gray)] underline underline-offset-4">Explore Study</Link></p>
          </article>
          <article className="rounded-3xl border border-gray-200 bg-white p-7 sm:p-9" id="script">
            <Image src="/images/script-icon.png" alt="" width={56} height={56} className="ring-1 ring-black rounded-xl mb-6" />
            <p className="text-xs font-semibold uppercase tracking-widest text-[var(--bias-gray)] mb-3">Coming soon</p>
            <h3 className="text-3xl font-semibold">BIAS Script</h3>
            <p className="mt-4 mb-6 text-[var(--bias-gray)] leading-relaxed">Write for screen or stage. A full-screen outline follows your script as you write, with patent-pending search tools to help you find what you need. Sign up for an email when the public beta is ready.</p>
            <ScriptSignup />
            <p className="mt-5"><Link href="/script" className="text-sm text-[var(--bias-gray)] underline underline-offset-4">Explore Script</Link></p>
          </article>
        </div>
      </section>
    </div>
  );
}
